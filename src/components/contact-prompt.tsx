import { config } from "@/config";
import { emailLink } from "@/lib/actions";

export default function ContactPrompt({ subject }: { subject: string }) {
  return (
    <aside aria-label="Contact" data-paper="white" className="box mt-16 p-6 sm:p-10">
      <p className="display text-3xl sm:text-5xl">Working on something like this?</p>
      <p className="mt-4 max-w-[52ch]">
        Email me, and we can talk through how I’d approach yours.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn btn-accent" href={emailLink({ subject })}>
          Email me about this
        </a>
        {config.hero.resume && (
          <a className="btn" href={config.hero.resume} target="_blank" rel="noreferrer">
            Résumé (PDF)
          </a>
        )}
        <a className="btn" href={config.social.linkedin.url} target="_blank" rel="noreferrer">
          Compare notes on LinkedIn
        </a>
      </div>
    </aside>
  );
}
