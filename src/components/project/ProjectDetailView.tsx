"use client";

import { motion } from "framer-motion";
import { ShieldCheck, GitBranch, ArrowLeft } from "lucide-react";
import type { Project } from "@/lib/types";
import SecurityScore from "@/components/ui/SecurityScore";
import { DataFlow, LayerStack } from "./ArchVis";

const fade = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section {...fade} transition={{ duration: 0.25 }} className="mt-5">
      <h3 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
        {title}
      </h3>
      <div className="text-sm leading-relaxed text-foreground/90">{children}</div>
    </motion.section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-border bg-surface-2 px-2 py-1 font-mono text-[11px] text-accent/90">
      {children}
    </span>
  );
}

export default function ProjectDetailView({
  project,
  onBack,
}: {
  project: Project;
  onBack?: () => void;
}) {
  return (
    <div className="px-1 py-2">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
          PROJECT / {project.id}
        </span>
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 rounded border border-border px-2 py-1 font-mono text-[11px] text-accent transition-colors hover:border-accent/50"
            aria-label="Back"
          >
            <ArrowLeft className="h-3 w-3" />
            back
          </button>
        )}
      </div>

      {/* Hero */}
      <div className="rounded-lg border border-accent/25 bg-surface p-4">
        <h2 className="font-mono text-lg font-bold text-accent">{project.name}</h2>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
          {project.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/90">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>

      {/* SecureGuard visual emphasis */}
      {project.id === "secureguard" && project.score !== undefined && (
        <motion.div {...fade} className="mt-5 flex flex-col items-center rounded-lg border border-border bg-surface p-5">
          <SecurityScore score={project.score} demo />
          <p className="mt-3 max-w-sm text-center font-mono text-[11px] leading-relaxed text-muted">
            Centralized 0–100 security score produced by the risk engine from 10 read-only scanners.
            Demo visualization only — no live scan is performed.
          </p>
        </motion.div>
      )}

      {/* Problem */}
      <Section title="Problem">{project.problem}</Section>

      {/* Solution */}
      <Section title="Solution">{project.solution}</Section>

      {/* Architecture */}
      {project.architecture && (
        <Section title="Architecture">
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              <GitBranch className="h-3.5 w-3.5" />
              {project.architecture.title}
            </div>
            {project.architecture.diagram && (
              <DataFlow
                nodes={project.architecture.diagram.map((d) => ({ id: d.from, label: d.from }))}
                edges={project.architecture.diagram}
              />
            )}
            {project.architecture.layers && (
              <LayerStack rows={project.architecture.layers} dir={project.id === "cookflow" ? "col" : "row"} />
            )}
          </div>
        </Section>
      )}

      {/* Implementation details */}
      {project.implementation && (
        <Section title="Key Implementation Details">
          <ul className="space-y-1.5">
            {project.implementation.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                <span className="text-sm text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Features */}
      <Section title="Major Features">
        <ul className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {project.features.map((f, i) => (
            <li key={i} className="flex gap-2 text-sm text-foreground/90">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" />
              {f}
            </li>
          ))}
        </ul>
      </Section>

      {/* Security architecture */}
      <Section title="Security Architecture">
        <div className="grid gap-3 sm:grid-cols-2">
          {project.security.map((s, i) => (
            <div key={i} className="flex items-start gap-2 rounded border border-border bg-surface p-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="text-sm text-foreground/90">{s}</span>
            </div>
          ))}
        </div>
      </Section>

      {project.links && project.links.length > 0 && (
        <Section title="Links">
          <div className="flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent underline underline-offset-2 hover:text-accent-cyan"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
