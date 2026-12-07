import type { WallpaperPreset } from "@/shared/types";

export interface IWallpaperMeta {
  id: WallpaperPreset;
  label: string;
  description: string;
  className: string;
  previewColor: string;
  isDarkText?: boolean;
}

export const WALLPAPERS: Record<WallpaperPreset, IWallpaperMeta> = {
  teal98: {
    id: "teal98",
    label: "Classic Teal 98",
    description: "Iconic #008080 desktop with subtle neo-grid.",
    className: "wallpaper-teal98",
    previewColor: "#008080",
  },
  slateNeo: {
    id: "slateNeo",
    label: "Neo Slate",
    description: "Minimalist steel-blue workspace with subtle glow.",
    className: "wallpaper-slateNeo",
    previewColor: "#2c3e50",
  },
  vaporGrid: {
    id: "vaporGrid",
    label: "Vapor Dusk",
    description: "Synthwave plum-and-cyan evening grid.",
    className: "wallpaper-vaporGrid",
    previewColor: "#1c1230",
  },
  obsidian: {
    id: "obsidian",
    label: "Terminal Night",
    description: "Deep CRT phosphor dark workspace.",
    className: "wallpaper-obsidian",
    previewColor: "#101418",
  },
  paper98: {
    id: "paper98",
    label: "Warm Drafting Paper",
    description: "Minimalist warm retro-beige studio surface.",
    className: "wallpaper-paper98",
    previewColor: "#d6cfc2",
    isDarkText: true,
  },
};

export const WALLPAPER_LIST: IWallpaperMeta[] = Object.values(WALLPAPERS);
