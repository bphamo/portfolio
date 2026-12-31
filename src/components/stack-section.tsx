import Section from "@/components/section";
import Tally from "@/components/tally";
import Terminal from "@/components/terminal";
import { config } from "@/config";
import { projectsUsing } from "@/lib/work";

export default function StackSection() {
  return (
    <Section
      id="stack"
      tone="carbon"
      title="Tech I reach for"
      lead="Daily drivers, mostly. The ones I’d happily debug at 11pm with no caffeine left, with a mark for each project here that uses them."
    >
      <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-20">
        {config.stackGroups.map(({ title, items }) => (
          <div key={title}>
            <h3 className="text-dim">{title}</h3>
            <dl className="mt-3 space-y-2.5">
              {items.map((tech) => {
                const count = projectsUsing(tech).length;
                return (
                  <div key={tech} className="flex items-center justify-between gap-4">
                    <dt className="text-xl font-semibold">{tech}</dt>
                    <dd>
                      {count > 0 && <Tally count={count} />}
                      <span className="sr-only">
                        {count === 0 ? "in use" : `${count} ${count === 1 ? "project" : "projects"}`}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
      <Terminal />
    </Section>
  );
}
