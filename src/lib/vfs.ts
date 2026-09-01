import { projects } from "@/data/projects";

export interface VFSNode {
  name: string;
  type: "dir" | "section";
  children?: VFSNode[];
}

const rootChildren: VFSNode[] = [
  { name: "about", type: "section" },
  { name: "skills", type: "section" },
  { name: "projects", type: "dir", children: projects.map((p) => ({ name: p.id, type: "section" })) },
  { name: "certifications", type: "section" },
  { name: "resume", type: "section" },
  { name: "contact", type: "section" },
];

const projectsRoot: VFSNode = {
  name: "projects",
  type: "dir",
  children: projects.map((p) => ({ name: p.id, type: "section" })),
};

/**
 * Completely virtual, read-only in-memory filesystem.
 * Never touches the real filesystem.
 */
export const vfs: Record<string, VFSNode> = {
  "/": {
    name: "/",
    type: "dir",
    children: rootChildren,
  },
  "/home": {
    name: "home",
    type: "dir",
    children: [{ name: "abhijith", type: "dir", children: rootChildren }],
  },
  "/home/abhijith": {
    name: "abhijith",
    type: "dir",
    children: rootChildren,
  },
  "/home/abhijith/projects": projectsRoot,
  "/projects": projectsRoot,
};

export const validPaths = new Set(Object.keys(vfs));

export type CwdState = { path: string };

const HOME = "/home/abhijith";

export function normalizePath(path: string, cwd: string): string {
  const parts: string[] = [];
  const raw = path.startsWith("/") ? path : joinPath(cwd, path);
  for (const seg of raw.split("/").filter(Boolean)) {
    if (seg === "." ) continue;
    if (seg === "..") { parts.pop(); continue; }
    parts.push(seg);
  }
  return "/" + parts.join("/");
}

function joinPath(base: string, rel: string): string {
  return (base === "/" ? "" : base) + "/" + rel;
}

export function resolveDir(cwd: string): VFSNode | undefined {
  return vfs[cwd === "/" ? "/" : cwd] ?? vfs[cwd];
}

export function cd(normalized: string): { ok: boolean; path: string } {
  if (normalized === HOME || normalized === "/home/abhijith") {
    return { ok: true, path: HOME };
  }
  if (normalized === "" || normalized === "/root" ) return { ok: false, path: HOME };
  const node = vfs[normalized];
  if (node && node.type === "dir") {
    return { ok: true, path: normalized };
  }
  return { ok: false, path: HOME };
}

export function listDir(cwd: string): string[] {
  const node = resolveDir(cwd);
  if (!node || !node.children) return [];
  return node.children.map((c) => c.name);
}

export function initialCwd(): string {
  return HOME;
}
