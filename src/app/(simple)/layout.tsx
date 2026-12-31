import type { Metadata } from "next";
import PageHeader from "@/components/page-header";
import SiteFooter from "@/components/site-footer";
import { config } from "@/config";

export const metadata: Metadata = {
  title: "Everything on one page",
  description: `${config.fullName}'s projects, skills and education on one printable page.`,
  alternates: { canonical: "/simple" },
};

export default function SimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader />
      <main className="column pt-6 md:pt-8 print:w-full print:p-0">{children}</main>
      <SiteFooter />
    </>
  );
}
