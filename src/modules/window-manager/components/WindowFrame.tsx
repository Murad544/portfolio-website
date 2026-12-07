"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { RetroIcon } from "@/shared/components";
import { cn } from "@/shared/utils";
import { APP_REGISTRY } from "../constants/appRegistry";
import { useWindowManagerStore } from "../stores/windowManager.store";
import type { AppId } from "../types/window.types";
import { windowFrameStyles } from "./WindowFrame.styles";

export interface IWindowFrameProps {
  id: AppId;
  neoMode?: boolean;
  children: ReactNode;
}

const TASKBAR_HEIGHT = 40;

export function WindowFrame({ id, neoMode = true, children }: IWindowFrameProps) {
  const win = useWindowManagerStore((s) => s.windows[id]);
  const activeWindowId = useWindowManagerStore((s) => s.activeWindowId);
  const focusWindow = useWindowManagerStore((s) => s.focusWindow);
  const closeWindow = useWindowManagerStore((s) => s.closeWindow);
  const minimizeWindow = useWindowManagerStore((s) => s.minimizeWindow);
  const toggleMaximizeWindow = useWindowManagerStore(
    (s) => s.toggleMaximizeWindow,
  );
  const moveWindow = useWindowManagerStore((s) => s.moveWindow);
  const resizeWindow = useWindowManagerStore((s) => s.resizeWindow);

  const frameRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });
  const isMobile = viewport.w < 768;

  useEffect(() => {
    const onResize = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Apply geometry via DOM ref to avoid inline style literals & continuous re-renders
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el || !win.isOpen) return;

    el.style.zIndex = String(win.zIndex);
    el.style.transform = "";

    if (isMobile || win.isMaximized) {
      el.style.left = "";
      el.style.top = "";
      el.style.width = "";
      el.style.height = "";
      return;
    }

    const clampedW = Math.min(win.width, Math.max(320, viewport.w - 16));
    const clampedH = Math.min(
      win.height,
      Math.max(240, viewport.h - TASKBAR_HEIGHT - 16),
    );
    const maxX = Math.max(4, viewport.w - clampedW - 4);
    const maxY = Math.max(4, viewport.h - TASKBAR_HEIGHT - 44);
    const x = Math.min(Math.max(4, win.x), maxX);
    const y = Math.min(Math.max(4, win.y), maxY);

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = `${clampedW}px`;
    el.style.height = `${clampedH}px`;
  }, [
    isMobile,
    viewport.h,
    viewport.w,
    win.height,
    win.isMaximized,
    win.isOpen,
    win.width,
    win.x,
    win.y,
    win.zIndex,
  ]);

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const isActive = activeWindowId === id;
  const def = APP_REGISTRY[id];

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    focusWindow(id);
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest("button")) return;

    const el = frameRef.current;
    if (!el) return;

    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const initialX = el.offsetLeft;
    const initialY = el.offsetTop;
    let dx = 0;
    let dy = 0;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const maxDx = window.innerWidth - initialX - 80;
      const minDx = -initialX + 4;
      const maxDy = window.innerHeight - TASKBAR_HEIGHT - initialY - 36;
      const minDy = -initialY + 4;

      dx = Math.min(maxDx, Math.max(minDx, moveEvent.clientX - startX));
      dy = Math.min(maxDy, Math.max(minDy, moveEvent.clientY - startY));
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.style.transform = "";
      if (dx !== 0 || dy !== 0) {
        moveWindow(id, initialX + dx, initialY + dy);
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const handleResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized || !def.resizable) return;
    const el = frameRef.current;
    if (!el) return;

    e.preventDefault();
    e.stopPropagation();
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = el.offsetWidth;
    const startH = el.offsetHeight;
    let nextW = startW;
    let nextH = startH;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const maxW = window.innerWidth - el.offsetLeft - 6;
      const maxH = window.innerHeight - TASKBAR_HEIGHT - el.offsetTop - 6;
      nextW = Math.min(maxW, Math.max(def.minWidth, startW + (moveEvent.clientX - startX)));
      nextH = Math.min(maxH, Math.max(def.minHeight, startH + (moveEvent.clientY - startY)));
      el.style.width = `${nextW}px`;
      el.style.height = `${nextH}px`;
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      resizeWindow(id, nextW, nextH);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  return (
    <section
      ref={frameRef}
      role="dialog"
      aria-label={win.title}
      onPointerDown={() => focusWindow(id)}
      className={cn(
        windowFrameStyles.rootBase,
        neoMode ? windowFrameStyles.rootNeo : windowFrameStyles.rootClassic,
        win.isMaximized && !isMobile && windowFrameStyles.rootMaximized,
        isMobile && windowFrameStyles.rootMobile,
      )}
    >
      <header
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => !isMobile && toggleMaximizeWindow(id)}
        className={cn(
          windowFrameStyles.titleBarBase,
          isActive
            ? windowFrameStyles.titleBarActive
            : windowFrameStyles.titleBarInactive,
        )}
      >
        <div className={windowFrameStyles.titleLeft}>
          <RetroIcon name={win.icon} size={16} />
          <h2 className={windowFrameStyles.titleText}>{win.title}</h2>
        </div>
        <div className={windowFrameStyles.controls}>
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            onClick={() => minimizeWindow(id)}
            className={windowFrameStyles.controlBtn}
          >
            _
          </button>
          {!isMobile && def.resizable && (
            <button
              type="button"
              aria-label={
                win.isMaximized
                  ? `Restore ${win.title}`
                  : `Maximize ${win.title}`
              }
              onClick={() => toggleMaximizeWindow(id)}
              className={windowFrameStyles.controlBtn}
            >
              {win.isMaximized ? "❐" : "□"}
            </button>
          )}
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            onClick={() => closeWindow(id)}
            className={cn(windowFrameStyles.controlBtn, "ml-0.5")}
          >
            ×
          </button>
        </div>
      </header>

      <div className={windowFrameStyles.body}>{children}</div>

      {!isMobile && !win.isMaximized && def.resizable && (
        <div
          aria-hidden="true"
          onPointerDown={handleResizePointerDown}
          className={windowFrameStyles.resizeHandle}
        >
          <svg width="10" height="10" viewBox="0 0 10 10">
            <path
              d="M9 1L1 9M9 4L4 9M9 7L7 9"
              stroke="#404040"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      )}
    </section>
  );
}
