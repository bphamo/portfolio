import Link from "next/link";
import HiringPrompt from "@/components/hiring-prompt";
import ProjectCard from "@/components/project-card";
import ProjectRow from "@/components/project-row";
import Section from "@/components/section";
import SectionLink from "@/components/section-link";
import { config, type Project } from "@/config";
import { caseStudies, dateSpan, getCaseStudy, placeOf, roles, roleType } from "@/lib/work";

type EntryHeaderProps = { title: string; official?: string; place?: string; when: string };

function EntryHeader({ title, official, place, when }: EntryHeaderProps) {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
      <h3 className="text-2xl font-bold">
        {title}
        {official && <span className="text-lg font-normal text-dim"> (officially {official})</span>}
        {place && <span className="block text-lg font-normal text-dim">{place}</span>}
      </h3>
      <p className="tabular-nums first-letter:uppercase">{when}</p>
    </header>
  );
}

const paperOf = ({ slug }: Project) => (slug && getCaseStudy(slug)?.paper) || "white";

const coop = caseStudies.find(({ role }) => role.type === "internship");

export default function ExperienceSection() {
  return (
    <Section
      id="work"
      tone="white"
      title="Selected work"
      lead={
        <>
          Mostly public-sector systems in British Columbia. Open a project to see what I built.
          {coop && (
            <>
              {" "}
              Student?{" "}
              <Link href={`/work/${coop.slug}`} className="link font-semibold text-fg">
                Start with my <span className="whitespace-nowrap">co-op</span> project
              </Link>
              .
            </>
          )}
        </>
      }
    >
      <div className="space-y-14 lg:space-y-16">
        {roles.map((role, position) => (
          <article key={`${role.title}-${role.startDate}`}>
            <EntryHeader
              title={role.title}
              official={role.officialTitle}
              place={placeOf(role)}
              when={`${roleType(role)}, ${dateSpan(role)}`}
            />
            {position === 0 ? (
              <ul className="mt-5 grid gap-x-8 gap-y-7 pr-2.5 lg:grid-cols-2">
                {role.projects?.map((project, index, { length }) => {
                  // An odd one out leads, across both columns.
                  const wide = index === 0 && length % 2 === 1;
                  return (
                    <li key={project.title} className={wide ? "lg:col-span-2" : ""}>
                      <ProjectCard project={project} paper={paperOf(project)} wide={wide} />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="box mt-5 divide-y-[2.5px] divide-line overflow-hidden">
                {role.projects?.map((project) => (
                  <li key={project.title} data-paper={paperOf(project)}>
                    <ProjectRow project={project} />
                  </li>
                ))}
              </ul>
            )}
            {role.type === "internship" && (
              <SectionLink href="/#students" className="link mt-7 inline-flex min-h-11 items-center font-semibold">
                Applying for a co-op like this? Ask me about it
              </SectionLink>
            )}
          </article>
        ))}

        {config.education.items.map((item) => (
          <article key={item.school}>
            <EntryHeader title={item.degree} place={item.school} when={dateSpan(item)} />
            <p className="mt-4 max-w-[58ch]">{item.description}</p>
          </article>
        ))}

        <HiringPrompt />
      </div>
    </Section>
  );
}
