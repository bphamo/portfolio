import { config, type Experience, type Project } from "@/config";

export type CaseStudy = { slug: string; project: Project; role: Experience };

/** Employment first, side projects last. */
export const roles: Experience[] = [
  ...config.projects.filter((role) => !role.isPersonalProject),
  ...config.projects.filter((role) => role.isPersonalProject),
];

export const caseStudies: CaseStudy[] = roles.flatMap((role) =>
  (role.projects ?? []).flatMap((project) => (project.slug ? [{ slug: project.slug, project, role }] : [])),
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

const ROLE_TYPES: Record<Experience["type"], string> = {
  fulltime: "full-time",
  contract: "contract",
  internship: "co-op",
  freelance: "independent",
};

export const roleType = ({ type }: Experience): string => ROLE_TYPES[type];

/** "Sep–Dec 2022", "Jan 2023 – Mar 2024", "Mar 2024 – now" or "2019–2026". */
export function dateSpan({ startDate, endDate }: { startDate: string; endDate: string }): string {
  const end = endDate === "Present" ? "now" : endDate;
  const [startMonth, startYear] = startDate.split(" ");
  const [, endYear] = end.split(" ");
  if (!startYear) return `${startDate}–${end}`;
  if (startYear === endYear) return startDate === end ? end : `${startMonth}–${end}`;
  return `${startDate} – ${end}`;
}

/** "2026 to now", "2023 to 2024" or "2022", for a list read at a glance. */
export function yearSpan({ startDate, endDate }: { startDate: string; endDate: string }): string {
  const year = (date: string) => (date === "Present" ? "now" : date.split(" ").at(-1)!);
  const [start, end] = [year(startDate), year(endDate)];
  return start === end ? end : `${start} to ${end}`;
}
