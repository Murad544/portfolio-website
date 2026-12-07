"use client";

import { ExternalLink, Power } from "lucide-react";
import { usePortfolioData } from "@/modules/portfolio";
import { useWindowManagerStore, type AppId } from "@/modules/window-manager";
import { RetroIcon } from "@/shared/components";
import { useDesktopUiStore } from "../stores/desktopUi.store";
import { startMenuStyles } from "./StartMenu.styles";

const PROGRAM_ITEMS: Array<{ id: AppId; label: string; icon: string }> = [
  { id: "about", label: "MURAD.EXE (Resume)", icon: "computer" },
  { id: "projects", label: "C:\\Projects Explorer", icon: "projects" },
  { id: "terminal", label: "MS-DOS Prompt", icon: "terminal" },
  { id: "synth", label: "Lo-Fi Synth Deck", icon: "synth" },
  { id: "contact", label: "Send Signal (Mail)", icon: "mail" },
  { id: "display", label: "Display Properties", icon: "display" },
];

export function StartMenu() {
  const { portfolio } = usePortfolioData();
  const startMenuOpen = useDesktopUiStore((s) => s.startMenuOpen);
  const setStartMenuOpen = useDesktopUiStore((s) => s.setStartMenuOpen);
  const triggerReboot = useDesktopUiStore((s) => s.triggerReboot);
  const openWindow = useWindowManagerStore((s) => s.openWindow);

  if (!startMenuOpen) return null;

  const launch = (id: AppId) => {
    openWindow(id);
    setStartMenuOpen(false);
  };

  return (
    <nav
      aria-label="Start Menu"
      onClick={(e) => e.stopPropagation()}
      className={startMenuStyles.root}
    >
      <div className={startMenuStyles.sidebar}>
        <span className={startMenuStyles.sidebarText}>
          {portfolio.osConfig.osName} 98
        </span>
      </div>

      <div className={startMenuStyles.list}>
        <div className={startMenuStyles.greeting}>
          {portfolio.osConfig.startMenuGreeting}
        </div>

        {PROGRAM_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => launch(item.id)}
            className={startMenuStyles.item}
          >
            <RetroIcon name={item.icon} size={18} />
            <span>{item.label}</span>
          </button>
        ))}

        <div className={startMenuStyles.divider} />

        {portfolio.projects.slice(0, 3).map((proj) => (
          <a
            key={proj.id}
            href={proj.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => setStartMenuOpen(false)}
            className={startMenuStyles.item}
          >
            <RetroIcon name={proj.icon} size={16} />
            <span className="truncate flex-1">{proj.name}</span>
            <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
          </a>
        ))}

        <div className={startMenuStyles.divider} />

        <button
          type="button"
          onClick={triggerReboot}
          className={startMenuStyles.item}
        >
          <Power className="w-4 h-4 text-red-700" />
          <span>Restart BIOS Sequence</span>
        </button>
      </div>
    </nav>
  );
}
