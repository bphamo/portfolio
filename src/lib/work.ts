import { config, type Experience, type Paper, type Project } from "@/config";

export type CaseStudy = { slug: string; project: Project; role: Experience; paper: Paper };

/** Neighbours in the list never share a colour. */
const PAPERS: Paper[] = ["blue", "pink", "green", "canary"];

/** Employment first, side projects last. */
export const roles: Experience[] = [
  ...config.projects.filter((role) => !role.isPersonalProject),
  ...config.projects.filter((role) => role.isPersonalProject),
];

export const caseStudies: CaseStudy[] = roles
  .flatMap((role) =>
    (role.projects ?? []).flatMap((project) =>
      project.slug ? [{ slug: project.slug, project, role }] : [],
    ),
  )
  .map((study, index) => ({ ...study, paper: PAPERS[index % PAPERS.length] }));

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudy {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

export function projectsUsing(tech: string): Project[] {
  return roles
    .flatMap((role) => role.projects ?? [])
    .filter((project) => project.tags?.includes(tech));
}

/** The client leads: "For ICBC, through CGI". */
export const placeOf = ({ clients, shortName, company }: Experience): string | undefined =>
  clients ? `For ${clients}, through ${shortName ?? company}` : company;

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
