import ContactActions from "@/components/contact-actions";
import CopyEmail from "@/components/copy-email";
import SectionLink from "@/components/section-link";
import { config } from "@/config";
import { mailto } from "@/lib/actions";

function Address() {
  return (
    <div className="@container min-w-0 grow basis-0 max-lg:basis-full">
      <a
        href={mailto}
        className="display headline-email block underline decoration-[0.06em] underline-offset-[0.14em] transition-[text-decoration-thickness] duration-150 hover:decoration-[0.12em]"
      >
        {config.contactEmail}
      </a>
      <CopyEmail />
    </div>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      data-tone="top"
      aria-labelledby="contact-title"
      tabIndex={-1}
      className="sheet outline-none"
    >
      <div className="wrap py-14 lg:py-24">
        <h2 id="contact-title" className="display text-5xl sm:text-7xl lg:text-8xl">
          Let’s talk
        </h2>
        <p className="mt-4 flex flex-wrap gap-x-5 lg:hidden">
          <SectionLink href="/#students" className="link inline-flex min-h-11 items-center font-semibold">
            I’m a student
          </SectionLink>
          <SectionLink href="/#peers" className="link inline-flex min-h-11 items-center font-semibold">
            We’ve worked together
          </SectionLink>
        </p>

        <ul className="mt-5 grid gap-6 lg:mt-12 lg:grid-cols-2">
          {config.contactRoutes.map(({ id, audience, pitch, paper, actions, note }, index) => (
            <li
              key={id}
              id={id}
              tabIndex={-1}
              data-paper={paper}
              className={`box flex flex-wrap gap-x-14 gap-y-7 p-6 outline-none sm:p-8 ${index === 0 ? "lg:col-span-2" : ""}`}
            >
              <div className="lg:max-w-[34rem]">
                <h3 className="display text-3xl sm:text-4xl">{audience}</h3>
                <p className="mt-3 mb-5 max-w-[46ch]">{pitch}</p>
                <ContactActions actions={actions} />
                {note && <p className="mt-5 max-w-[46ch] text-base text-dim">{note}</p>}
              </div>
              {index === 0 && <Address />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
