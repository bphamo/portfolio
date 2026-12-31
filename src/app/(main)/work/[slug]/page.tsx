import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/badge";
import ExternalLink from "@/components/external-link";
import PageHeader from "@/components/page-header";
import Result from "@/components/result";
import { config } from "@/config";
import { emailLink } from "@/lib/contact";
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
    <>
      <PageHeader subject={subject} />
      <main className="column relative pt-6 md:pt-8">
        <Badge className="max-beside:hidden beside:-top-15" />
        <article>
          <header id="top">
            <p className="-mt-2 text-base print:hidden">
              <Link className="link inline-block py-2" href="/#work">
                All work
              </Link>
            </p>
            <h1>{project.title}</h1>
            <p className="mt-2 text-xl leading-normal">{project.description}</p>
            {project.metrics && (
              <div className="mt-4 flex flex-wrap gap-x-10 gap-y-1">
                {project.metrics.map((metric) => (
                  <Result key={metric.label} {...metric} />
                ))}
              </div>
            )}
            <dl className="mt-5 border-y border-rule py-2 text-base">
              {facts.map(({ term, detail }) => (
                <div key={term} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 py-0.5 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-x-6">
                  <dt className="text-dim">{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </header>

          <h2 className="section-title md:mt-9">What I did</h2>
          <ul>
            {project.bullets.map((bullet) => (
              <li key={bullet} className="border-b border-rule py-3.5">
                {bullet}
              </li>
            ))}
          </ul>
        </article>

        <h2 className="section-title">Contact</h2>
        <p className="mt-4">
          Working on something like this?{" "}
          <a className="link inline-block" href={emailLink({ subject })}>
            Email me about this
          </a>{" "}
          or{" "}
          <ExternalLink href={config.social.linkedin.url}>find me on LinkedIn</ExternalLink>.
        </p>

        <nav aria-label="More projects" className="mt-8 flex flex-wrap justify-between gap-x-6 font-semibold print:hidden">
          <p className="py-2">
            Next:{" "}
            <Link className="link" href={`/work/${next.slug}`}>
              {next.project.title}
            </Link>
          </p>
          <Link className="link py-2" href="/#work">
            Back to all work
          </Link>
        </nav>
      </main>
    </>
  );
}
