import Link from "next/link";
import ExternalLink from "@/components/external-link";
import { config } from "@/config";
import { mailto } from "@/lib/contact";
import { dateSpan, roles, roleType } from "@/lib/work";

export default function SimplePage() {
  return (
    <>
      <header id="top">
        <h1>{config.fullName}</h1>
        <p className="mt-1 font-semibold">
          {config.jobTitle}, {config.location}, {config.availability}
        </p>
        <p className="mt-4">{config.hero.subtitle}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 [&_a]:inline-block [&_a]:py-1.5">
          <li>
            <a className="link" href={mailto}>
              {config.contactEmail}
            </a>
          </li>
          <li>
            <ExternalLink href={config.social.linkedin.url}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={config.social.github.url}>GitHub</ExternalLink>
          </li>
          <li>
            <ExternalLink href={config.social.githubOrg.url}>GitHub org</ExternalLink>
          </li>
        </ul>
      </header>

      <h2 id="projects" className="section-title">
        Projects, by job
      </h2>
      {roles.map((role) => (
        <section key={`${role.title}-${role.startDate}`} className="mt-7">
          <h3>
            {role.title}
            {role.officialTitle && ` (officially ${role.officialTitle})`}
          </h3>
          {role.clients && <p>Clients: {role.clients.replace(/\bthe /g, "")}</p>}
          <p className="text-base text-dim">
            {[role.company, roleType(role), dateSpan(role)].filter(Boolean).join(", ")}
          </p>
          {role.projects?.map(({ slug, title, bullets, tags }) => (
            <div key={title} className="mt-5">
              <h4 className="font-bold">
                {slug ? (
                  <Link className="link" href={`/work/${slug}`}>
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h4>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="mt-1.5 text-base text-dim">{tags?.join(", ")}</p>
            </div>
          ))}
        </section>
      ))}

      <h2 id="skills" className="section-title">
        Skills
      </h2>
      <dl className="mt-4 space-y-2">
        {config.stackGroups.map(({ title, items }) => (
          <div key={title}>
            <dt className="inline font-bold">{title}: </dt>
            <dd className="inline">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h2 className="section-title">Education</h2>
      {config.education.items.map((item) => (
        <section key={item.school} className="mt-4">
          <h3>{item.degree}</h3>
          <p className="text-base text-dim">
            {item.school}, {dateSpan(item)}
          </p>
          <p className="mt-1.5">{item.description}</p>
        </section>
      ))}

      {config.testimonials.items.map(({ name, title, company, quote }) => (
        <section key={name}>
          <h2 className="section-title">From someone I worked with</h2>
          <figure className="mt-4">
            <blockquote>
              <p>&ldquo;{quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-1.5 text-base text-dim">
              {[name, title, company].filter(Boolean).join(", ")}
            </figcaption>
          </figure>
        </section>
      ))}
    </>
  );
}
