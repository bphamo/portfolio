const GAP = 9;

/** Counts the way a clerk does: four strokes, and a fifth across them. */
export default function Tally({ count }: { count: number }) {
  const strokes = Array.from({ length: count }, (_, index) => {
    const group = Math.floor(index / 5) * GAP * 6;
    if (index % 5 === 4) return `M${group} 20 ${group + GAP * 5} 6`;
    const x = group + GAP * ((index % 5) + 1);
    return `M${x} 3 ${x - 1.5} 23`;
  });
  const width = Math.ceil(count / 5) * GAP * 6;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} 26`}
      style={{ width: `${width / 20}rem` }}
      className="shrink-0 overflow-visible stroke-stamp"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    >
      <path d={strokes.join("")} />
    </svg>
  );
}
