import Link from "next/link";
import ConsentReset from "@/components/consent-reset";
import { config } from "@/config";

export default function SiteFooter() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-line py-8 text-dim">
        <p>{config.fullName}</p>
        <ul className="flex flex-wrap gap-x-6 *:py-1.5">
          <li>
            <a className="link hover:text-fg" href={config.social.github.url} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="link hover:text-fg" href={config.social.linkedin.url} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <Link className="link hover:text-fg" href="/simple">
              Plain version
            </Link>
          </li>
          <li>
            <ConsentReset />
          </li>
        </ul>
      </div>
    </footer>
  );
}
