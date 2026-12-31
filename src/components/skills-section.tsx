import Link from "next/link";
import Section from "@/components/section";
import { config } from "@/config";
import { getCaseStudy } from "@/lib/work";

function Ticked() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-11 shrink-0 overflow-visible sm:size-14" fill="none">
      <rect x="3" y="9" width="36" height="36" rx="6" className="fill-surface stroke-line" strokeWidth="3" />
      <path
        d="M10 27.5 19.5 37 46 3"
        pathLength="1"
        className="tick stroke-stamp"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SkillsSection() {
  return (
    <Section
      id="about"
      tone="blue"
      title="What I bring"
      lead="A short list. Most of these compound: a migration without DevOps is a rough afternoon, and there’s no architecture without stakeholder management."
    >
      <ul className="box divide-y-[2.5px] divide-line overflow-hidden">
        {config.capabilities.map(({ title, description, evidence }) => (
          <li key={title} className="flex gap-5 p-5 sm:gap-8 sm:p-8">
            <Ticked />
            <div className="grid flex-1 gap-x-10 gap-y-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <h3 className="display text-3xl sm:text-5xl">{title}</h3>
              <div>
                <p className="text-lg sm:text-xl">{description}</p>
                <p className="mt-1.5 flex flex-wrap gap-x-5 font-semibold">
                  {evidence.map((slug) => (
                    <Link key={slug} href={`/work/${slug}`} className="link py-1">
                      {getCaseStudy(slug)?.project.title}
                    </Link>
                  ))}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
