import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/config";

/** A project from an earlier job, on one line where there is room. */
export default function ProjectRow({ project }: { project: Project }) {
  const { slug, title, description, tags, metrics: [metric] = [] } = project;
  const heading = <span className="display inline-block text-2xl sm:text-3xl">{title}</span>;
  const layout =
    "relative grid items-center gap-x-10 gap-y-2 px-6 py-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_11rem_2rem]";

  const content = (
    <>
      <h4>
        {slug ? (
          <ViewTransition name={`work-${slug}`} share="morph" default="none">
            {heading}
          </ViewTransition>
        ) : (
          heading
        )}
      </h4>
      <div>
        <p>{description}</p>
        <p className={`mt-0.5 text-base text-dim ${slug && !metric ? "max-lg:pr-12" : ""}`}>{tags?.slice(0, 5).join(", ")}</p>
      </div>
      <p className="text-stamp empty:hidden max-lg:pr-12 lg:empty:block">
        {metric && (
          <>
            <span className="display text-3xl">{metric.value}</span>{" "}
            <span className="text-base leading-snug font-semibold lg:block">{metric.label}</span>
          </>
        )}
      </p>
      {slug && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={3}
          className="size-7 transition-transform max-lg:absolute max-lg:right-6 max-lg:bottom-5 duration-200 ease-out group-hover:translate-x-1"
        />
      )}
    </>
  );

  return slug ? (
    <Link href={`/work/${slug}`} className={`group ${layout} focus-visible:-outline-offset-4`}>
      {content}
    </Link>
  ) : (
    <div className={layout}>{content}</div>
  );
}
