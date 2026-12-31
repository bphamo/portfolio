import { config } from "@/config";
import { THEMES, type Theme } from "@/lib/theme";
import { caseStudies } from "@/lib/work";

export type Action =
  | { type: "navigate"; href: string }
  | { type: "external"; href: string }
  | { type: "theme"; theme: Theme };

export type Command = { label: string; group: string; action: Action };

export const SECTIONS = ["work", "about", "stack", "reading", "contact"] as const;

/** Lowercase without accents, so "resume" finds "Résumé". */
export const fold = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/**
 * Mail apps show "+" literally, so spaces must be %20: no URLSearchParams.
 * Line breaks must be CRLF (RFC 6068).
 */
export function emailLink(fields: { subject?: string; body?: string } = {}): string {
  const query = Object.entries(fields)
    .map(([key, value]) => `${key}=${encodeURIComponent(value.replace(/\r?\n/g, "\r\n"))}`)
    .join("&");
  return `mailto:${config.contactEmail}${query && `?${query}`}`;
}

export const mailto = emailLink();

export const commands: Command[] = [
  ...SECTIONS.map((id): Command => ({
    label: id,
    group: "section",
    action: { type: "navigate", href: `/#${id}` },
  })),
  ...caseStudies.map(({ slug, project }): Command => ({
    label: project.title,
    group: "project",
    action: { type: "navigate", href: `/work/${slug}` },
  })),
  { label: "Email me", group: "contact", action: { type: "external", href: mailto } },
  ...(config.hero.resume
    ? [{ label: "Résumé (PDF)", group: "contact", action: { type: "external", href: config.hero.resume } } satisfies Command]
    : []),
  { label: "LinkedIn", group: "contact", action: { type: "external", href: config.social.linkedin.url } },
  { label: "GitHub", group: "link", action: { type: "external", href: config.social.github.url } },
  { label: "GitHub org", group: "link", action: { type: "external", href: config.social.githubOrg.url } },
  { label: "Plain version", group: "link", action: { type: "navigate", href: "/simple" } },
  ...THEMES.map((theme): Command => ({
    label: `Theme: ${theme}`,
    group: "theme",
    action: { type: "theme", theme },
  })),
];

export function filterCommands(query: string): Command[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return commands.filter(({ label, group }) => {
    const text = fold(`${group} ${label}`);
    return words.every((word) => text.includes(word));
  });
}
