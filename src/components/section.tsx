type SectionProps = {
  id: string;
  index: string;
  title: string;
  lead: string;
  children: React.ReactNode;
};

export default function Section({ id, index, title, lead, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} tabIndex={-1} className="wrap outline-none">
      <div className="rule-draw grid gap-x-10 gap-y-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-28">
        <header className="self-start lg:sticky lg:top-24">
          <h2 id={`${id}-title`} className="display text-3xl sm:text-4xl">
            <span aria-hidden="true" className="mr-3 align-[0.5em] text-[0.45em] text-accent">
              {index}
            </span>
            {title}
          </h2>
          <p className="mt-4 max-w-[38ch] text-dim">{lead}</p>
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}
