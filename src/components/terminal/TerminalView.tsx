"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { OutputEntry, ThemeName } from "@/lib/terminal/types";
import BlocksRenderer from "./BlocksRenderer";
import { getCompletions } from "@/lib/terminal/execute";

interface TerminalViewProps {
  entries: OutputEntry[];
  cwd: string;
  themeName: ThemeName;
  name: string;
  history: string[];
  onSubmit: (raw: string) => void;
  onClear: () => void;
}

function displayCwd(cwd: string): string {
  if (cwd === "/home/abhijith") return "~";
  if (cwd.startsWith("/home/abhijith/")) return "~" + cwd.slice("/home/abhijith".length);
  return cwd;
}

function PromptLabel({ cwd, name }: { cwd: string; name: string }) {
  return (
    <span className="shrink-0 font-mono text-[13px]">
      <span className="text-accent">{name.toLowerCase()}</span>
      <span className="text-muted">@</span>
      <span className="text-accent-cyan">security</span>
      <span className="text-muted">:</span>
      <span className="text-accent">{displayCwd(cwd)}</span>
      <span className="text-accent-cyan">$</span>
      <span className="text-muted"> </span>
    </span>
  );
}

export default function TerminalView({ entries, cwd, onSubmit, onClear, name, history, themeName }: TerminalViewProps) {
  const [input, setInput] = useState("");
  const [histIndex, setHistIndex] = useState<number | null>(null);
  const draftRef = useRef("");
  const tabCycleRef = useRef<string[]>([]);
  const tabIndexRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [entries, scrollToBottom]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const runSubmit = useCallback(
    (raw: string) => {
      if (!raw.trim()) return;
      onSubmit(raw);
      setInput("");
      setHistIndex(null);
      tabCycleRef.current = [];
      tabIndexRef.current = 0;
      scrollToBottom();
    },
    [onSubmit, scrollToBottom]
  );

  const getCurrentWord = (value: string): { start: number; word: string } => {
    const trimmed = value;
    const lastSpace = trimmed.lastIndexOf(" ");
    if (lastSpace < 0) return { start: 0, word: trimmed };
    return { start: lastSpace + 1, word: trimmed.slice(lastSpace + 1) };
  };

  const handleTab = (e: React.KeyboardEvent) => {
    e.preventDefault();
    const { start, word } = getCurrentWord(input);
    if (!word) return;
    const completions = getCompletions(word);
    if (completions.length === 0) return;

    // reset cycle if word changed
    if (tabCycleRef.current.join("|") !== completions.join("|")) {
      tabCycleRef.current = completions;
      tabIndexRef.current = 0;
    }

    const pick = completions[tabIndexRef.current % completions.length];
    tabIndexRef.current += 1;
    const next = input.slice(0, start) + pick + input.slice(start + word.length);
    setInput(next);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.setSelectionRange(next.length, next.length);
      }
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && (e.key === "l" || e.key === "L")) {
      e.preventDefault();
      onClear();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      runSubmit(input);
      return;
    }
    if (e.key === "Tab") {
      handleTab(e);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const hist = history;
      if (hist.length === 0) return;
      if (histIndex === null) {
        draftRef.current = input;
        setHistIndex(hist.length - 1);
        setInput(hist[hist.length - 1]);
        moveCaret(hist[hist.length - 1]);
      } else if (histIndex > 0) {
        const idx = histIndex - 1;
        setHistIndex(idx);
        setInput(hist[idx]);
        moveCaret(hist[idx]);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const hist = history;
      if (hist.length === 0) return;
      if (histIndex !== null && histIndex < hist.length - 1) {
        const idx = histIndex + 1;
        setHistIndex(idx);
        setInput(hist[idx]);
        moveCaret(hist[idx]);
      } else {
        setHistIndex(null);
        setInput(draftRef.current);
        moveCaret(draftRef.current);
      }
      return;
    }
    // typing resets tab cycle
    tabCycleRef.current = [];
    tabIndexRef.current = 0;
  };

  const moveCaret = (value: string) => {
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) el.setSelectionRange(value.length, value.length);
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (histIndex !== null) setHistIndex(null);
  };

  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
      data-theme={themeName}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface-2 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
        </div>
        <span className="font-mono text-[11px] text-muted">abhijith@security: /portfolio — bash</span>
        <span className="font-mono text-[10px] text-accent">●</span>
      </div>

      {/* Output */}
      <div
        ref={scrollRef}
        className="term-scroll h-[clamp(320px,60vh,560px)] overflow-y-auto px-4 py-3"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {entries.map((entry) => (
          <EntryRow key={entry.id} entry={entry} name={name} />
        ))}
        {/* Input line */}
        <form
          className="mt-1 flex items-start gap-0"
          onSubmit={(e) => {
            e.preventDefault();
            runSubmit(input);
          }}
        >
          <PromptLabel cwd={cwd} name={name} />
          <input
            ref={inputRef}
            className="term-input min-w-0 flex-1 bg-transparent font-mono text-[13px] text-foreground caret-accent outline-none"
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal command input"
            enterKeyHint="send"
          />
        </form>
      </div>
    </div>
  );
}

function EntryRow({ entry, name }: { entry: OutputEntry; name: string }) {
  const cwd = entry.cwd || "";
  return (
    <div className="mb-1">
      {entry.command !== undefined && (
        <div className="flex items-start">
          <PromptLabel cwd={cwd} name={name} />
          <span className="whitespace-pre-wrap break-words font-mono text-[13px] text-foreground">
            {entry.command}
          </span>
        </div>
      )}
      <BlocksRenderer blocks={entry.blocks} />
    </div>
  );
}
