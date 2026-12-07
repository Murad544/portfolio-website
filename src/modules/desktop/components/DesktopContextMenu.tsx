"use client";

import { useLayoutEffect, useRef } from "react";
import { usePortfolioData } from "@/modules/portfolio";
import { useWindowManagerStore } from "@/modules/window-manager";
import { useDesktopUiStore } from "../stores/desktopUi.store";
import { desktopContextMenuStyles } from "./DesktopContextMenu.styles";

export function DesktopContextMenu() {
  const { refresh } = usePortfolioData();
  const contextMenu = useDesktopUiStore((s) => s.contextMenu);
  const closeContextMenu = useDesktopUiStore((s) => s.closeContextMenu);
  const openWindow = useWindowManagerStore((s) => s.openWindow);
  const cascadeWindows = useWindowManagerStore((s) => s.cascadeWindows);
  const minimizeAll = useWindowManagerStore((s) => s.minimizeAll);

  const menuRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = menuRef.current;
    if (!el || !contextMenu.open) return;
    const maxX = Math.max(8, window.innerWidth - 220);
    const maxY = Math.max(8, window.innerHeight - 250);
    el.style.left = `${Math.min(contextMenu.x, maxX)}px`;
    el.style.top = `${Math.min(contextMenu.y, maxY)}px`;
  }, [contextMenu.open, contextMenu.x, contextMenu.y]);

  if (!contextMenu.open) return null;

  return (
    <div
      ref={menuRef}
      role="menu"
      onClick={(e) => e.stopPropagation()}
      className={desktopContextMenuStyles.menu}
    >
      <button
        type="button"
        onClick={() => {
          void refresh();
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Refresh Desktop</span>
        <span className="text-[10px] opacity-70">F5</span>
      </button>
      <button
        type="button"
        onClick={() => {
          cascadeWindows();
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Cascade Windows</span>
      </button>
      <button
        type="button"
        onClick={() => {
          minimizeAll();
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Show Desktop</span>
      </button>

      <div className={desktopContextMenuStyles.divider} />

      <button
        type="button"
        onClick={() => {
          openWindow("terminal");
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Open MS-DOS Prompt</span>
      </button>
      <button
        type="button"
        onClick={() => {
          openWindow("synth");
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Open Lo-Fi Synth</span>
      </button>
      <button
        type="button"
        onClick={() => {
          openWindow("contact");
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Send Signal (Contact)</span>
      </button>

      <div className={desktopContextMenuStyles.divider} />

      <button
        type="button"
        onClick={() => {
          openWindow("display");
          closeContextMenu();
        }}
        className={desktopContextMenuStyles.item}
      >
        <span>Properties (Theme)</span>
      </button>
    </div>
  );
}
