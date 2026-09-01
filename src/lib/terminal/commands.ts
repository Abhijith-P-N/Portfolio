import type { CommandDef, ThemeName } from "./types-command";
import type { TermLine, OutputBlock } from "./types";
import { projects, getProjectById } from "@/data/projects";
import { skills } from "@/data/skills";
import { profile } from "@/data/profile";
import { certifications } from "@/data/certifications";
import { listDir, initialCwd, normalizePath, cd as vfsCd } from "../vfs";
import { lines, emptyLine, parseLine } from "./format";

export function bannerBlock(): OutputBlock {

  return {
    kind: "lines",
    lines: lines([
      "",
      "{{accent}} █████╗ ██████╗ ██╗  ██╗██╗     ██╗██╗████████╗██╗  ██╗{{/accent}}",
      "{{accent}}██╔══██╗██╔══██╗██║  ██║██║     ██║██║╚══██╔══╝██║  ██║{{/accent}}",
      "{{accent}}███████║██████╔╝███████║██║     ██║██║   ██║   ███████║{{/accent}}",
      "{{accent}}██╔══██║██╔══██╗██╔══██║██║██   ██║██║   ██║   ██╔══██║{{/accent}}",
      "{{accent}}██║  ██║██████╔╝██║  ██║██║╚█████╔╝██║   ██║   ██║  ██║{{/accent}}",
      "{{accent}}╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝ ╚════╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝{{/accent}}",

      "",
      "                                                        ",

      "{{accent}}Junior Security Analyst{{/accent}}  ·  {{green}}security-minded full-stack developer{{/green}}",

      "{{dim}}Type 'help' to see available commands.{{/dim}}",

      "",
    ]),
  };
}

const helpCommand: CommandDef = {
  name: "help",
  aliases: ["?"],
  description: "Show available commands",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: lines([
          "",
          "{{accent}}AVAILABLE COMMANDS{{/accent}}",
          "",
          "{{green}}about{{/green}}       About Abhijith",
          "{{green}}whoami{{/green}}      Identity and professional profile",
          "{{green}}skills{{/green}}      Technical skills",
          "{{green}}projects{{/green}}    List projects",
          "{{green}}project{{/green}}     Open a project",
          "{{green}}experience{{/green}}  Professional information",
          "{{green}}certs{{/green}}       Certifications",
          "{{green}}contact{{/green}}     Contact information",
          "{{green}}resume{{/green}}      Open resume",
          "{{green}}github{{/green}}      Open GitHub",
          "{{green}}linkedin{{/green}}    Open LinkedIn",
          "{{green}}email{{/green}}       Contact via email",
          "",
          "{{cyan}}ls{{/cyan}}          List available sections",
          "{{cyan}}pwd{{/cyan}}         Show current virtual directory",
          "{{cyan}}cd{{/cyan}}          Navigate virtual directories",
          "{{cyan}}history{{/cyan}}     Command history",
          "{{cyan}}neofetch{{/cyan}}    System/profile information",
          "{{cyan}}scan{{/cyan}}        Portfolio security visualization",
          "",
          "{{yellow}}clear{{/yellow}}       Clear terminal",
          "{{yellow}}recruiter{{/yellow}}   Switch to recruiter mode",
          "{{yellow}}theme{{/yellow}}       Change terminal theme",
          "",
          "{{dim}}Tip: use Tab for autocomplete and ↑/↓ for history.{{/dim}}",
          "",
        ]),
      },
    ],
  }),
};

const whoamiCommand: CommandDef = {
  name: "whoami",
  aliases: ["identity"],
  description: "Identity and professional profile",
  run: () => {
    const l: TermLine[] = [];
    l.push(emptyLine());
    l.push(parseLine(`{{accent}}${profile.name}{{/accent}}`));
    l.push(parseLine(`{{green}}${profile.role.toUpperCase()}{{/green}}`));
    l.push(parseLine(`{{cyan}}${profile.headline}{{/cyan}}`));
    l.push(emptyLine());
    return { blocks: [{ kind: "lines", lines: l }] };
  },
};

