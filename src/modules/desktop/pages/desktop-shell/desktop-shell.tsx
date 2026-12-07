"use client";

import { useEffect, useRef } from "react";
import { AdminWindow } from "@/modules/admin";
import { ContactWindow } from "@/modules/contact";
import {
  AboutWindow,
  ProjectsWindow,
  hydratePortfolioCache,
  usePortfolioData,
} from "@/modules/portfolio";
import { SynthWindow } from "@/modules/synth";
import { DosWindow } from "@/modules/terminal";
import {
  WindowFrame,
  useWindowManagerStore,
  type AppId,
} from "@/modules/window-manager";
import { RetroIcon } from "@/shared/components";
import { WALLPAPERS } from "@/shared/constants";
import type { IPortfolioData } from "@/shared/types";
import { cn } from "@/shared/utils";
import { BootScreen } from "../../components/BootScreen";
import { DesktopContextMenu } from "../../components/DesktopContextMenu";
import { StartMenu } from "../../components/StartMenu";
import { Taskbar } from "../../components/Taskbar";
import { useDesktopUiStore } from "../../stores/desktopUi.store";
import { DisplayPropertiesWindow } from "./components/DisplayPropertiesWindow";
import { desktopShellStyles } from "./desktop-shell.styles";

export interface IDesktopShellProps {
  initialPortfolio?: IPortfolioData;
  adminMode?: boolean;
}

interface IDesktopShortcut {
  id: string;
  label: string;
  icon: string;
  appId?: AppId;
  externalUrl?: string;
}

export function DesktopShell({
  initialPortfolio,
  adminMode = false,
}: IDesktopShellProps) {
  const hydratedRef = useRef(false);
  if (!hydratedRef.current && initialPortfolio) {
    hydratePortfolioCache(initialPortfolio);
    hydratedRef.current = true;
  }

  const { portfolio } = usePortfolioData();
  const openWindow = useWindowManagerStore((s) => s.openWindow);

  const selectedIconId = useDesktopUiStore((s) => s.selectedIconId);
  const bootDismissed = useDesktopUiStore((s) => s.bootDismissed);
  const wallpaperOverride = useDesktopUiStore((s) => s.wallpaperOverride);
  const neoModeOverride = useDesktopUiStore((s) => s.neoModeOverride);
  const crtScanlinesOverride = useDesktopUiStore(
    (s) => s.crtScanlinesOverride,
  );
  const setSelectedIconId = useDesktopUiStore((s) => s.setSelectedIconId);
  const setStartMenuOpen = useDesktopUiStore((s) => s.setStartMenuOpen);
  const openContextMenu = useDesktopUiStore((s) => s.openContextMenu);
  const closeContextMenu = useDesktopUiStore((s) => s.closeContextMenu);
  const dismissBoot = useDesktopUiStore((s) => s.dismissBoot);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("murad_os_boot_seen_v1") === "1") {
        dismissBoot();
      }
    } catch {
      // Ignore storage failure
    }
  }, [dismissBoot]);

  useEffect(() => {
    if (adminMode) {
      openWindow("admin");
    }
  }, [adminMode, openWindow]);

  const wallpaperKey = wallpaperOverride ?? portfolio.osConfig.wallpaper;
  const wallpaperMeta = WALLPAPERS[wallpaperKey] || WALLPAPERS.teal98;
  const neoMode = neoModeOverride ?? portfolio.osConfig.neoMode;
  const crtScanlines = crtScanlinesOverride ?? portfolio.osConfig.crtScanlines;

  const brickProject = portfolio.projects.find((p) =>
    p.slug.includes("brick"),
  );

  // Public desktop shortcuts intentionally exclude the private /admin route
  const shortcuts: IDesktopShortcut[] = [
    { id: "sc-about", label: "MURAD.EXE", icon: "computer", appId: "about" },
    { id: "sc-projects", label: "Projects", icon: "projects", appId: "projects" },
    { id: "sc-dos", label: "MS-DOS", icon: "terminal", appId: "terminal" },
    { id: "sc-synth", label: "Lo-Fi Synth", icon: "synth", appId: "synth" },
    { id: "sc-contact", label: "Contact", icon: "mail", appId: "contact" },
    {
      id: "sc-brick",
      label: "brick-world",
      icon: "brick",
      externalUrl: brickProject?.url || "https://brick.murad-dev.com",
    },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStartMenuOpen(false);
        closeContextMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeContextMenu, setStartMenuOpen]);

  const handleShortcutActivate = (item: IDesktopShortcut) => {
    if (item.appId) {
      openWindow(item.appId);
    } else if (item.externalUrl) {
      window.open(item.externalUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <main
      onClick={() => {
        setSelectedIconId(null);
        setStartMenuOpen(false);
        closeContextMenu();
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest("[role='dialog']")) return;
        e.preventDefault();
        openContextMenu(e.clientX, e.clientY);
      }}
      className={cn(
        desktopShellStyles.viewport,
        wallpaperMeta.className,
        crtScanlines && "crt-scanlines",
      )}
    >
      {/* Desktop Icon Grid */}
      <div className={desktopShellStyles.iconGrid}>
        {shortcuts.map((sc) => {
          const isSelected = selectedIconId === sc.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIconId(sc.id);
                setStartMenuOpen(false);
                closeContextMenu();
                if (window.innerWidth < 768) {
                  handleShortcutActivate(sc);
                }
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                handleShortcutActivate(sc);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleShortcutActivate(sc);
                }
              }}
              className={cn(
                desktopShellStyles.iconBtn,
                isSelected && desktopShellStyles.iconSelected,
              )}
            >
              <RetroIcon name={sc.icon} size={34} />
              <span
                className={
                  wallpaperMeta.isDarkText && !isSelected
                    ? desktopShellStyles.iconLabelDark
                    : desktopShellStyles.iconLabelLight
                }
              >
                {sc.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle OS Watermark */}
      <div
        className={cn(
          desktopShellStyles.watermark,
          wallpaperMeta.isDarkText ? "text-black/45" : "text-white/50",
        )}
      >
        <span className="text-xs font-bold">
          {portfolio.osConfig.osName} {portfolio.osConfig.version}
        </span>
        <span className="text-[10px]">
          {portfolio.profile.domain} · Right-click desktop for options
        </span>
      </div>

      {/* Draggable Application Windows */}
      <WindowFrame id="about" neoMode={neoMode}>
        <AboutWindow />
      </WindowFrame>

      <WindowFrame id="projects" neoMode={neoMode}>
        <ProjectsWindow />
      </WindowFrame>

      <WindowFrame id="terminal" neoMode={neoMode}>
        <DosWindow />
      </WindowFrame>

      <WindowFrame id="synth" neoMode={neoMode}>
        <SynthWindow />
      </WindowFrame>

      <WindowFrame id="contact" neoMode={neoMode}>
        <ContactWindow />
      </WindowFrame>

      {adminMode && (
        <WindowFrame id="admin" neoMode={neoMode}>
          <AdminWindow />
        </WindowFrame>
      )}

      <WindowFrame id="display" neoMode={neoMode}>
        <DisplayPropertiesWindow />
      </WindowFrame>

      {/* OS Chrome */}
      <StartMenu />
      <DesktopContextMenu />
      <Taskbar />

      {/* Optional BIOS Boot Splash (skipped on direct /admin route) */}
      {!adminMode && portfolio.osConfig.bootScreenEnabled && !bootDismissed && (
        <BootScreen
          osName={portfolio.osConfig.osName}
          version={portfolio.osConfig.version}
          domain={portfolio.profile.domain}
          onComplete={dismissBoot}
        />
      )}
    </main>
  );
}
