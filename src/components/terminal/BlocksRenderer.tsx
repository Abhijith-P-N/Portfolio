"use client";

import type { ReactNode } from "react";
import type { OutputBlock, TermColor } from "@/lib/terminal/types";
import { getProjectById } from "@/data/projects";
import ProjectDetailView from "@/components/project/ProjectDetailView";
import { motion } from "framer-motion";

const COLOR_CLASS: Record<TermColor, string> = {
  default: "text-foreground",
  dim: "text-muted",
  accent: "text-accent",
  cyan: "text-accent-cyan",
  red: "text-danger",
  yellow: "text-warning",
  green: "text-accent",
  purple: "text-muted",
};

function SpanRenderer({ block }: { block: OutputBlock }) {
  if (block.kind === "lines") {
    return (
      <div className="whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed">
        {block.lines.map((line, li) => (
          <div key={li} className="min-h-[1.25rem]">
            {line.length === 0 ? "\u00A0" : line.map((span, si) => (
              <span
                key={si}
                className={`${COLOR_CLASS[span.color || "default"]} ${span.bold ? "font-bold" : ""} ${span.dim ? "opacity-70" : ""}`}
              >
                {span.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  }
  if (block.kind === "html" && block.node) {
    return <>{block.node}</>;
  }
  return null;
}

function ViewRenderer({ view, data }: { view: string; data?: unknown; onBack?: () => void }) {
  if (view === "project") {
    const project = getProjectById(data as string);
    if (!project) return null;
    return <ProjectDetailView project={project} />;
  }
  return null;
}

export default function BlocksRenderer({ blocks }: { blocks: OutputBlock[] }) {
  const nodes: ReactNode[] = [];
  for (const block of blocks) {
    if (block.kind === "view") {
      nodes.push(
        <motion.div
          key={nodes.length}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <ViewRenderer view={block.view} data={block.data} />
        </motion.div>
      );
    } else {
      nodes.push(<span key={nodes.length}>{<SpanRenderer block={block} />}</span>);
    }
  }
  return <>{nodes}</>;
}
