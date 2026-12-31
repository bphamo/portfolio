import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Paper, Project } from "@/config";

const NEXT_COPY: Record<Paper, string> = {
  white: "var(--canary)",
  blue: "var(--canary)",
  pink: "var(--blue)",
  green: "var(--pink)",
  canary: "var(--green)",
};

type Props = { project: Project; paper: Paper; wide: boolean };

function Card({ project, paper, wide }: Props) {
  const { slug, title, description, tags, metrics: [metric] = [] } = project;
  const heading = <span className="display inline-block text-3xl sm:text-[2.6rem]">{title}</span>;

  return (
    <div className="copies h-full" style={{ "--copy": NEXT_COPY[paper] } as React.CSSProperties}>
      <div
        data-paper={paper}
        className={`box relative flex h-full flex-col gap-x-10 gap-y-5 p-6 ${wide ? "lg:flex-row lg:items-end lg:justify-between lg:px-7" : ""}`}
      >
        <div className={wide ? "lg:max-w-[56%]" : ""}>
          <h4>
            {slug ? (
              <ViewTransition name={`work-${slug}`} share="morph" default="none">
                {heading}
              </ViewTransition>
            ) : (
              heading
            )}
          </h4>
          <p className="mt-3 max-w-[48ch]">{description}</p>
          <p className={`mt-2 max-w-[56ch] text-base text-dim ${slug && !metric ? "pr-12" : ""} ${wide ? "lg:pr-0" : ""}`}>{tags?.slice(0, 5).join(", ")}</p>
        </div>
        {slug && (
          <ArrowRight
            aria-hidden="true"
            strokeWidth={3}
            className={`absolute right-6 bottom-6 size-8 transition-transform duration-200 ease-out group-hover:translate-x-1 ${wide ? "lg:static lg:order-last lg:shrink-0" : ""}`}
          />
        )}
        {metric && (
          <p className={`mt-auto pr-12 text-stamp ${wide ? "lg:mt-0 lg:ml-auto lg:w-72 lg:pr-0" : ""}`}>
            <span className={`display block ${wide ? "text-6xl sm:text-7xl" : "text-5xl sm:text-6xl"}`}>
              {metric.value}
            </span>
            <span className="mt-1 block text-base leading-snug font-semibold">{metric.label}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard(props: Props) {
  const { slug } = props.project;
  if (!slug) return <Card {...props} />;
  return (
    <Link href={`/work/${slug}`} className="group block h-full rounded-[0.875rem]">
      <Card {...props} />
    </Link>
  );
}
