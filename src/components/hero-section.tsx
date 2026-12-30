import SectionLink from "@/components/section-link";
import Terminal from "@/components/terminal";
import { config } from "@/config";
import { mailto } from "@/lib/actions";

export default function HeroSection() {
  return (
    <section id="top" className="wrap pt-10 pb-16 sm:pt-16 lg:pb-24">
      <div className="@container">
        <h1 className="headline">
          <span className="block">
            full-stack engineer<span className="text-accent">.</span>
          </span>{" "}
          <span className="block text-dim">govtech / healthcare</span>
        </h1>
      </div>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="flex flex-col">
          <div>
            <p className="text-lg font-bold sm:text-xl">{config.fullName}</p>
            <p className="text-dim">
              {config.location}, {config.availability}
            </p>
            <p className="mt-4 max-w-[46ch] text-lg sm:text-xl">{config.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-accent" href={mailto}>
                Email me
              </a>
              {config.hero.resume && (
                <a className="btn" href={config.hero.resume} target="_blank" rel="noreferrer">
                  Résumé (PDF)
                </a>
              )}
              <a className="btn" href={config.social.linkedin.url} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
          <p className="mt-8 mb-3 border-t border-line pt-5">
            <span className="block font-mono text-sm text-dim">works with</span>
            {config.coreStack.join(", ")}
          </p>
          <SectionLink
            href="/#students"
            className="link inline-flex min-h-11 items-center self-start text-dim hover:text-fg"
          >
            Student or in co-op? Ask me how I started
          </SectionLink>
        </div>
        <Terminal />
      </div>
    </section>
  );
}
