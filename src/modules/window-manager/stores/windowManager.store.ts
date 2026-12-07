import { create } from "zustand";
import { APP_REGISTRY } from "../constants/appRegistry";
import type { AppId, IWindowState } from "../types/window.types";

export interface IWindowManagerState {
  windows: Record<AppId, IWindowState>;
  activeWindowId: AppId | null;
  topZ: number;
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  toggleMaximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  toggleTaskbarWindow: (id: AppId) => void;
  moveWindow: (id: AppId, x: number, y: number) => void;
  resizeWindow: (id: AppId, width: number, height: number) => void;
  cascadeWindows: () => void;
  minimizeAll: () => void;
}

function createInitialWindows(): Record<AppId, IWindowState> {
  const entries = (Object.keys(APP_REGISTRY) as AppId[]).map((id) => {
    const def = APP_REGISTRY[id];
    const openByDefault = id === "about" || id === "projects";
    const zIndex = id === "about" ? 22 : id === "projects" ? 20 : 10;

    return [
      id,
      {
        id,
        title: def.title,
        icon: def.icon,
        isOpen: openByDefault,
        isMinimized: false,
        isMaximized: false,
        zIndex,
        x: def.defaultX,
        y: def.defaultY,
        width: def.defaultWidth,
        height: def.defaultHeight,
      },
    ];
  });

  return Object.fromEntries(entries) as Record<AppId, IWindowState>;
}

function findNextTopWindow(
  windows: Record<AppId, IWindowState>,
  excludeId?: AppId,
): AppId | null {
  let best: IWindowState | null = null;
  for (const win of Object.values(windows)) {
    if (win.id === excludeId) continue;
    if (!win.isOpen || win.isMinimized) continue;
    if (!best || win.zIndex > best.zIndex) {
      best = win;
    }
  }
  return best ? best.id : null;
}

export const useWindowManagerStore = create<IWindowManagerState>()((set) => ({
  windows: createInitialWindows(),
  activeWindowId: "about",
  topZ: 30,

  openWindow: (id) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      const win = state.windows[id];
      const maxX =
        typeof window !== "undefined"
          ? Math.max(16, window.innerWidth - Math.min(win.width, window.innerWidth - 24))
          : win.x;
      const maxY =
        typeof window !== "undefined"
          ? Math.max(8, window.innerHeight - 160)
          : win.y;

      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...win,
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
            x: Math.min(Math.max(8, win.x), maxX),
            y: Math.min(Math.max(8, win.y), maxY),
          },
        },
      };
    }),

  closeWindow: (id) =>
    set((state) => {
      const nextWindows = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
      return {
        windows: nextWindows,
        activeWindowId:
          state.activeWindowId === id
            ? findNextTopWindow(nextWindows, id)
            : state.activeWindowId,
      };
    }),

  minimizeWindow: (id) =>
    set((state) => {
      const nextWindows = {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMinimized: true,
        },
      };
      return {
        windows: nextWindows,
        activeWindowId:
          state.activeWindowId === id
            ? findNextTopWindow(nextWindows, id)
            : state.activeWindowId,
      };
    }),

  toggleMaximizeWindow: (id) =>
    set((state) => {
      const nextZ = state.topZ + 1;
      const win = state.windows[id];
      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...win,
            isMaximized: !win.isMaximized,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  focusWindow: (id) =>
    set((state) => {
      const win = state.windows[id];
      if (!win.isOpen) return state;
      if (state.activeWindowId === id && !win.isMinimized) return state;
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: {
            ...win,
            isMinimized: false,
            zIndex: nextZ,
          },
        },
      };
    }),

  toggleTaskbarWindow: (id) =>
    set((state) => {
      const win = state.windows[id];
      if (!win.isOpen) {
        const nextZ = state.topZ + 1;
        return {
          topZ: nextZ,
          activeWindowId: id,
          windows: {
            ...state.windows,
            [id]: { ...win, isOpen: true, isMinimized: false, zIndex: nextZ },
          },
        };
      }
      if (state.activeWindowId === id && !win.isMinimized) {
        const nextWindows = {
          ...state.windows,
          [id]: { ...win, isMinimized: true },
        };
        return {
          windows: nextWindows,
          activeWindowId: findNextTopWindow(nextWindows, id),
        };
      }
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: { ...win, isMinimized: false, zIndex: nextZ },
        },
      };
    }),

  moveWindow: (id, x, y) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          x,
          y,
        },
      },
    })),

  resizeWindow: (id, width, height) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          width,
          height,
        },
      },
    })),

  cascadeWindows: () =>
    set((state) => {
      let z = state.topZ;
      let offset = 0;
      const updated = { ...state.windows };
      let lastId: AppId | null = state.activeWindowId;
      for (const id of Object.keys(updated) as AppId[]) {
        const win = updated[id];
        if (!win.isOpen) continue;
        z += 1;
        updated[id] = {
          ...win,
          isMinimized: false,
          isMaximized: false,
          x: 96 + offset * 28,
          y: 28 + offset * 26,
          zIndex: z,
        };
        offset += 1;
        lastId = id;
      }
      return { windows: updated, topZ: z, activeWindowId: lastId };
    }),

  minimizeAll: () =>
    set((state) => {
      const updated = { ...state.windows };
      for (const id of Object.keys(updated) as AppId[]) {
        if (updated[id].isOpen) {
          updated[id] = { ...updated[id], isMinimized: true };
        }
      }
      return { windows: updated, activeWindowId: null };
    }),
}));
