import type { Metric } from "@/config";

/** A figure and what it counts: on one line on a phone, stacked beside the work elsewhere. */
export default function Result({ value, label }: Metric) {
  return (
    <p className="flex items-baseline gap-1.5 md:block">
      <span className="block font-display text-xl leading-tight tracking-[-0.03em] whitespace-nowrap text-result md:text-[1.75rem]">
        {value}
      </span>
      <span className="block text-base leading-snug text-dim">{label}</span>
    </p>
  );
}
