"use client";

import { motion } from "framer-motion";
import { Mail, ShieldCheck, ChevronRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import SecurityScore from "@/components/ui/SecurityScore";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-sm text-accent">{index}</span>
      <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function RecruiterView({
  onOpenProject,
}: {
  onOpenProject: (id: string) => void;
}) {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-5xl">
      {/* Hero */}
      <motion.section variants={item} className="border-b border-border pb-12">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <ShieldCheck className="h-4 w-4" />
          Junior Security Analyst
        </div>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Abhijith PN
        </h1>
        <p className="mt-2 text-lg text-accent-cyan">{profile.headline}</p>
        <p className="mt-5 max-w-3xl leading-relaxed text-foreground/80">{profile.bio}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded border border-border bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50">
            <Mail className="h-4 w-4 text-accent" /> Email
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-border bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50">
            <GithubIcon className="h-4 w-4 text-accent" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border border-border bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50">
            <LinkedinIcon className="h-4 w-4 text-accent" /> LinkedIn
          </a>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {profile.focus.map((f) => (
            <span key={f} className="rounded-full border border-accent/30 px-3 py-1 font-mono text-xs text-accent">
              {f}
            </span>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section variants={item} className="py-12">
        <SectionHeading index="01" title="Skills" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((cat) => (
            <div key={cat.id} className="rounded-lg border border-border bg-surface p-4">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {cat.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (
                  <span key={s} className="rounded border border-border bg-surface-2 px-2 py-1 text-xs text-foreground/85">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section variants={item} className="py-12">
        <SectionHeading index="02" title="Projects" />
        <div className="space-y-4">
          {projects.map((p, i) => (
            <div key={p.id} className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-5 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg font-bold text-foreground">{p.name}</h3>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent-cyan">{p.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded border border-border bg-surface-2 px-2 py-0.5 text-[11px] text-accent/90">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {p.score !== undefined && (
                <div className="flex shrink-0 items-center gap-5 sm:w-40">
                  <SecurityScore score={p.score} demo />
                </div>
              )}
              <button
                onClick={() => onOpenProject(p.id)}
                className="inline-flex shrink-0 items-center gap-1 self-start rounded border border-accent/40 px-3 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent/10"
                aria-label={`Open ${p.name} project details`}
              >
                Details <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Certifications */}
      <motion.section variants={item} className="py-12">
        <SectionHeading index="03" title="Certifications" />
        <div className="grid gap-3 sm:grid-cols-2">
          {certifications.map((c) => (
            <div key={c.title} className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <div className="text-sm font-semibold text-foreground">{c.title}</div>
                <div className="mt-1 font-mono text-xs text-muted">
                  {c.category} — {c.issuer}
                </div>
              </div>
            </div>
          ))}
          <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
            <div className="font-mono text-xs text-muted">
              Portfolio builds a secure-by-design web app:
              <br />
              AES/GCM concepts, RBAC, JWT, audit logging, suppression of injection.
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact */}
      <motion.section variants={item} className="border-t border-border py-12">
        <SectionHeading index="04" title="Contact" />
        <div className="grid gap-4 sm:grid-cols-3">
          <a href={`mailto:${profile.email}`} className="group rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/50">
            <div className="flex items-center gap-2 text-accent"><Mail className="h-4 w-4" /> Email</div>
            <div className="mt-1 break-all text-sm text-foreground/85">{profile.email}</div>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/50">
            <div className="flex items-center gap-2 text-accent"><GithubIcon className="h-4 w-4" /> GitHub</div>
            <div className="mt-1 break-all text-sm text-foreground/85">{profile.githubHandle}</div>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/50">
            <div className="flex items-center gap-2 text-accent"><LinkedinIcon className="h-4 w-4" /> LinkedIn</div>
            <div className="mt-1 break-all text-sm text-foreground/85">{profile.linkedinHandle}</div>
          </a>
        </div>
      </motion.section>
    </motion.div>
  );
}
