import Link from "next/link";
import ExternalLink from "@/components/external-link";
import { config } from "@/config";
import { emailLink } from "@/lib/contact";

/** For every page but the home page, which starts with the name itself. */
export default function PageHeader({ subject }: { subject?: string }) {
  return (
    <header className="column flex items-center justify-between gap-4 pt-4 font-semibold print:hidden">
      <Link href="/" className="link inline-flex min-h-11 items-center font-display tracking-[-0.02em]">
        {config.name} Pham
      </Link>
      <p className="flex gap-5">
        <a className="link inline-flex min-h-11 items-center" href={emailLink(subject ? { subject } : {})}>
          Email me
        </a>
        {config.hero.resume && (
          <ExternalLink className="link inline-flex min-h-11 items-center" href={config.hero.resume}>
            Résumé
          </ExternalLink>
        )}
      </p>
    </header>
  );
}
