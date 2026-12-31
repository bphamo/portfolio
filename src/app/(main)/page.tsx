import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/badge";
import ExternalLink from "@/components/external-link";
import Result from "@/components/result";
import { config } from "@/config";
import { emailLink, mailto } from "@/lib/contact";
import { getCaseStudy, roles, yearSpan } from "@/lib/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const [city, region] = config.location.split(", ");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.fullName,
  alternateName: `${config.name} Pham`,
  url: config.siteUrl,
  jobTitle: config.jobTitle,
  address: {
    "@type": "PostalAddress",
    addressLocality: city,
    addressRegion: region,
    addressCountry: "CA",
  },
  alumniOf: config.education.items.map(({ school }) => ({
    "@type": "CollegeOrUniversity",
    name: school,
  })),
  sameAs: [config.social.github.url, config.social.githubOrg.url, config.social.linkedin.url],
};

const jobs = roles.filter(({ isPersonalProject }) => !isPersonalProject);
const [current] = jobs;
const client = current.projects?.[0].client;
const projectCount = roles.flatMap(({ projects = [] }) => projects).length;
const coreStack = new Intl.ListFormat("en-CA").format(config.coreStack);

/** Kept in one piece where it fits, so its underline doesn't break across lines. */
function ContactLink({ href, children }: { href: string; children: React.ReactNode }) {
  const props = { className: "link inline-block max-w-full wrap-anywhere", href, children };
  if (href.startsWith("/")) return <Link {...props} />;
  return href.startsWith("http") ? <ExternalLink {...props} /> : <a {...props} />;
}

function Intro() {
  return (
    <header id="top" className="md:min-h-60 md:pr-52 beside:min-h-0 beside:pr-0">
      <h1>{config.name} Pham</h1>
      <p className="mt-1.5 text-[1.2rem] leading-snug font-bold md:text-[1.375rem]">{config.hero.tagline}</p>
      <p className="font-semibold">
        {current.shortName}, {config.location}. {client && `Client: ${client}.`}
      </p>
      <p className="mt-4 max-w-[40rem]">{config.hero.subtitle}</p>
      <p className="mt-4 max-w-[40rem]">
        <strong>Works with</strong> {coreStack}.{" "}
        <Link className="link" href="/simple#skills">
          Full list
        </Link>
      </p>
      <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold max-md:text-base md:gap-x-5">
        <a className="btn max-md:px-3" href={mailto}>
          Email me
        </a>
        {config.hero.resume && (
          <ExternalLink className="link py-2" href={config.hero.resume}>
            Résumé
          </ExternalLink>
        )}
        <ExternalLink className="link py-2" href={config.social.linkedin.url}>
          LinkedIn
        </ExternalLink>
        <ExternalLink className="link py-2" href={config.social.github.url}>
          GitHub
        </ExternalLink>
      </p>
      <p className="mt-2 text-base">
        Student or in co-op? <ContactLink href="#contact">Ask me how I got hired</ContactLink>
      </p>
    </header>
  );
}

function Work() {
  return (
    <section aria-labelledby="work">
      <h2 id="work" className="section-title">
        Work
      </h2>
      <ul>
        {config.featured.map((slug) => {
          const project = getCaseStudy(slug)?.project;
          if (!project) return null;
          const [result] = project.metrics ?? [];
          return (
            <li key={slug} className="grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="md:order-last">
                <h3>
                  <Link className="link" href={`/work/${slug}`}>
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-0.5">{project.oneLiner}</p>
                <p className="text-base text-dim">{project.tags?.slice(0, 4).join(", ")}</p>
              </div>
              {result ? <Result {...result} /> : <p className="text-base text-dim">{project.status}</p>}
            </li>
          );
        })}
      </ul>
      <div className="mt-2 flex flex-wrap justify-between gap-x-6 *:py-2">
        <Link className="link" href="/simple#projects">
          All {projectCount} projects
        </Link>
        <p className="print:hidden">
          Planning work like this? <ContactLink href={mailto}>Email me</ContactLink>
        </p>
      </div>
    </section>
  );
}

function Jobs() {
  return (
    <section aria-labelledby="jobs">
      <h2 id="jobs" className="section-title">
        Jobs
      </h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.startDate} className="flex justify-between gap-x-4 border-b border-rule py-2.5 max-md:flex-col">
            <span>
              {job.title}
              {job.officialTitle && <span className="text-base text-dim"> (officially {job.officialTitle})</span>},{" "}
              {job.shortName ?? job.company}
            </span>
            <span className="whitespace-nowrap text-dim">{yearSpan(job)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact">
      <h2 id="contact" className="section-title">
        Contact
      </h2>
      <ul className="mt-4 space-y-2">
        {config.contactRoutes.map(({ audience, pitch, action, seeMy }) => (
          <li key={audience}>
            {audience} {pitch}{" "}
            <ContactLink href={"email" in action ? emailLink(action.email) : action.href}>{action.label}</ContactLink>
            {seeMy && (
              <>
                {" or see my "}
                <ContactLink href={seeMy.href}>{seeMy.label}</ContactLink>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <main className="column relative pt-7 md:pt-18">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Badge arrives className="max-md:-mt-7" />
      <Intro />
      <Work />
      <Jobs />
      <Contact />
    </main>
  );
}
