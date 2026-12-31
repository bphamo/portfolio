import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import ContactPrompt from "@/components/contact-prompt";
import { config } from "@/config";
import { emailLink } from "@/lib/actions";
import { caseStudies, dateSpan, getCaseStudy, getNextCaseStudy, roleType } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const { title, description } = study.project;
  // A page's openGraph replaces its parent's, so carry the share image over.
  const { images = [] } = (await parent).openGraph ?? {};
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "website", title, description, url: `/work/${slug}`, images },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const { project, role, paper } = study;
  const next = getNextCaseStudy(slug);
  const subject = `About ${project.title}`;
  const facts = [
    { term: "Role", detail: project.subtitle },
    project.client
      ? { term: "Client", detail: project.client }
      : { term: "With", detail: role.shortName ?? role.company },
    { term: "When", detail: `${dateSpan(role)}, ${roleType(role)}` },
    { term: "Skills", detail: project.tags?.join(", ") },
  ].filter(({ detail }) => detail);

  return (
    <article>
      <header data-tone={paper}>
        <div className="wrap pt-4 pb-10 lg:pt-4 lg:pb-10">
          <div className="flex flex-wrap justify-between gap-x-6">
            <Link href="/#work" className="link inline-flex min-h-11 items-center font-semibold">
              All work
            </Link>
            <p className="flex gap-x-6">
              <a className="link inline-flex min-h-11 items-center font-semibold" href={emailLink({ subject })}>
                Email me
              </a>
              {config.hero.resume && (
                <a
                  className="link inline-flex min-h-11 items-center font-semibold lg:hidden"
                  href={config.hero.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  Résumé (PDF)
                </a>
              )}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
            <div className="min-w-0 flex-1 basis-[30rem] max-sm:basis-full">
              <h1>
                <ViewTransition name={`work-${slug}`} share="morph" default="none">
                  <span className="display inline-block text-4xl sm:text-6xl lg:text-7xl">{project.title}</span>
                </ViewTransition>
              </h1>
              <p className="mt-3 max-w-[48ch] text-lg sm:text-2xl sm:leading-snug">{project.description}</p>
            </div>
            {project.metrics && (
              <dl className="flex flex-wrap gap-x-10 gap-y-5 text-stamp">
                {project.metrics.map(({ value, label }) => (
                  <div key={label} className="flex w-min min-w-[20ch] flex-col-reverse justify-end">
                    <dt className="mt-1 text-base leading-snug font-semibold">{label}</dt>
                    <dd className="display text-5xl whitespace-nowrap sm:text-7xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <dl className="box mt-8 grid overflow-hidden bg-surface max-lg:divide-y-[2.5px] lg:grid-cols-[auto_auto_auto_minmax(0,1fr)] lg:divide-x-[2.5px] divide-line">
            {facts.map(({ term, detail }) => (
              <div key={term} className="px-5 py-2.5 max-lg:flex max-lg:items-baseline max-lg:gap-4">
                <dt className="text-sm text-dim max-lg:w-16 max-lg:shrink-0">{term}</dt>
                <dd className="font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div data-tone="white" className="sheet">
        <div className="wrap py-12 lg:py-14">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="self-start lg:sticky lg:top-28">
              <h2 className="display text-4xl sm:text-5xl">What I did</h2>
            </div>
            <ul className="divide-y-[2.5px] divide-line text-lg sm:text-xl">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="py-6 first:pt-0 last:pb-0">
                  <p className="max-w-[62ch]">{bullet}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div data-tone="top" className="sheet">
        <div className="wrap pt-4 pb-20 lg:pt-12 lg:pb-32">
          <ContactPrompt subject={subject} />
        </div>
      </div>

      <nav aria-label="Next project" data-tone={next.paper} className="sheet">
        <Link href={`/work/${next.slug}`} className="group wrap block py-12 lg:py-16">
          <span className="text-xl">Next project</span>
          <span className="display mt-2 block text-5xl underline decoration-transparent decoration-[0.06em] underline-offset-[0.14em] transition-colors duration-150 group-hover:decoration-fg sm:text-6xl lg:text-7xl">
            {next.project.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
