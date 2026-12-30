import CopyEmail from "@/components/copy-email";
import { config } from "@/config";
import { emailLink, mailto } from "@/lib/actions";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" tabIndex={-1} className="wrap outline-none">
      <div className="rule-draw py-16 lg:py-28">
        <h2 id="contact-title" className="display text-3xl sm:text-4xl">
          <span aria-hidden="true" className="mr-3 align-[0.5em] text-[0.45em] text-accent">
            05
          </span>
          let&apos;s talk
        </h2>

        <ul className="mt-10 grid border-y border-line max-lg:divide-y lg:grid-cols-3 lg:divide-x divide-line">
          {config.contactRoutes.map(({ id, audience, pitch, actions }) => (
            <li
              key={id}
              id={id}
              tabIndex={-1}
              className="flex flex-col items-start py-8 outline-none lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-xl font-bold">{audience}</h3>
              <p className="mt-2 mb-6 max-w-[46ch] text-dim">{pitch}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                {actions.map((action) =>
                  "email" in action ? (
                    <a key={action.label} className="btn" href={emailLink(action.email)}>
                      {action.label}
                    </a>
                  ) : (
                    <a
                      key={action.label}
                      className="btn"
                      href={action.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {action.label}
                    </a>
                  ),
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="@container mt-14 lg:mt-20">
          <a
            href={mailto}
            className="headline-email block underline decoration-edge decoration-1 underline-offset-[0.2em] transition-colors duration-150 hover:text-accent hover:decoration-accent"
          >
            {config.contactEmail}
          </a>
        </div>
        <CopyEmail />
      </div>
    </section>
  );
}
