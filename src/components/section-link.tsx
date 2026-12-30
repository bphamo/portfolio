"use client";

import Link from "next/link";
import { showOnPage } from "@/lib/scroll";

type Props = Omit<React.ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string };

/** For links that can point at the page they are on. */
export default function SectionLink(props: Props) {
  return <Link {...props} onNavigate={() => showOnPage(props.href)} />;
}
