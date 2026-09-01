import type { ReactNode } from "react";

export type TermColor =
  | "default"
  | "dim"
  | "accent"
  | "cyan"
  | "red"
  | "yellow"
  | "green"
  | "purple";

export interface TermSpan {
  text: string;
  color?: TermColor;
  bold?: boolean;
  dim?: boolean;
}

export type TermLine = TermSpan[];

export type OutputBlock =
  | { kind: "lines"; lines: TermLine[] }
  | { kind: "view"; view: string; data?: unknown }
  | { kind: "html"; node: ReactNode };

export interface OutputEntry {
  id: string;
  command?: string; // echoed command (when not silent)
  cwd?: string;     // cwd at time of this entry (for prompt display)
  blocks: OutputBlock[];
}

export type ThemeName = "cyber" | "night" | "day";

export interface Theme {
  name: ThemeName;
  label: string;
}

export const THEMES: Record<ThemeName, Theme> = {
  cyber: { name: "cyber", label: "cyber" },
  night: { name: "night", label: "night" },
  day: { name: "day", label: "day" },
};
