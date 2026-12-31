import Link from "next/link";
import ConsentReset from "@/components/consent-reset";
import ExternalLink from "@/components/external-link";
import { config } from "@/config";

export default function SiteFooter() {
  return (
    <footer className="column mt-14 border-t border-rule py-6 text-base text-dim print:hidden">
      <p>{config.fullName}</p>
      <ul className="flex flex-wrap gap-x-5 [&_a]:inline-block [&_a]:py-2">
        <li>
          <ExternalLink href={config.social.github.url}>GitHub</ExternalLink>
        </li>
        <li>
          <ExternalLink href={config.social.githubOrg.url}>GitHub org</ExternalLink>
        </li>
        <li>
          <ExternalLink href={config.social.linkedin.url}>LinkedIn</ExternalLink>
        </li>
        <li>
          <Link className="link" href="/simple">
            Everything on one page
          </Link>
        </li>
        <li>
          <ConsentReset />
        </li>
      </ul>
    </footer>
  );
}
