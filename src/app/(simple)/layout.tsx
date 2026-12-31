import type { Metadata } from "next";
import { config } from "@/config";

export const metadata: Metadata = {
  title: "Plain version",
  description: `${config.fullName}'s experience, skills and education on one printable page.`,
  alternates: { canonical: "/simple" },
};

export default function SimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-tone="white" className="min-h-dvh">
      <main className="mx-auto max-w-[72ch] px-5 py-10 sm:py-16 print:p-0">{children}</main>
    </div>
  );
}
