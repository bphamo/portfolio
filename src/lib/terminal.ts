import { config } from "@/config";
import { fold, mailto, type Action } from "@/lib/actions";
import { isTheme, THEMES } from "@/lib/theme";
import { caseStudies, getCaseStudy } from "@/lib/work";

export type TerminalResult =
  | { type: "noop" }
  | { type: "clear" }
  | { type: "print"; lines: string[]; action?: Action };

const print = (...lines: string[]): TerminalResult => ({ type: "print", lines });

const act = (line: string, action: Action): TerminalResult => ({
  type: "print",
  lines: [line],
  action,
});

export function runCommand(input: string): TerminalResult {
  const [name = "", arg = ""] = fold(input.trim()).split(/\s+/);

  switch (name) {
    case "":
      return { type: "noop" };
    case "clear":
      return { type: "clear" };
    case "help":
    case "?":
      return print(
        "ls              list projects",
        "open <project>  read about one",
        `theme <name>    ${THEMES.join(", ")}`,
        "about, contact, gh, li, resume, clear",
      );
    case "whoami":
      return print(`brian.pham, ${config.jobTitle.toLowerCase()}`);
    case "cat":
      return print(...(arg === "now.txt" ? config.now : ["usage: cat now.txt"]));
    case "about":
      return print(`${config.fullName}, ${config.jobTitle.toLowerCase()}, ${config.location}`);
    case "ls":
      return print(...caseStudies.map(({ slug }) => slug));
    case "open":
      return getCaseStudy(arg)
        ? act(`opening ${arg}`, { type: "navigate", href: `/work/${arg}` })
        : print(arg ? `no project called ${arg}, try ls` : "usage: open <project>");
    case "theme":
      return isTheme(arg)
        ? act(`theme set to ${arg}`, { type: "theme", theme: arg })
        : print(`usage: theme ${THEMES.join(" | ")}`);
    case "contact":
    case "email":
      return act(config.contactEmail, { type: "external", href: mailto });
    case "gh":
    case "github":
      return act("opening GitHub", { type: "external", href: config.social.github.url });
    case "li":
    case "linkedin":
      return act("opening LinkedIn", { type: "external", href: config.social.linkedin.url });
    case "resume":
    case "cv":
      return config.hero.resume
        ? act("opening résumé", { type: "external", href: config.hero.resume })
        : print("no résumé published yet");
    default:
      return print(`command not found: ${name}, try help`);
  }
}
