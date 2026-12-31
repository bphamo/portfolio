import { describe, expect, it } from "vitest";
import { config } from "@/config";
import { commands, emailLink, filterCommands, SECTIONS } from "@/lib/actions";
import { runCommand } from "@/lib/terminal";
import { caseStudies } from "@/lib/work";

describe("runCommand", () => {
  it("ignores blank input", () => {
    expect(runCommand("   ")).toEqual({ type: "noop" });
  });

  it("clears", () => {
    expect(runCommand("clear")).toEqual({ type: "clear" });
  });

  it("lists every project page", () => {
    expect(runCommand("ls")).toEqual({ type: "print", lines: caseStudies.map(({ slug }) => slug) });
  });

  it("opens a project, ignoring case and extra spaces", () => {
    expect(runCommand("  OPEN   medis-platform ")).toMatchObject({
      action: { type: "navigate", href: "/work/medis-platform" },
    });
  });

  it("does not navigate to a project that doesn't exist", () => {
    const result = runCommand("open nope");
    expect(result).toEqual({ type: "print", lines: ["no project called nope, try ls"] });
  });

  it("switches to a known theme only", () => {
    expect(runCommand("theme carbon")).toMatchObject({ action: { type: "theme", theme: "carbon" } });
    expect(runCommand("theme neon")).not.toHaveProperty("action");
  });

  it.each(["contact", "email"])("%s starts an email", (name) => {
    expect(runCommand(name)).toMatchObject({
      action: { type: "external", href: `mailto:${config.contactEmail}` },
    });
  });

  it.each(["resume", "résumé"])("%s opens the résumé", (name) => {
    expect(runCommand(name)).toMatchObject({ action: { href: config.hero.resume } });
  });

  it("explains an unknown command", () => {
    expect(runCommand("sudo rm")).toEqual({
      type: "print",
      lines: ["command not found: sudo, try help"],
    });
  });
});

describe("filterCommands", () => {
  it("returns everything for an empty query", () => {
    expect(filterCommands(" ")).toHaveLength(commands.length);
  });

  it("matches words in any order across label and group", () => {
    expect(filterCommands("medis project").map(({ label }) => label)).toEqual(["MEDIS Platform"]);
  });

  it.each(["resume", "Résumé", "RESUME pdf"])("finds the résumé by typing %s", (query) => {
    expect(filterCommands(query).map(({ label }) => label)).toEqual(["Résumé (PDF)"]);
  });

  it("lists the personal GitHub account and the org separately", () => {
    expect(filterCommands("github").map(({ action }) => action)).toEqual([
      { type: "external", href: "https://github.com/npham49" },
      { type: "external", href: "https://github.com/bphamo" },
    ]);
  });

  it("has unique labels, which the list uses as keys", () => {
    expect(new Set(commands.map(({ label }) => label)).size).toBe(commands.length);
  });
});

describe("emailLink", () => {
  it("encodes spaces and line breaks the way mail apps read them", () => {
    for (const body of ["Hi,\nRole:", "Hi,\r\nRole:"]) {
      expect(emailLink({ subject: "A role", body })).toBe(
        `mailto:${config.contactEmail}?subject=A%20role&body=Hi%2C%0D%0ARole%3A`,
      );
    }
  });

  it("adds nothing when there is nothing to prefill", () => {
    expect(emailLink()).toBe(`mailto:${config.contactEmail}`);
  });
});

describe("contact routes", () => {
  it("gives every route something to do and its own anchor", () => {
    const ids = config.contactRoutes.map(({ id }) => id);
    expect(new Set([...ids, ...SECTIONS]).size).toBe(ids.length + SECTIONS.length);
    for (const { id, actions } of config.contactRoutes) expect(actions, id).not.toHaveLength(0);
  });
});
