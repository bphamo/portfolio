"use client";

import { useEffect, useRef } from "react";

const REST = 3;
const MAX = 38;
const STIFFNESS = 38;
const DAMPING = 2.6;

const clamp = (value: number) => Math.min(Math.max(value, -MAX), MAX);

/** Hangs its children from a point, to be grabbed and let go. */
export default function StaffBadge({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const swing = useRef({ angle: REST, speed: 0, grab: undefined as number | undefined, target: REST, frame: 0 });

  useEffect(() => {
    const state = swing.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  const show = (angle: number) => ref.current?.style.setProperty("--swing", `${angle.toFixed(2)}deg`);

  /** Degrees from straight down, seen from where the strap is fixed. */
  const pointerAngle = (event: React.PointerEvent) => {
    const top = ref.current!.parentElement!.getBoundingClientRect();
    const across = event.clientX - (top.left + top.width / 2);
    return (-Math.atan2(across, Math.max(event.clientY - top.top, 40)) * 180) / Math.PI;
  };

  const run = () => {
    const state = swing.current;
    let last = performance.now();
    cancelAnimationFrame(state.frame);
    const step = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const held = state.grab !== undefined;
      const pull = held ? 260 : STIFFNESS;
      const drag = held ? 28 : DAMPING;
      const goal = held ? state.target : REST;
      state.speed += (pull * (goal - state.angle) - drag * state.speed) * seconds;
      state.angle += state.speed * seconds;
      show(state.angle);
      if (held || Math.abs(state.speed) > 0.05 || Math.abs(goal - state.angle) > 0.05) {
        state.frame = requestAnimationFrame(step);
      }
    };
    state.frame = requestAnimationFrame(step);
  };

  const grab = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.style.animation = "none";
    swing.current.grab = pointerAngle(event) - swing.current.angle;
    swing.current.target = swing.current.angle;
    run();
  };

  const move = (event: React.PointerEvent) => {
    const { grab: offset } = swing.current;
    if (offset !== undefined) swing.current.target = clamp(pointerAngle(event) - offset);
  };

  const release = () => {
    swing.current.grab = undefined;
  };

  return (
    <div className={className}>
      <div
        ref={ref}
        className="badge"
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
      >
        {children}
      </div>
    </div>
  );
}