const aboutCommand: CommandDef = {
  name: "about",
  description: "About Abhijith",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: [
          emptyLine(),
          parseLine(`{{accent}}ABOUT{{/accent}} · {{green}}${profile.name}{{/green}} (${profile.role})`),
          emptyLine(),
          parseLine(profile.bio),
          emptyLine(),
          ...lines(["{{cyan}}FOCUS AREAS{{/cyan}}", ...profile.focus.map((f) => `  › ${f}`)]),
          emptyLine(),
        ],
      },
    ],
  }),
};

const skillsCommand: CommandDef = {
  name: "skills",
  aliases: ["tech", "stack"],
  description: "Technical skills",
  usage: "skills [category]",
  argCount: "any",
  run: (args) => {
    const cat = args[0]?.toLowerCase();
    if (cat) {
      const found = skills.find((s) => s.id === cat);
      if (!found) {
        return {
          blocks: [
            {
              kind: "lines",
              lines: lines([
                "",
                `{{red}}Unknown category: ${cat}{{/red}}`,
                "Available: security, languages, frontend, backend, infra, tooling",
                "",
              ]),
            },
          ],
        };
      }
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines([
              "",
              `{{accent}}${found.label}{{/accent}}`,
              ...found.skills.map((s) => `  › ${s}`),
              "",
            ]),
          },
        ],
      };
    }
    const out: TermLine[] = [];
    out.push(emptyLine());
    for (const s of skills) {
      out.push(parseLine(`{{accent}}${s.label}{{/accent}}`));
      for (const skill of s.skills) {
        out.push(parseLine(`  › ${skill}`));
      }
      out.push(emptyLine());
    }
    out.push(parseLine("{{dim}}Try: skills security | skills frontend | skills backend | skills languages{{/dim}}"));
    out.push(emptyLine());
    return { blocks: [{ kind: "lines", lines: out }] };
  },
};

const projectsCommand: CommandDef = {
  name: "projects",
  aliases: ["repo", "repos"],
  description: "List projects",
  run: () => {
    const out: TermLine[] = [];
    out.push(emptyLine());
    out.push(parseLine("{{accent}}PROJECTS{{/accent}}"));
    out.push(emptyLine());
    projects.forEach((p, i) => {
      const num = String(i + 1).padStart(2, "0");
      out.push(parseLine(`[${num}] {{green}}${p.name}{{/green}}`));
      out.push(parseLine(`     {{dim}}${p.tagline}{{/dim}}`));
      out.push(parseLine(`     {{cyan}}project ${p.id}{{/cyan}}`));
      out.push(emptyLine());
    });
    out.push(parseLine("{{dim}}Open one with: project <id>{{/dim}}"));
    out.push(emptyLine());
    return { blocks: [{ kind: "lines", lines: out }] };
  },
};

const projectCommand: CommandDef = {
  name: "project",
  aliases: ["open"],
  description: "Open a project",
  usage: "project <id>",
  argCount: "any",
  run: (args) => {
    const id = (args[0] || "").toLowerCase();
    const p = getProjectById(id);
    if (!p) {
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines([
              "",
              `{{red}}Project not found: ${id}{{/red}}`,
              `Try one of: ${projects.map((x) => x.id).join(", ")}`,
              "",
            ]),
          },
        ],
      };
    }
    return {
      blocks: [{ kind: "view", view: "project", data: p.id }],
    };
  },
};

const experienceCommand: CommandDef = {
  name: "experience",
  aliases: ["exp", "profile"],
  description: "Professional information",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: [
          emptyLine(),
          parseLine("{{accent}}PROFESSIONAL PROFILE{{/accent}}"),
          emptyLine(),
          parseLine(profile.bio),
          emptyLine(),
          ...lines([
            `{{cyan}}Role{{/cyan}}        ${profile.role}`,
            `{{cyan}}Focus{{/cyan}}       Cybersecurity`,
            `{{cyan}}Position{{/cyan}}    ${profile.headline}`,
            `{{cyan}}Projects{{/cyan}}    ${projects.length}`,
          ]),
          emptyLine(),
        ],
      },
    ],
  }),
};

