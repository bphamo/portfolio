import { config } from "@/config";
import { emailLink } from "@/lib/actions";

export default function ContactPrompt({ subject }: { subject: string }) {
  return (
    <aside aria-label="Contact" className="mt-14 border border-edge bg-surface p-6 sm:p-8">
      <p className="display text-2xl">working on something like this?</p>
      <p className="mt-2 max-w-[52ch] text-dim">
        Or want to know how a part of it worked? Email me, and I&apos;ll walk you through it.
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
