import Section from "@/components/section";
import { config } from "@/config";
import { projectsUsing } from "@/lib/work";

export default function StackSection() {
  return (
    <Section
      id="stack"
      index="03"
      title="tech I reach for"
      lead="Daily drivers, mostly. The ones I'd happily debug at 11pm with no caffeine left, and how many projects here use each."
    >
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {config.stackGroups.map(({ title, items }) => (
          <div key={title}>
            <h3 className="font-bold">{title}</h3>
            <dl className="mt-3 divide-y divide-line border-y border-line">
              {items.map((tech) => {
                const count = projectsUsing(tech).length;
                return (
                  <div key={tech} className="flex justify-between gap-4 py-2">
                    <dt className="font-mono">{tech}</dt>
                    <dd className="text-dim tabular-nums">
                      {count} {count === 1 ? "project" : "projects"}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}