const certsCommand: CommandDef = {
  name: "certs",
  aliases: ["certifications", "badges"],
  description: "Certifications",
  run: () => {
    const out: TermLine[] = [];
    out.push(emptyLine());
    out.push(parseLine("{{accent}}CERTIFICATIONS{{/accent}}"));
    out.push(emptyLine());
    if (certifications.length === 0) {
      out.push(parseLine("{{dim}}None listed.{{/dim}}"));
    } else {
      for (const c of certifications) {
        out.push(parseLine(`› {{green}}${c.title}{{/green}}`));
        out.push(parseLine(`   {{dim}}${c.category} — ${c.issuer}{{/dim}}`));
      }
    }
    out.push(emptyLine());
    return { blocks: [{ kind: "lines", lines: out }] };
  },
};

const contactCommand: CommandDef = {
  name: "contact",
  aliases: ["connect"],
  description: "Contact information",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: [
          emptyLine(),
          parseLine("{{accent}}CONTACT{{/accent}}"),
          emptyLine(),
          parseLine(`Email    {{cyan}}${profile.email}{{/cyan}}`),
          parseLine(`GitHub   {{cyan}}${profile.github}{{/cyan}}`),
          parseLine(`LinkedIn {{cyan}}${profile.linkedin}{{/cyan}}`),
          emptyLine(),
          ...lines(["{{dim}}Tip: try 'email', 'github', or 'linkedin' to open directly.{{/dim}}"]),
          emptyLine(),
        ],
      },
    ],
  }),
};

const resumeCommand: CommandDef = {
  name: "resume",
  aliases: ["cv"],
  description: "Open resume",
  argCount: "any",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: lines([
          "",
          "{{green}}RESUME{{/green}}",
          "",
          profile.name,
          profile.role,
          "",
          "Profile",
          profile.bio,
          "",
          "Projects",
          ...projects.map((p) => `  › ${p.name}`),
          "",
          "Certifications",
          ...certifications.map((c) => `  › ${c.title}`),
          "",
          "Contact",
          `  ${profile.email}`,
          `  ${profile.github}`,
          `  ${profile.linkedin}`,
          "",
          "{{dim}}Or switch to recruiter mode for a formatted CV view.{{/dim}}",
          "",
        ]),
      },
    ],
  }),
};

const githubCommand: CommandDef = {
  name: "github",
  description: "Open GitHub",
  run: (_, ctx) => {
    ctx.openExternal(profile.github);
    return { blocks: [] };
  },
};

const linkedinCommand: CommandDef = {
  name: "linkedin",
  description: "Open LinkedIn",
  run: (_, ctx) => {
    ctx.openExternal(profile.linkedin);
    return { blocks: [] };
  },
};

const emailCommand: CommandDef = {
  name: "email",
  aliases: ["mail"],
  description: "Contact via email",
  run: (_, ctx) => {
    ctx.openExternal(`mailto:${profile.email}`);
    return { blocks: [] };
  },
};

const lsCommand: CommandDef = {
  name: "ls",
  aliases: ["dir"],
  description: "List available sections",
  argCount: "any",
  run: (args, ctx) => {
    let path = ctx.cwd;
    if (args[0]) {
      const target = args[0] === "~" ? initialCwd() : normalizePath(args[0], ctx.cwd);
      path = target;
    }
    const entries = listDir(path);
    if (entries.length === 0) {
      return {
        blocks: [{ kind: "lines", lines: lines(["{{dim}}empty{{/dim}}", ""]) }],
      };
    }
    return {
      blocks: [
        {
          kind: "lines",
          lines: lines([entries.join("   "), ""]),
        },
      ],
    };
  },
};

const pwdCommand: CommandDef = {
  name: "pwd",
  description: "Show current virtual directory",
  run: (_, ctx) => ({
    blocks: [{ kind: "lines", lines: lines([ctx.cwd, ""]) }],
  }),
};

