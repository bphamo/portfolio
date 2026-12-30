import PaletteTrigger from "@/components/palette-trigger";
import SectionLink from "@/components/section-link";
import SectionNav from "@/components/section-nav";
import ThemeSwitch from "@/components/theme-switch";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg print:hidden">
      <div className="wrap flex h-14 items-center justify-between gap-6 font-mono text-sm">
        <SectionLink href="/" className="flex min-h-11 items-center gap-2.5 font-medium">
          <span aria-hidden="true" className="size-2 bg-accent" />
          brian.pham
        </SectionLink>
        <SectionNav />
        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <SectionLink href="/#contact" className="btn btn-accent px-3 md:hidden">
            contact
          </SectionLink>
          <PaletteTrigger />
        </div>
      </div>
    </header>
  );
}
