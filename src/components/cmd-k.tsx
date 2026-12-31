"use client";

import { useEffect, useRef, useState } from "react";
import { useRunAction } from "@/hooks/use-run-action";
import { filterCommands, type Command } from "@/lib/actions";

const DIALOG_ID = "command-palette";
const LIST_ID = "command-list";
const optionId = (index: number) => `command-${index}`;

function getDialog() {
  return document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
}

export function openPalette() {
  getDialog()?.showModal();
  // A hidden list can't scroll, so this can't happen on close.
  document.getElementById(LIST_ID)?.scrollTo({ top: 0 });
}

export default function CommandPalette() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const runAction = useRunAction();
  const results = filterCommands(query);

  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      const dialog = getDialog();
      if (dialog?.open) dialog.close();
      else openPalette();
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);

  const run = (command: Command) => {
    getDialog()?.close();
    runAction(command.action);
  };

  const search = (text: string) => {
    setQuery(text);
    setSelected(0);
    listRef.current?.scrollTo({ top: 0 });
  };

  const select = (index: number) => {
    setSelected(index);
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    // While an input method is composing, these keys belong to it. Safari
    // reports the confirming Enter only through key code 229.
    const { isComposing, keyCode } = event.nativeEvent;
    if (results.length === 0 || isComposing || keyCode === 229) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      select((selected + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      select((selected - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[selected]);
    }
  };

  return (
    <dialog
      id={DIALOG_ID}
      aria-label="Menu"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={() => search("")}
      className="palette mx-auto mt-[12dvh] w-[min(36rem,calc(100vw-1.5rem))] box overflow-hidden bg-surface text-fg"
    >
      <div className="flex items-center border-b-[2.5px] border-line">
        <input
          type="text"
          role="combobox"
          aria-label="Search commands"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={LIST_ID}
          aria-activedescendant={results.length > 0 ? optionId(selected) : undefined}
          className="h-14 min-w-0 flex-1 bg-transparent px-5 text-lg outline-none placeholder:text-dim"
          placeholder="Try contact, resume or carbon"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => search(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className="h-14 px-5 font-semibold hover:bg-fg hover:text-bg"
          onClick={() => getDialog()?.close()}
        >
          Close
        </button>
      </div>
      <ul
        ref={listRef}
        id={LIST_ID}
        role="listbox"
        aria-label="Commands"
        className="max-h-[min(26rem,60dvh)] overflow-y-auto overscroll-contain py-2"
      >
        {results.map((command, index) => (
          <li
            key={command.label}
            id={optionId(index)}
            role="option"
            aria-selected={index === selected}
            onPointerMove={() => setSelected(index)}
            onClick={() => run(command)}
            className="flex min-h-11 cursor-pointer items-center justify-between gap-4 px-5 font-semibold aria-selected:bg-fg aria-selected:text-bg forced-colors:aria-selected:outline-2 forced-colors:aria-selected:-outline-offset-2"
          >
            <span className="first-letter:uppercase">{command.label}</span>
            <span className="font-normal first-letter:uppercase">{command.group}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="px-5 pb-4 text-dim empty:hidden">
        {results.length === 0 ? `Nothing matches "${query}".` : ""}
      </p>
    </dialog>
  );
}
