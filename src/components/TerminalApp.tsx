"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TerminalSquare, FileText, X } from "lucide-react";
import { useTerminal } from "@/hooks/useTerminal";
import { profile } from "@/data/profile";
import TerminalView from "@/components/terminal/TerminalView";
import RecruiterView from "@/components/recruiter/RecruiterView";
import ProjectDetailView from "@/components/project/ProjectDetailView";
import { getProjectById } from "@/data/projects";
import { MatrixOverlay } from "@/components/visual/MatrixOverlay";
import { useState } from "react";

function StatusIndicator() {
  return (
    <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      SYSTEM ONLINE
    </div>
  );
}

export default function TerminalApp() {
  const terminal = useTerminal();
  const [recruiterProject, setRecruiterProject] = useState<string | null>(null);

  const quickCommands: { label: string; cmd: string }[] = [
    { label: "whoami", cmd: "whoami" },
    { label: "projects", cmd: "projects" },
    { label: "certs", cmd: "certs" },
    { label: "scan", cmd: "scan" },
    { label: "contact", cmd: "contact" },
  ];

  return (
    <div className="cyber-grid relative min-h-screen w-full" data-bw>
      <div className="mx-auto flex max-w-5xl flex-col px-4 py-6 sm:px-6">
        {/* Header */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-mono text-sm font-bold tracking-[0.2em] text-foreground">
              {profile.name}
            </div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
              {profile.role}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <StatusIndicator />
          </div>
        </header>

        {/* Mode switcher */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex overflow-hidden rounded-md border border-border font-mono text-xs">
            <button
              onClick={() => { terminal.setMode("terminal"); setRecruiterProject(null); }}
              className={`flex items-center gap-2 px-4 py-2 transition-colors ${
                terminal.mode === "terminal"
                  ? "bg-accent/10 text-accent"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
              aria-pressed={terminal.mode === "terminal"}
            >
              <TerminalSquare className="h-3.5 w-3.5" />
              TERMINAL MODE
            </button>
            <button
              onClick={() => terminal.setMode("recruiter")}
              className={`flex items-center gap-2 border-l border-border px-4 py-2 transition-colors ${
                terminal.mode === "recruiter"
                  ? "bg-accent/10 text-accent"
                  : "bg-surface text-muted hover:text-foreground"
              }`}
              aria-pressed={terminal.mode === "recruiter"}
            >
              <FileText className="h-3.5 w-3.5" />
              RECRUITER MODE
            </button>
          </div>
          <span className="hidden font-mono text-[11px] text-muted sm:block">
            {terminal.mode === "terminal"
              ? "Interactive terminal · type 'help'"
              : "Conventional portfolio"}
          </span>
        </div>

        <main>
          {terminal.mode === "terminal" ? (
            <>
              <TerminalView
                entries={terminal.entries}
                cwd={terminal.cwd}
                themeName={terminal.themeName}
                name={profile.name}
                history={terminal.history}
                onSubmit={terminal.submit}
                onClear={terminal.clear}
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {quickCommands.map((q) => (
                  <button
                    key={q.cmd}
                    onClick={() => terminal.submit(q.cmd)}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground/85 transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {q.label}
                  </button>
                ))}
                <button
                  onClick={() => terminal.setMode("recruiter")}
                  className="rounded-md border border-accent/40 bg-accent/5 px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/15"
                >
                  Recruiter mode →
                </button>
              </div>
            </>
          ) : (
            <RecruiterView onOpenProject={setRecruiterProject} />
          )}
        </main>

        <footer className="mt-12 border-t border-border pt-5 text-center font-mono text-[11px] text-muted">
          Secure-by-design · Abhijith PN · abhijith@security:~$
        </footer>
      </div>

      {/* Recruiter project modal */}
      <AnimatePresence>
        {recruiterProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRecruiterProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Project details"
          >
            <motion.div
              className="my-8 w-full max-w-3xl rounded-xl border border-border bg-surface p-6"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-2 flex justify-end">
                <button
                  onClick={() => setRecruiterProject(null)}
                  className="rounded p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                  aria-label="Close project details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {getProjectById(recruiterProject) && (
                <ProjectDetailView
                  project={getProjectById(recruiterProject)!}
                  onBack={() => setRecruiterProject(null)}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <MatrixOverlay active={terminal.matrix && terminal.mode === "terminal"} />
    </div>
  );
}
