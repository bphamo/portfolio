import Link from "next/link";
import Section from "@/components/section";
import { config } from "@/config";
import { getCaseStudy } from "@/lib/work";

export default function SkillsSection() {
  return (
    <Section
      id="about"
      index="01"
      title="what I bring"
      lead="A short list. Most of these compound: building public-sector tools without DevOps is a rough afternoon, and there's no healthcare engineering without stakeholder management."
    >
      <ul className="divide-y divide-line border-y border-line">
        {config.capabilities.map(({ title, description, evidence }) => (
          <li key={title} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <h3 className="display text-xl">{title}</h3>
            <div>
              <p>{description}</p>
              <p className="mt-1 flex flex-wrap gap-x-4 font-mono text-sm text-dim">
                {evidence.map((slug) => (
                  <Link key={slug} href={`/work/${slug}`} className="link py-1 hover:text-fg">
                    {getCaseStudy(slug)?.project.title}
                  </Link>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
