import SiteFooter from "@/components/site-footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    // The badge can swing past the edge of a narrow window.
    <div className="overflow-x-clip">
      {children}
      <SiteFooter />
    </div>
  );
}