const cdCommand: CommandDef = {
  name: "cd",
  description: "Navigate virtual directories",
  usage: "cd <dir>",
  argCount: "any",
  run: (args, ctx) => {
    const target = args[0] || "~";
    let full: string;
    if (target === "~") full = initialCwd();
    else if (target === "/") full = "/";
    else full = target.startsWith("/") ? target : normalizePath(target, ctx.cwd);
    const res = vfsCd(full);
    if (res.ok) {
      ctx.setCwd(res.path);
      return { blocks: [], silent: true };
    }
    return {
      blocks: [
        {
          kind: "lines",
          lines: lines([
            "",
            `{{red}}cd: no such virtual directory: ${target}{{/red}}`,
            "{{dim}}Try: about, skills, projects, certifications, contact{{/dim}}",
            "",
          ]),
        },
      ],
    };
  },
};

const clearCommand: CommandDef = {
  name: "clear",
  aliases: ["cls"],
  description: "Clear terminal",
  run: () => ({ blocks: [], silent: true }),
};

const historyCommand: CommandDef = {
  name: "history",
  description: "Command history",
  argCount: "any",
  run: (_args, ctx) => ({
    blocks: [
      {
        kind: "lines",
        lines: [
          emptyLine(),
          parseLine("{{accent}}COMMAND HISTORY{{/accent}}"),
          emptyLine(),
          ...ctx.history.map((c, i) => parseLine(`  ${i + 1}  ${c}`)),
          emptyLine(),
        ],
      },
    ],
  }),
};

const neofetchCommand: CommandDef = {
  name: "neofetch",
  description: "System/profile information",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: [
          emptyLine(),
          parseLine(`{{green}}${profile.name}{{/green}}`),
          emptyLine(),
          ...lines([
            `Role        ${profile.role}`,
            "Focus       Cybersecurity",
            "Stack       Full-Stack Development",
            `Projects    ${projects.length}`,
            "Status      ONLINE",
          ]),
          emptyLine(),
        ],
      },
    ],
  }),
};

const bannerCommand: CommandDef = {
  name: "banner",
  description: "Show the banner",
  run: () => ({ blocks: [bannerBlock()] }),
};

const scanCommand: CommandDef = {
  name: "scan",
  aliases: ["audit"],
  description: "Portfolio security visualization",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: lines([
          "",
          "{{accent}}PORTFOLIO SELF-CHECK{{/accent}}",
          "",
          "HTTPS................ {{green}}PASS{{/green}}",
          "Security Headers..... {{green}}PASS{{/green}}",
          "CSP.................. {{green}}PASS{{/green}}",
          "Input Handling....... {{green}}PASS{{/green}}",
          "Dependencies......... {{green}}PASS{{/green}}",
          "",
          "{{cyan}}PORTFOLIO STATUS{{/cyan}}",
          "{{green}}SECURE{{/green}}",
          "",
          "{{dim}}This is a portfolio visualization of this site's own design",
          "{{dim}}properties — not a live external security assessment.{{/dim}}",
          "",
        ]),
      },
    ],
  }),
};

const recruiterCommand: CommandDef = {
  name: "recruiter",
  aliases: ["resume-mode"],
  description: "Switch to recruiter mode",
  run: (_, ctx) => {
    ctx.switchMode();
    return { blocks: [], silent: true };
  },
};

const KNOWN_THEMES: ThemeName[] = ["cyber", "night", "day"];

const themeCommand: CommandDef = {
  name: "theme",
  description: "Change terminal theme",
  usage: "theme [name]",
  argCount: "any",
  run: (args, ctx) => {
    const arg = args[0]?.toLowerCase();
    if (!arg || arg === "list" || arg === "?") {
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines([
              "",
              "{{accent}}THEMES{{/accent}}",
              "",
              "{{green}}cyber{{/green}}   Classic green text on black (default)",
              "{{cyan}}night{{/cyan}}    Soft graphite on black",
              "{{purple}}day{{/purple}}      Inverted light terminal",
              "",
              "Usage: theme <name>",
              "",
            ]),
          },
        ],
      };
    }
    if (!KNOWN_THEMES.includes(arg as ThemeName)) {
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines([
              "",
              `{{red}}Unknown theme: ${arg}{{/red}}`,
              "Available: cyber, night, day",
              "",
            ]),
          },
        ],
      };
    }
    if (ctx.themeName === arg) {
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines(["", `{{dim}}Theme is already ${arg}.{{/dim}}`, ""]),
          },
        ],
      };
    }
    ctx.setTheme(arg as ThemeName);
    return {
      blocks: [
        {
          kind: "lines",
          lines: lines(["", `{{accent}}● Theme set to {{/accent}}{{green}}${arg}{{/green}}`, ""]),
        },
      ],
    };
  },
};

