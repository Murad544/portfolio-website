"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { useSynthUiStore } from "@/modules/synth";
import {
  APP_REGISTRY,
  useWindowManagerStore,
  type AppId,
} from "@/modules/window-manager";
import { RetroIcon } from "@/shared/components";
import { cn } from "@/shared/utils";
import { useDesktopUiStore } from "../stores/desktopUi.store";
import { taskbarStyles } from "./Taskbar.styles";

export function Taskbar() {
  const startMenuOpen = useDesktopUiStore((s) => s.startMenuOpen);
  const toggleStartMenu = useDesktopUiStore((s) => s.toggleStartMenu);

  const windows = useWindowManagerStore((s) => s.windows);
  const activeWindowId = useWindowManagerStore((s) => s.activeWindowId);
  const toggleTaskbarWindow = useWindowManagerStore(
    (s) => s.toggleTaskbarWindow,
  );
  const openWindow = useWindowManagerStore((s) => s.openWindow);
  const minimizeAll = useWindowManagerStore((s) => s.minimizeAll);

  const isSynthPlaying = useSynthUiStore((s) => s.isPlaying);
  const toggleSynthPlay = useSynthUiStore((s) => s.togglePlay);

  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const openWindows = (Object.keys(windows) as AppId[]).filter(
    (id) => windows[id].isOpen,
  );

  return (
    <footer className={taskbarStyles.bar}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleStartMenu();
        }}
        className={cn(
          taskbarStyles.startBtn,
          startMenuOpen && taskbarStyles.startBtnActive,
        )}
      >
        <RetroIcon name="windows" size={16} />
        <span>Start</span>
      </button>

      <div className={taskbarStyles.divider} />

      <div className={taskbarStyles.quickLaunch} aria-label="Quick Launch">
        <button
          type="button"
          title="Show Desktop (Minimize All)"
          onClick={minimizeAll}
          className={taskbarStyles.quickBtn}
        >
          <RetroIcon name="display" size={16} />
        </button>
        <button
          type="button"
          title="MS-DOS Prompt"
          onClick={() => openWindow("terminal")}
          className={taskbarStyles.quickBtn}
        >
          <RetroIcon name="terminal" size={16} />
        </button>
        <button
          type="button"
          title="Lo-Fi Synth Deck"
          onClick={() => openWindow("synth")}
          className={taskbarStyles.quickBtn}
        >
          <RetroIcon name="synth" size={16} />
        </button>
        <button
          type="button"
          title="Send Signal (Contact)"
          onClick={() => openWindow("contact")}
          className={taskbarStyles.quickBtn}
        >
          <RetroIcon name="mail" size={16} />
        </button>
      </div>

      <div className={cn(taskbarStyles.divider, "hidden sm:block")} />

      <div className={taskbarStyles.taskList}>
        {openWindows.map((id) => {
          const win = windows[id];
          const isActive = activeWindowId === id && !win.isMinimized;
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleTaskbarWindow(id)}
              className={cn(
                taskbarStyles.taskBtn,
                isActive && taskbarStyles.taskBtnActive,
              )}
            >
              <RetroIcon name={win.icon} size={14} />
              <span className="truncate">{APP_REGISTRY[id].shortTitle}</span>
            </button>
          );
        })}
      </div>

      <div className={taskbarStyles.tray}>
        <button
          type="button"
          title={isSynthPlaying ? "Pause Lo-Fi Synth" : "Play Lo-Fi Synth"}
          onClick={() => void toggleSynthPlay()}
          className="cursor-pointer flex items-center gap-1"
        >
          {isSynthPlaying ? (
            <Volume2 className="w-3.5 h-3.5 text-[#000080]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#555]" />
          )}
        </button>
        <span suppressHydrationWarning>{clock}</span>
      </div>
    </footer>
  );
}
