import { describe, expect, it } from "vitest";
import { config } from "@/config";
import { caseStudies, dateSpan, getCaseStudy, getNextCaseStudy, projectsUsing, roles } from "@/lib/work";

describe("content", () => {
  it("gives every project page a unique, URL-safe slug", () => {
    const slugs = caseStudies.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("backs every capability with a project page that exists", () => {
    for (const { evidence } of config.capabilities) {
      expect(evidence.length).toBeGreaterThan(0);
      for (const slug of evidence) expect(getCaseStudy(slug), slug).toBeDefined();
    }
  });

  it("only lists tech that at least one project used", () => {
    for (const tech of [...config.coreStack, ...config.stackGroups.flatMap(({ items }) => items)]) {
      expect(projectsUsing(tech), tech).not.toHaveLength(0);
    }
  });

  it("only shows metrics whose number appears in that project's bullets", () => {
    for (const project of roles.flatMap((role) => role.projects ?? [])) {
      const stated = project.bullets.join(" ").match(/\d+(\.\d+)?/g);
      for (const { value } of project.metrics ?? []) {
        expect(stated, `${project.title}: ${value}`).toContain(value.match(/\d+(\.\d+)?/)?.[0]);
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