const sudoCommand: CommandDef = {
  name: "sudo",
  description: "Execute commands as the superuser (Easter egg)",
  argCount: "any",
  run: (_args, ctx) => {
    const cmd = (ctx as unknown as { raw: string }).raw || "";
    if (cmd.includes("rm -rf") || cmd.includes("-rf")) {
      return {
        blocks: [
          {
            kind: "lines",
            lines: lines([
              "",
              "{{red}}Nice try. Permission denied — this is a virtual, read-only system.{{/red}}",
              "{{dim}}Nothing is modified, and nothing will be deleted. Safety first.{{/dim}}",
              "",
            ]),
          },
        ],
      };
    }
    return {
      blocks: [
        {
          kind: "lines",
          lines: lines([
            "",
            "{{red}}abhijith is not in the sudoers file. This incident will be reported.{{/red}}",
            "",
          ]),
        },
      ],
    };
  },
};

const matrixCommand: CommandDef = {
  name: "matrix",
  description: "Easter egg: subtle matrix effect",
  argCount: "any",
  run: (args, ctx) => {
    const off = args[0]?.toLowerCase() === "off";
    ctx.setMatrix(!off);
    return {
      blocks: [
        {
          kind: "lines",
          lines: lines([
            "",
            off
              ? "{{green}}Matrix effect disabled.{{/green}}"
              : "{{green}}Wake up, Neo...{{/green}}",
            "{{dim}}A subtle visual effect toggled. Use 'matrix off' to disable.{{/dim}}",
            "",
          ]),
        },
      ],
    };
  },
};

const hackCommand: CommandDef = {
  name: "hack",
  description: "Easter egg: playful ethical-security message",
  run: () => ({
    blocks: [
      {
        kind: "lines",
        lines: lines([
          "",
          "{{green}}Access denied — for good reasons.{{/green}}",
          "{{dim}}This portfolio is fortress-grade: no shell execution, no arbitrary",
          "{{dim}}code paths, and no secrets on the client.{{/dim}}",
          "{{dim}}Real hacking is done ethically, in authorized environments, with a",
          "{{dim}}legal boundary — not here.{{/dim}}",
          "",
        ]),
      },
    ],
  }),
};

export const commands: CommandDef[] = [
  helpCommand,
  whoamiCommand,
  aboutCommand,
  skillsCommand,
  projectsCommand,
  projectCommand,
  experienceCommand,
  certsCommand,
  contactCommand,
  resumeCommand,
  githubCommand,
  linkedinCommand,
  emailCommand,
  lsCommand,
  pwdCommand,
  cdCommand,
  clearCommand,
  historyCommand,
  neofetchCommand,
  bannerCommand,
  scanCommand,
  recruiterCommand,
  themeCommand,
  sudoCommand,
  matrixCommand,
  hackCommand,
];

export const commandMap = new Map<string, CommandDef>();
export const commandNameSet = new Set<string>();

for (const c of commands) {
  commandMap.set(c.name, c);
  commandNameSet.add(c.name);
  for (const a of c.aliases || []) {
    commandMap.set(a, c);
    commandNameSet.add(a);
  }
}

export function getCommand(name: string): CommandDef | undefined {
  return commandMap.get(name);
}

export function completeCommandPrefix(prefix: string): string[] {
  const p = prefix.toLowerCase();
  if (!p) return [];
  return Array.from(commandNameSet).filter((n) => n.startsWith(p)).sort();
}
