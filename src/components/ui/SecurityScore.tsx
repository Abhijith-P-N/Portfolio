"use client";

interface SecurityScoreProps {
  score: number;
  demo?: boolean;
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-accent";
  if (score >= 50) return "text-warning";
  return "text-danger";
}

function scoreRing(score: number): string {
  let color = "var(--accent)";
  if (score < 80) color = "var(--warning)";
  if (score < 50) color = "var(--danger)";
  return color;
}

export default function SecurityScore({ score, demo = false }: SecurityScoreProps) {
  const c = 2 * Math.PI * 42;
  const offset = c - (score / 100) * c;
  return (
    <div
      className="flex flex-col items-center gap-3"
      role="img"
      aria-label={`Security score: ${score} out of 100${demo ? " (demo visualization)" : ""}`}
    >
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={scoreRing(score)}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.6s ease, stroke 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-mono text-3xl font-bold ${scoreColor(score)}`}>{score}</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">/100</span>
        </div>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
        Security Score
      </span>
      {demo && (
        <span
          className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
          title="This score is a portfolio visualization, not a live scan"
        >
          demo
        </span>
      )}
    </div>
  );
}
