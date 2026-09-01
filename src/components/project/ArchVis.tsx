"use client";

interface FlowNode {
  id: string;
  label: string;
  sub?: string;
}

interface DataFlowProps {
  nodes: FlowNode[];
  edges: { from: string; to: string; label?: string }[];
}

export function DataFlow({ nodes, edges }: DataFlowProps) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((n, i) => (
          <div key={n.id} className="flex items-center gap-2">
            <div className="rounded border border-accent/30 bg-surface-2 px-3 py-2 text-center">
              <div className="font-mono text-xs font-semibold text-accent">{n.label}</div>
              {n.sub && <div className="font-mono text-[10px] text-muted">{n.sub}</div>}
            </div>
            {i < nodes.length - 1 && <span className="font-mono text-accent">→</span>}
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1">
        {edges.map((e, i) => (
          <div key={i} className="flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className="text-accent">{e.from}</span>
            <span>→</span>
            <span>{e.to}</span>
            {e.label && <span className="text-accent/60">[{e.label}]</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

interface LayerProps {
  rows: { label: string; caption?: string }[];
  dir?: "col" | "row";
}

export function LayerStack({ rows, dir = "col" }: LayerProps) {
  if (dir === "row") {
    return (
      <div className="flex flex-wrap items-stretch gap-2">
        {rows.map((r) => (
          <div key={r.label} className="flex-1 min-w-[90px] rounded border border-accent/30 bg-surface-2 px-3 py-3 text-center">
            <div className="font-mono text-xs font-semibold text-accent">{r.label}</div>
            {r.caption && <div className="mt-1 font-mono text-[10px] text-muted">{r.caption}</div>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent/70" />
            <div className="rounded border border-accent/30 bg-surface-2 px-3 py-2">
              <span className="font-mono text-xs font-semibold text-accent">{r.label}</span>
              {r.caption && <span className="ml-2 font-mono text-[10px] text-muted">— {r.caption}</span>}
            </div>
          </div>
          {i < rows.length - 1 && <div className="ml-1 h-3 w-px bg-accent/30" />}
        </div>
      ))}
    </div>
  );
}

interface CardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

export function Card({ icon, title, children }: CardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
