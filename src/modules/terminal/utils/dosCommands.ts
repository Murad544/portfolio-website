import type { AppId } from "@/modules/window-manager";
import type { IPortfolioData } from "@/shared/types";
import type { ITerminalLine } from "../stores/terminalUi.store";

export interface IDosContext {
  cwd: string;
  portfolio: IPortfolioData;
  setCwd: (cwd: string) => void;
  openWindow: (id: AppId) => void;
  closeSelf: () => void;
  clearLines: () => void;
  controlSynth: (action: "play" | "pause" | "next") => string;
}

export const DOS_COMMANDS_LIST = [
  "help",
  "whoami",
  "neofetch",
  "winver",
  "dir",
  "ls",
  "cd",
  "cat",
  "type",
  "projects",
  "skills",
  "exp",
  "edu",
  "contact",
  "open",
  "ping",
  "synth",
  "date",
  "echo",
  "cls",
  "clear",
  "exit",
];

type LineDraft = Omit<ITerminalLine, "id">;

function out(text: string, type: LineDraft["type"] = "output"): LineDraft {
  return { type, text };
}

export function executeDosCommand(
  rawInput: string,
  ctx: IDosContext,
): LineDraft[] {
  const trimmed = rawInput.trim();
  if (!trimmed) return [];

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ");
  const argLower = arg.toLowerCase();
  const { portfolio } = ctx;

  switch (cmd) {
    case "cls":
    case "clear":
      ctx.clearLines();
      return [];

    case "exit":
      ctx.closeSelf();
      return [];

    case "help":
    case "?":
      return [
        out("MURAD-OS 98 COMMAND REFERENCE", "accent"),
        out("  whoami          Display engineer identity & bio"),
        out("  neofetch        System hardware & stack telemetry"),
        out("  dir / ls        List files in current directory"),
        out("  cd <dir>        Change directory (PROJECTS or ..)"),
        out("  cat / type <f>  Read RESUME.TXT, SKILLS.SYS, README.MD"),
        out("  projects        List shipped web, creative & mobile apps"),
        out("  skills          Print categorized technology stack"),
        out("  exp / edu       Print work timeline or education"),
        out("  open <app>      Launch: about, projects, synth, contact, display, brick"),
        out("  ping <host>     Test route to murad-dev.com / brick.murad-dev.com"),
        out("  synth <cmd>     Control Lo-Fi deck: play | pause | next"),
        out("  cls / exit      Clear terminal or close COMMAND.COM"),
      ];

    case "whoami":
      return [
        out(`${portfolio.profile.name} (@${portfolio.profile.handle})`, "accent"),
        out(`Role:     ${portfolio.profile.title}`),
        out(`Location: ${portfolio.profile.location}`),
        out(`Status:   ${portfolio.profile.availability}`),
        out(`Domain:   https://${portfolio.profile.domain}`),
        out(""),
        out(portfolio.profile.summary),
      ];

    case "neofetch":
    case "winver":
      return [
        out("   ▄███████▄   MURAD@MURAD-DEV.COM", "accent"),
        out("   ███▀ ▀███   ---------------------------------"),
        out(`   ███   ███   OS:       ${portfolio.osConfig.osName} ${portfolio.osConfig.version}`),
        out(`   ▀███████▀   Host:     Cloudflare + Railway Edge`),
        out(`   ▄▄█████▄▄   Kernel:   React 19 + TypeScript + Vite`),
        out(`   █████████   Shell:    COMMAND.COM (Web Audio Ready)`),
        out(`   ▀███████▀   Projects: ${portfolio.projects.length} active nodes`),
        out(`               Featured: brick.murad-dev.com | scentology.az | abb-bank.az`),
      ];

    case "dir":
    case "ls": {
      if (ctx.cwd.endsWith("PROJECTS")) {
        return [
          out(` Volume in drive C is MURAD_OS`),
          out(` Directory of ${ctx.cwd}`, "accent"),
          out(""),
          ...portfolio.projects.map(
            (p) =>
              out(
                `  ${p.slug.toUpperCase().padEnd(18, " ")} <LNK>   ${p.url}`,
              ),
          ),
          out(`        ${portfolio.projects.length} file(s)`),
        ];
      }
      return [
        out(` Volume in drive C is MURAD_OS`),
        out(` Directory of ${ctx.cwd}`, "accent"),
        out(""),
        out("  PROJECTS           <DIR>        12-04-2026  03:49p"),
        out("  RESUME.TXT         4,820 bytes  12-04-2026  03:49p"),
        out("  SKILLS.SYS         1,240 bytes  12-04-2026  03:49p"),
        out("  README.MD          2,048 bytes  12-04-2026  03:49p"),
        out("  BRICK.LNK            512 bytes  12-04-2026  03:49p"),
        out("        4 file(s)      8,620 bytes"),
      ];
    }

    case "cd": {
      if (!argLower || argLower === "." || argLower === "~") {
        return [out(ctx.cwd)];
      }
      if (argLower === ".." || argLower === "\\" || argLower === "/") {
        ctx.setCwd("C:\\MURAD");
        return [out("Changed directory to C:\\MURAD")];
      }
      if (argLower === "projects") {
        ctx.setCwd("C:\\MURAD\\PROJECTS");
        return [out("Changed directory to C:\\MURAD\\PROJECTS")];
      }
      return [out(`The system cannot find the path specified: ${arg}`, "error")];
    }

    case "cat":
    case "type": {
      if (!argLower) {
        return [out("Usage: cat <filename> (e.g. cat RESUME.TXT)", "error")];
      }
      if (argLower === "resume.txt") {
        return [
          out(`=== ${portfolio.profile.name} — RÉSUMÉ ===`, "accent"),
          out(portfolio.profile.summary),
          out(""),
          ...portfolio.experiences.flatMap((exp) => [
            out(`* ${exp.role} @ ${exp.company} (${exp.period})`, "accent"),
            ...exp.bullets.map((b) => out(`  - ${b}`)),
          ]),
        ];
      }
      if (argLower === "skills.sys") {
        return [
          out("=== SKILLS.SYS ===", "accent"),
          ...portfolio.skillGroups.map((g) =>
            out(`[${g.label}]: ${g.items.join(", ")}`),
          ),
          out(
            `[Languages]: ${portfolio.languages.map((l) => `${l.name} (${l.level})`).join(", ")}`,
          ),
        ];
      }
      if (argLower === "readme.md") {
        return [
          out("# MURAD-OS 98", "accent"),
          out(portfolio.osConfig.dosMotd),
          out(`Primary Domain: https://${portfolio.profile.domain}`),
          out("Subdomain Node: https://brick.murad-dev.com"),
        ];
      }
      if (argLower === "brick.lnk") {
        const brick = portfolio.projects.find((p) =>
          p.slug.includes("brick"),
        );
        return [
          out("[InternetShortcut]", "accent"),
          out(`PrimaryURL=${brick?.url || "https://brick.murad-dev.com"}`),
          out(
            `FallbackURL=${brick?.fallbackUrl || "https://brick-earth.murad-bayramov259-f93.workers.dev/"}`,
          ),
          out("Tip: Run 'open brick' to visit brick-world."),
        ];
      }
      return [out(`File not found - ${arg}`, "error")];
    }

    case "projects":
      return [
        out(`SHIPPED PROJECTS (${portfolio.projects.length})`, "accent"),
        ...portfolio.projects.map(
          (p, i) =>
            out(
              `${String(i + 1).padStart(2, "0")}. ${p.name.padEnd(24, " ")} [${p.status}] ${p.url}`,
            ),
        ),
        out("Tip: type 'open projects' to inspect in Explorer.", "accent"),
      ];

    case "skills":
      return [
        out("TECHNOLOGY STACK", "accent"),
        ...portfolio.skillGroups.map((g) =>
          out(`• ${g.label}: ${g.items.join(" · ")}`),
        ),
      ];

    case "exp":
      return [
        out("EXPERIENCE TIMELINE", "accent"),
        ...portfolio.experiences.map(
          (e) => out(`• ${e.period} | ${e.role} @ ${e.company} (${e.location})`),
        ),
      ];

    case "edu":
      return [
        out("EDUCATION", "accent"),
        ...portfolio.education.map(
          (e) => out(`• ${e.period} | ${e.degree} — ${e.institution} (GPA: ${e.gpa})`),
        ),
      ];

    case "contact":
      return [
        out("CONTACT ENDPOINTS", "accent"),
        out(`Email:    ${portfolio.profile.email}`),
        out(`Phone:    ${portfolio.profile.phone}`),
        out(`GitHub:   ${portfolio.profile.github}`),
        out(`LinkedIn: ${portfolio.profile.linkedin}`),
        out("Tip: type 'open contact' to send a message directly."),
      ];

    case "open": {
      if (argLower === "brick" || argLower === "brick-world") {
        const brick = portfolio.projects.find((p) => p.slug.includes("brick"));
        const target = brick?.fallbackUrl || brick?.url || "https://brick.murad-dev.com";
        window.open(target, "_blank", "noopener,noreferrer");
        return [out(`Launching brick-world (${target}) in new tab...`, "accent")];
      }
      const validApps: Record<string, AppId> = {
        about: "about",
        resume: "about",
        murad: "about",
        projects: "projects",
        explorer: "projects",
        synth: "synth",
        music: "synth",
        lofi: "synth",
        contact: "contact",
        mail: "contact",
        display: "display",
      };
      const targetApp = validApps[argLower];
      if (!targetApp) {
        return [
          out(
            "Unknown app. Try: open about | projects | synth | contact | display | brick",
            "error",
          ),
        ];
      }
      ctx.openWindow(targetApp);
      return [out(`Executing ${targetApp.toUpperCase()}.EXE...`, "accent")];
    }

    case "ping": {
      const host = arg || portfolio.profile.domain;
      return [
        out(`Pinging ${host} with 32 bytes of data:`, "accent"),
        out(`Reply from ${host}: bytes=32 time=11ms TTL=64 (Cloudflare Edge)`),
        out(`Reply from ${host}: bytes=32 time=9ms TTL=64`),
        out(`Reply from ${host}: bytes=32 time=10ms TTL=64`),
        out(`Packets: Sent = 3, Received = 3, Lost = 0 (0% loss)`),
      ];
    }

    case "synth": {
      if (argLower === "play" || argLower === "pause" || argLower === "next") {
        const msg = ctx.controlSynth(argLower);
        return [out(msg, "accent")];
      }
      return [out("Usage: synth <play|pause|next>", "error")];
    }

    case "date":
      return [out(`Current date/time: ${new Date().toLocaleString()}`)];

    case "ver":
      return [
        out(`${portfolio.osConfig.osName} [Version ${portfolio.osConfig.version}]`),
      ];

    case "echo":
      return [out(arg)];

    default:
      return [
        out(
          `'${cmd}' is not recognized as an internal or external command. Type 'help'.`,
          "error",
        ),
      ];
  }
}
