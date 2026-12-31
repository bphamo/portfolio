import Section from "@/components/section";
import { config } from "@/config";

export default function ReadingSection() {
  const { items, title, subtitle } = config.reading;

  return (
    <Section id="reading" tone="green" title={title} lead={subtitle}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="box flex flex-col bg-surface p-6">
            <p className="self-start rounded-full bg-green px-3 py-0.5 text-base font-semibold text-ink">
              {item.tag}
            </p>
            <h3 className="mt-6 text-2xl leading-tight font-bold">{item.title}</h3>
            <p className="mt-1 text-dim">{item.by}</p>
            <p className="mt-6">{item.note}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
