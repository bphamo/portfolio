"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SectionLink from "@/components/section-link";
import { SECTIONS } from "@/lib/actions";
import { focusSection } from "@/lib/scroll";

export default function SectionNav() {
  const pathname = usePathname();
  const [visible, setVisible] = useState<string>();

  useEffect(() => {
    if (window.location.hash) focusSection(window.location.hash.slice(1));
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setVisible(target.id);
          else setVisible((current) => (current === target.id ? undefined : current));
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const id of SECTIONS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [pathname]);

  const current = pathname === "/" ? visible : "work";

  return (
    <nav aria-label="Sections" className="hidden md:block">
      <ul className="flex gap-1">
        {SECTIONS.map((id) => (
          <li key={id}>
            <SectionLink
              href={`/#${id}`}
              aria-current={current === id ? "true" : undefined}
              className="flex min-h-10 items-center rounded-lg px-2.5 font-semibold capitalize transition-colors duration-150 hover:bg-surface aria-[current]:bg-fg aria-[current]:text-bg forced-colors:aria-[current]:underline"
            >
              {id}
            </SectionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
