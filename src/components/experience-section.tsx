import Link from "next/link";
import { ViewTransition } from "react";
import Section from "@/components/section";
import SectionLink from "@/components/section-link";
import { config, type Project } from "@/config";
import { dateSpan, roles, roleType } from "@/lib/work";

function ProjectSummary({ project }: { project: Project }) {
  const [metric] = project.metrics ?? [];
  const title = (
    <span className="display inline-block text-2xl">{project.title}</span>
  );

  return (
    <div className="grid gap-x-8 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_9.5rem]">
      <div>
        <h4 className="flex items-baseline gap-3">
          {project.slug ? (
            <>
              <ViewTransition name={`work-${project.slug}`} share="morph" default="none">
                {title}
              </ViewTransition>
              <span
                aria-hidden="true"
                className="font-mono text-xl text-accent transition-transform duration-200 ease-out group-hover:translate-x-1.5"
              >
                →
              </span>
            </>
          ) : (
            title
          )}
        </h4>
        <p className="mt-2 max-w-[58ch]">{project.description}</p>
        <p className="mt-2 font-mono text-sm text-dim">{project.tags?.join(", ")}</p>
      </div>
      {metric && (
        <p className="text-sm text-dim">
          <span className="display block text-2xl text-fg">{metric.value}</span>
          {metric.label}
        </p>
      )}
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <Section
      id="work"
      index="02"
      title="selected work"
      lead="Mostly public-sector systems for ministries in British Columbia. Open a project to see what I built."
    >
      <div className="space-y-16">
        {roles.map((role) => (
          <article key={`${role.title}-${role.startDate}`}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-4">
              <h3 className="text-lg font-bold">
                {role.title}
                {role.company && (
                  <span className="block font-normal text-dim">{role.company}</span>
                )}
              </h3>
              <p className="font-mono text-sm text-dim tabular-nums">
                {roleType(role)}, {dateSpan(role)}
              </p>
            </header>
            <ul className="divide-y divide-line border-b border-line">
              {role.projects?.map((project) => (
                <li key={project.title}>
                  {project.slug ? (
                    <Link
                      href={`/work/${project.slug}`}
                      className="group block transition-colors duration-150 hover:bg-surface"
                    >
                      <ProjectSummary project={project} />
                    </Link>
                  ) : (
                    <ProjectSummary project={project} />
                  )}
                </li>
              ))}
            </ul>
            {role.type === "internship" && (
              <SectionLink href="/#students" className="link mt-3 inline-flex min-h-11 items-center">
                Applying for a co-op like this? Ask me about it
              </SectionLink>
            )}
          </article>
        ))}

        {config.education.items.map((item) => (
          <article key={item.school}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-lg font-bold">
                {item.degree}
                <span className="block font-normal text-dim">{item.school}</span>
              </h3>
              <p className="font-mono text-sm text-dim tabular-nums">{dateSpan(item)}</p>
            </header>
            <p className="mt-3 max-w-[58ch]">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
