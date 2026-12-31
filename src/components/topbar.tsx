import PaletteTrigger from "@/components/palette-trigger";
import SectionLink from "@/components/section-link";
import SectionNav from "@/components/section-nav";
import ThemeSwitch from "@/components/theme-switch";
import { config } from "@/config";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b-[2.5px] border-line bg-bg print:hidden">
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:gap-6">
        <SectionLink href="/" className="display flex min-h-11 items-center text-2xl whitespace-nowrap max-[23rem]:text-xl">
          Brian Pham
        </SectionLink>
        <SectionNav />
        <div className="flex items-center gap-2 lg:gap-3">
          <ThemeSwitch />
          <SectionLink href="/#contact" className="btn btn-accent min-h-11 px-3 text-base md:hidden">
            Contact
          </SectionLink>
          {config.hero.resume && (
            <a
              className="btn min-h-11 px-3 text-base max-lg:hidden"
              href={config.hero.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé
            </a>
          )}
          <PaletteTrigger />
        </div>
      </div>
    </header>
  );
}
