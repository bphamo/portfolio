import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import ContactPrompt from "@/components/contact-prompt";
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

  const { project, role } = study;
  const next = getNextCaseStudy(slug);
  const facts = [
    { term: "role", detail: project.subtitle },
    { term: "with", detail: role.company },
    { term: "when", detail: `${dateSpan(role)}, ${roleType(role)}` },
    { term: "built with", detail: project.tags?.join(", ") },
  ].filter(({ detail }) => detail);

  return (
    <article className="wrap pt-8 lg:pt-12">
      <Link href="/#work" className="link inline-flex min-h-11 items-center font-mono text-sm text-dim hover:text-fg">
        All work
      </Link>

      <header className="mt-6 lg:mt-10">
        <h1>
          <ViewTransition name={`work-${slug}`} share="morph" default="none">
            <span className="display inline-block text-4xl sm:text-6xl lg:text-7xl">{project.title}</span>
          </ViewTransition>
        </h1>
        <p className="mt-6 max-w-[50ch] text-xl text-dim sm:text-2xl">{project.description}</p>
      </header>

      <div className="mt-12 grid gap-x-10 gap-y-12 border-t border-line pt-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <dl className="grid grid-cols-2 gap-6 self-start lg:sticky lg:top-24 lg:grid-cols-1">
          {facts.map(({ term, detail }) => (
            <div key={term}>
              <dt className="font-mono text-sm text-dim">{term}</dt>
              <dd className="max-w-[32ch]">{detail}</dd>
            </div>
          ))}
        </dl>

        <div>
          {project.metrics && (
            <dl className="mb-14 flex flex-wrap gap-x-16 gap-y-8">
              {project.metrics.map(({ value, label }) => (
                <div key={label} className="flex max-w-[24ch] flex-col-reverse justify-end">
                  <dt className="mt-2 text-dim">{label}</dt>
                  <dd className="display text-5xl text-accent sm:text-7xl">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <h2 className="display text-2xl">what I did</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line text-lg">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="max-w-[68ch] py-5">
                {bullet}
              </li>
            ))}
          </ul>
          <ContactPrompt subject={`About ${project.title}`} />
        </div>
      </div>

      <nav aria-label="Next project" className="mt-20 mb-16 border-t border-line lg:mt-28 lg:mb-24">
        <Link href={`/work/${next.slug}`} className="group block py-10">
          <span className="font-mono text-sm text-dim">next project</span>
          <span className="display mt-2 block text-3xl transition-colors duration-150 group-hover:text-accent sm:text-5xl">
            {next.project.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
