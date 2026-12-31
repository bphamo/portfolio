import type { ContactAction } from "@/config";
import { emailLink } from "@/lib/actions";

/** The first action is the one to take. */
export default function ContactActions({ actions }: { actions: ContactAction[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action, index) => {
        const button = `btn ${index === 0 ? "btn-accent" : ""}`;
        return "email" in action ? (
          <a key={action.label} className={button} href={emailLink(action.email)}>
            {action.label}
          </a>
        ) : (
          <a key={action.label} className={button} href={action.href} target="_blank" rel="noreferrer">
            {action.label}
          </a>
        );
      })}
    </div>
  );
}
