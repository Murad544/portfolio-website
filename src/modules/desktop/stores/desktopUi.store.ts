import { create } from "zustand";
import type { WallpaperPreset } from "@/shared/types";

export interface IContextMenuState {
  open: boolean;
  x: number;
  y: number;
}

export interface IDesktopUiState {
  selectedIconId: string | null;
  startMenuOpen: boolean;
  contextMenu: IContextMenuState;
  bootDismissed: boolean;
  wallpaperOverride: WallpaperPreset | null;
  neoModeOverride: boolean | null;
  crtScanlinesOverride: boolean | null;
  setSelectedIconId: (id: string | null) => void;
  setStartMenuOpen: (open: boolean) => void;
  toggleStartMenu: () => void;
  openContextMenu: (x: number, y: number) => void;
  closeContextMenu: () => void;
  dismissBoot: () => void;
  triggerReboot: () => void;
  setWallpaperOverride: (w: WallpaperPreset) => void;
  setNeoModeOverride: (v: boolean) => void;
  setCrtScanlinesOverride: (v: boolean) => void;
  reset: () => void;
}

const BOOT_SKIPPED_KEY = "murad_os_boot_seen_v1";

export const useDesktopUiStore = create<IDesktopUiState>()((set) => ({
  selectedIconId: null,
  startMenuOpen: false,
  contextMenu: { open: false, x: 0, y: 0 },
  bootDismissed: false,
  wallpaperOverride: null,
  neoModeOverride: null,
  crtScanlinesOverride: null,

  setSelectedIconId: (selectedIconId) => set({ selectedIconId }),
  setStartMenuOpen: (startMenuOpen) => set({ startMenuOpen }),
  toggleStartMenu: () =>
    set((s) => ({
      startMenuOpen: !s.startMenuOpen,
      contextMenu: { open: false, x: 0, y: 0 },
    })),

  openContextMenu: (x, y) =>
    set({
      startMenuOpen: false,
      contextMenu: { open: true, x, y },
    }),

  closeContextMenu: () =>
    set({ contextMenu: { open: false, x: 0, y: 0 } }),

  dismissBoot: () => {
    try {
      sessionStorage.setItem(BOOT_SKIPPED_KEY, "1");
    } catch {
      // Ignore storage failure
    }
    set({ bootDismissed: true });
  },

  triggerReboot: () => {
    try {
      sessionStorage.removeItem(BOOT_SKIPPED_KEY);
    } catch {
      // Ignore
    }
    set({ bootDismissed: false, startMenuOpen: false });
  },

  setWallpaperOverride: (wallpaperOverride) => set({ wallpaperOverride }),
  setNeoModeOverride: (neoModeOverride) => set({ neoModeOverride }),
  setCrtScanlinesOverride: (crtScanlinesOverride) =>
    set({ crtScanlinesOverride }),

  reset: () =>
    set({
      selectedIconId: null,
      startMenuOpen: false,
      contextMenu: { open: false, x: 0, y: 0 },
      wallpaperOverride: null,
      neoModeOverride: null,
      crtScanlinesOverride: null,
    }),
}));
