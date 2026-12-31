type SectionProps = {
  id: string;
  tone: "white" | "blue" | "green" | "carbon";
  title: string;
  lead: React.ReactNode;
  children: React.ReactNode;
};

export default function Section({ id, tone, title, lead, children }: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      className="sheet outline-none"
    >
      <div className="wrap py-14 lg:py-20">
        <header className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <h2 id={`${id}-title`} className="display text-5xl sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          <p className="max-w-[46ch] text-dim">{lead}</p>
        </header>
        <div className="mt-9 lg:mt-10">{children}</div>
      </div>
    </section>
  );
}
