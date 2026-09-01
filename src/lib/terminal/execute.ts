import { getCommand, completeCommandPrefix } from "./commands";
import type { CommandContext, CommandResult } from "./types-command";
import type { OutputBlock } from "./types";
import { lines } from "./format";
import { projects } from "@/data/projects";

export interface ParsedCommand {
  name: string;
  args: string[];
}

export function parseInput(raw: string): ParsedCommand {
  const trimmed = raw.trim();
  if (!trimmed) return { name: "", args: [] };
  const parts = trimmed.split(/\s+/);
  return { name: parts[0].toLowerCase(), args: parts.slice(1) };
}

function unknownBlock(name: string): OutputBlock {
  return {
    kind: "lines",
    lines: lines([
      "",
      `{{red}}Command not found: ${name}{{/red}}`,
      "",
      "Type 'help' to see available commands.",
      "",
    ]),
  };
}

export function execute(raw: string, ctx: CommandContext): CommandResult {
  const { name, args } = parseInput(raw);
  if (!name) return { blocks: [], silent: true };
  const cmd = getCommand(name);
  const fullCtx: CommandContext = { ...ctx, raw };
  if (!cmd) {
    // Bare project names (e.g. the virtual directory of a project) open the
    // project detail view directly.
    const project = projects.find((p) => p.id === name);
    if (project) {
      const openCmd = getCommand("project");
      if (openCmd) {
        return openCmd.run([project.id], fullCtx);
      }
    }
    return { blocks: [unknownBlock(name)] };
  }
  return cmd.run(args, fullCtx);
}

export function getCompletions(fragment: string): string[] {
  const commandMatches = completeCommandPrefix(fragment);
  const projectMatches = projects
    .map((p) => p.id)
    .filter((id) => id.startsWith(fragment.toLowerCase()));
  return Array.from(new Set([...commandMatches, ...projectMatches])).sort();
}
