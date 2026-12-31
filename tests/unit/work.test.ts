import { describe, expect, it } from "vitest";
import { config } from "@/config";
import { caseStudies, dateSpan, getCaseStudy, getNextCaseStudy, roles, yearSpan } from "@/lib/work";

const projects = roles.flatMap((role) => role.projects ?? []);

describe("content", () => {
  it("gives every project page a unique, URL-safe slug", () => {
    const slugs = caseStudies.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("features projects that have a page, a short description, and a result or a status", () => {
    for (const slug of config.featured) {
      const project = getCaseStudy(slug)?.project;
      expect(project?.oneLiner, slug).toBeTruthy();
      expect(Boolean(project?.metrics?.length) !== Boolean(project?.status), slug).toBe(true);
    }
  });

  it("only lists tech that a project used, or that is marked as also in use", () => {
    for (const tech of [...config.coreStack, ...config.stackGroups.flatMap(({ items }) => items)]) {
      const alsoUsed = config.alsoUse.includes(tech);
      const used = projects.some(({ tags }) => tags?.some((tag) => tag.toLowerCase() === tech.toLowerCase()));
      expect(used, tech).toBe(!alsoUsed);
    }
  });

  it("only shows metrics whose figure appears in that project's bullets", () => {
    for (const project of projects) {
      const stated = project.bullets.join(" ").toLowerCase().match(/\d[\d,]*(\.\d+)?|[a-z]+/g);
      for (const { value } of project.metrics ?? []) {
        // A figure is a number, or a word such as "Millions".
        const figure = value.match(/\d[\d,]*(\.\d+)?/)?.[0] ?? value.toLowerCase();
        expect(stated, `${project.title}: ${value}`).toContain(figure);
      }
    }
  });
});

describe("roles", () => {
  it("puts side projects after employment", () => {
    const personal = roles.map((role) => Boolean(role.isPersonalProject));
    expect(personal).toEqual([...personal].sort());
    expect(roles).toHaveLength(config.projects.length);
  });
});

describe("getNextCaseStudy", () => {
  it("wraps from the last project to the first", () => {
    expect(getNextCaseStudy(caseStudies[0].slug)).toBe(caseStudies[1]);
    expect(getNextCaseStudy(caseStudies.at(-1)!.slug)).toBe(caseStudies[0]);
  });
});

describe("dateSpan", () => {
  it.each([
    ["Mar 2024", "Present", "Mar 2024 – now"],
    ["Jan 2023", "Mar 2024", "Jan 2023 – Mar 2024"],
    ["Sep 2022", "Dec 2022", "Sep–Dec 2022"],
    ["2019", "2026", "2019–2026"],
    ["2024", "Present", "2024–now"],
    ["May 2022", "May 2022", "May 2022"],
  ])("formats %s to %s as %s", (startDate, endDate, expected) => {
    expect(dateSpan({ startDate, endDate })).toBe(expected);
  });
});

describe("yearSpan", () => {
  it.each([
    ["Jan 2026", "Present", "2026 to now"],
    ["Mar 2024", "Dec 2025", "2024 to 2025"],
    ["Sep 2022", "Dec 2022", "2022"],
    ["2019", "2026", "2019 to 2026"],
  ])("shortens %s to %s as %s", (startDate, endDate, expected) => {
    expect(yearSpan({ startDate, endDate })).toBe(expected);
  });
});
