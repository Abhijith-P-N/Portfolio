"use client";

import { useCallback, useRef, useState } from "react";
import type { OutputEntry, ThemeName } from "@/lib/terminal/types";
import { THEMES } from "@/lib/terminal/types";
import { execute, parseInput } from "@/lib/terminal/execute";
import { bannerBlock } from "@/lib/terminal/commands";
import { lines } from "@/lib/terminal/format";
import { initialCwd } from "@/lib/vfs";
import { profile } from "@/data/profile";

export type ViewMode = "terminal" | "recruiter";

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `entry-${idCounter}`;
}

function initialEntries(): OutputEntry[] {
  return [
    { id: nextId(), blocks: [bannerBlock()] },
    {
      id: nextId(),
      blocks: [
        {
          kind: "lines",
          lines: lines([
            "{{dim}}Welcome to Abhijith PN's portfolio.{{/dim}}",
            "{{dim}}Type 'help' to see available commands.{{/dim}}",
            "",
          ]),
        },
      ],
    },
  ];
}

export function useTerminal() {
  const [entries, setEntries] = useState<OutputEntry[]>(() => initialEntries());
  const [history, setHistory] = useState<string[]>([]);
  const [cwd, setCwd] = useState<string>(initialCwd());
  const [themeName, setThemeName] = useState<ThemeName>("night");
  const [matrix, setMatrix] = useState(false);
  const [mode, setMode] = useState<ViewMode>("terminal");

  const historyRef = useRef<string[]>([]);

  const pushHistory = useCallback((cmd: string) => {
    if (!cmd.trim()) return;
    historyRef.current = [...historyRef.current, cmd];
    setHistory(historyRef.current);
  }, []);

  const clear = useCallback(() => setEntries([]), []);

  const openExternal = useCallback((url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const submit = useCallback(
    (raw: string) => {
      pushHistory(raw);
      const { name } = parseInput(raw);

      if (name === "clear" || name === "cls") {
        setEntries([]);
        return;
      }

      const ctx: Parameters<typeof execute>[1] = {
        cwd,
        setCwd,
        themeName,
        setTheme: (t: ThemeName) => {
          setThemeName(t);
        },
        history: historyRef.current,
        raw,
        switchMode: () => setMode("recruiter"),
        openExternal,
        setMatrix,
      };

      if (name === "recruiter") {
        setMode("recruiter");
        setEntries([]);
        return;
      }

      const result = execute(raw, ctx);
      const entry: OutputEntry = {
        id: nextId(),
        command: raw,
        cwd,
        blocks: result.blocks,
      };
      setEntries((prev) => [...prev, entry]);
    },
    [cwd, openExternal, pushHistory, themeName]
  );

  const theme = THEMES[themeName];

  return {
    entries,
    history,
    cwd,
    themeName,
    theme,
    matrix,
    setMatrix,
    mode,
    setMode,
    submit,
    clear,
    openExternal,
    name: profile.name,
  };
}
