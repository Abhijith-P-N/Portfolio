import type { OutputBlock } from "./types";

export type ThemeName = import("./types").ThemeName;

export interface CommandContext {
  cwd: string;
  setCwd: (path: string) => void;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
  history: string[];
  raw: string;
  /** Execute another command like a command (used by hidden easter eggs). */
  run?: (input: string) => CommandResult;
  /** Open a specific project detail view in-terminal. */
  openProject?: (id: string) => void;
  /** Switch to recruiter mode. */
  switchMode: () => void;
  /** Open an external URL in a new tab. */
  openExternal: (url: string) => void;
  /** Toggle matrix visual effect. */
  setMatrix: (on: boolean) => void;
}

export interface CommandResult {
  blocks: OutputBlock[];
  silent?: boolean;
  /** Set cwd without echoing a new line (used by cd). */
  noEcho?: boolean;
  /** Force the entry not to be persisted to history. */
  isHidden?: boolean;
}

export interface CommandDef {
  name: string;
  aliases?: string[];
  description: string;
  usage?: string;
  argCount?: "none" | "any" | "exact";
  run: (args: string[], ctx: CommandContext) => CommandResult;
}
