import Section from "@/components/section";
import { config } from "@/config";

export default function ReadingSection() {
  const { items, title, subtitle } = config.reading;

  return (
    <Section id="reading" index="04" title={title} lead={subtitle}>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.title} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <p className="font-mono text-sm text-dim sm:pt-1">{item.tag.toLowerCase()}</p>
            <div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-dim">{item.by}</p>
              <p className="mt-2 max-w-[58ch]">{item.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
