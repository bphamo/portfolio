import CommandPalette from "@/components/cmd-k";
import SectionLink from "@/components/section-link";
import SiteFooter from "@/components/site-footer";
import Topbar from "@/components/topbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SectionLink
        href="#main"
        className="btn btn-accent fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0 print:hidden"
      >
        Skip to content
      </SectionLink>
      <Topbar />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        {children}
      </main>
      <SiteFooter />
      <CommandPalette />
    </>
  );
}
