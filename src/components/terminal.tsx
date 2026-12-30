"use client";

import { useEffect, useRef, useState } from "react";
import { useRunAction } from "@/hooks/use-run-action";
import { runCommand } from "@/lib/terminal";

type Line = { kind: "input" | "output"; text: string };

const transcript = (input: string, output: string[]): Line[] => [
  { kind: "input", text: input },
  ...output.map((text): Line => ({ kind: "output", text })),
];

const BOOT = ["whoami", "cat now.txt"].flatMap((command) => {
  const result = runCommand(command);
  return transcript(command, result.type === "print" ? result.lines : []);
});

const BOOT_STEP_MS = 90;

export default function Terminal() {
  const [lines, setLines] = useState(BOOT);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [recall, setRecall] = useState(0);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const runAction = useRunAction();

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines]);

  const submit = (event: React.SubmitEvent) => {
    event.preventDefault();
    const result = runCommand(value);
    setValue("");
    if (result.type === "noop") {
      setRecall(history.length);
      return;
    }

    setHistory([...history, value]);
    setRecall(history.length + 1);
    if (result.type === "clear") {
      setLines([]);
      return;
    }
    setLines([...lines, ...transcript(value, result.lines)]);
    if (result.action) runAction(result.action);
  };

  const recallHistory = (event: React.KeyboardEvent) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step || history.length === 0) return;
    event.preventDefault();
    const next = Math.min(Math.max(recall + step, 0), history.length);
    if (next === recall) return;
    if (recall === history.length) setDraft(value);
    setRecall(next);
    setValue(history[next] ?? draft);
  };

  return (
    <div className="flex h-88 flex-col border border-line bg-surface font-mono text-sm">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-dim">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="size-2 bg-accent" />
          <i className="size-2 bg-line" />
          <i className="size-2 bg-line" />
        </span>
        ~/brian
      </div>
      <div
        ref={logRef}
        role="log"
        aria-label="Terminal output"
        tabIndex={0}
        className="flex-1 overflow-y-auto px-4 py-3 leading-7"
      >
        {lines.map(({ kind, text }, index) => (
          <div
            key={index}
            className={`boot-line whitespace-pre-wrap ${kind === "output" ? "text-dim" : ""}`}
            style={index < BOOT.length ? { animationDelay: `${index * BOOT_STEP_MS}ms` } : undefined}
          >
            {kind === "input" && (
              <span aria-hidden="true" className="text-accent">
                ${" "}
              </span>
            )}
            {text}
          </div>
        ))}
      </div>
      <form
        onSubmit={submit}
        className="flex items-center gap-2 border-t border-line px-4 noscript:hidden"
      >
        <span aria-hidden="true" className="text-accent">
          $
        </span>
        <input
          aria-label="Terminal command"
          className="h-11 min-w-0 flex-1 bg-transparent text-base caret-accent outline-none placeholder:text-dim sm:text-sm"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={recallHistory}
          placeholder="try ls, or help"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
