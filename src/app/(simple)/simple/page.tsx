import Link from "next/link";
import { config } from "@/config";
import { mailto } from "@/lib/actions";
import { dateSpan, roles, roleType } from "@/lib/work";

export default function SimplePage() {
  return (
    <>
      <Link href="/" className="link inline-flex min-h-11 items-center text-dim print:hidden">
        Back to the full site
      </Link>

      <header className="mt-6 print:mt-0">
        <h1 className="text-4xl font-bold">{config.fullName}</h1>
        <p className="mt-1 text-dim">
          {config.jobTitle}, {config.location}, {config.availability}
        </p>
        <p className="mt-3 text-lg">{config.hero.subtitle}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 *:py-1">
          <li>
            <a className="link" href={mailto}>
              {config.contactEmail}
            </a>
          </li>
          <li>
            <a className="link" href={config.social.linkedin.url}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={config.social.github.url}>
              GitHub
            </a>
          </li>
          <li>
            <a className="link" href={config.social.githubOrg.url}>
              GitHub org
            </a>
          </li>
          {config.hero.resume && (
            <li className="print:hidden">
              <a className="link" href={config.hero.resume}>
                Résumé
              </a>
            </li>
          )}
        </ul>
      </header>

      <h2 className="mt-12 border-b border-line pb-2 text-2xl font-bold">Experience</h2>
      {roles.map((role) => (
        <section key={`${role.title}-${role.startDate}`} className="mt-8">
          <h3 className="text-xl font-bold">
            {role.title}
            {role.officialTitle && ` (officially ${role.officialTitle})`}
          </h3>
          {role.clients && <p>Clients: {role.clients.replace(/\bthe /g, "")}</p>}
          <p className="text-dim">
            {[role.company, roleType(role), dateSpan(role)].filter(Boolean).join(", ")}
          </p>
          {role.projects?.map((project) => (
            <div key={project.title} className="mt-5">
              <h4 className="font-bold">{project.title}</h4>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="mt-2 text-dim">{project.tags?.join(", ")}</p>
            </div>
          ))}
        </section>
      ))}

      <h2 className="mt-12 border-b border-line pb-2 text-2xl font-bold">Skills</h2>
      <dl className="mt-4 space-y-2">
        {config.stackGroups.map(({ title, items }) => (
          <div key={title}>
            <dt className="inline font-bold">{title}: </dt>
            <dd className="inline">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 border-b border-line pb-2 text-2xl font-bold">Education</h2>
      {config.education.items.map((item) => (
        <section key={item.school} className="mt-4">
          <h3 className="font-bold">{item.degree}</h3>
          <p className="text-dim">
            {item.school}, {dateSpan(item)}
          </p>
          <p className="mt-2">{item.description}</p>
        </section>
      ))}
    </>
  );
}
