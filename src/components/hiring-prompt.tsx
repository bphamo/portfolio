import ContactActions from "@/components/contact-actions";
import { config } from "@/config";

const hiring = config.contactRoutes.find(({ id }) => id === "hiring");

/** Asks for the project or role while the work is still fresh. */
export default function HiringPrompt() {
  if (!hiring) return null;
  return (
    <aside
      aria-label="Work with me"
      data-paper="canary"
      className="box flex flex-wrap items-center justify-between gap-x-10 gap-y-5 p-6 sm:p-8"
    >
      <p className="display text-3xl sm:text-4xl">Planning work like this?</p>
      <ContactActions actions={hiring.actions} />
    </aside>
  );
}
