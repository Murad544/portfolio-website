"use client";

import { usePortfolioData } from "@/modules/portfolio";
import { useWindowManagerStore } from "@/modules/window-manager";
import { Win98Button } from "@/shared/components";
import { WALLPAPER_LIST, WALLPAPERS } from "@/shared/constants";
import { cn } from "@/shared/utils";
import { useDesktopUiStore } from "../../../stores/desktopUi.store";
import { displayPropertiesStyles } from "./DisplayPropertiesWindow.styles";

export function DisplayPropertiesWindow() {
  const { portfolio } = usePortfolioData();
  const wallpaperOverride = useDesktopUiStore((s) => s.wallpaperOverride);
  const neoModeOverride = useDesktopUiStore((s) => s.neoModeOverride);
  const crtScanlinesOverride = useDesktopUiStore(
    (s) => s.crtScanlinesOverride,
  );
  const setWallpaperOverride = useDesktopUiStore((s) => s.setWallpaperOverride);
  const setNeoModeOverride = useDesktopUiStore((s) => s.setNeoModeOverride);
  const setCrtScanlinesOverride = useDesktopUiStore(
    (s) => s.setCrtScanlinesOverride,
  );
  const closeWindow = useWindowManagerStore((s) => s.closeWindow);

  const activeWallpaper = wallpaperOverride ?? portfolio.osConfig.wallpaper;
  const activeNeo = neoModeOverride ?? portfolio.osConfig.neoMode;
  const activeCrt = crtScanlinesOverride ?? portfolio.osConfig.crtScanlines;
  const meta = WALLPAPERS[activeWallpaper] || WALLPAPERS.teal98;

  return (
    <div className={displayPropertiesStyles.root}>
      <div className={displayPropertiesStyles.monitorBox}>
        <div
          className={cn(displayPropertiesStyles.monitorScreen, meta.className)}
        >
          <div className="text-[9px] font-mono-retro text-white/90 bg-black/35 px-1 w-fit">
            {meta.label}
          </div>
          <div className={displayPropertiesStyles.miniWin}>
            <div className={displayPropertiesStyles.miniTitle} />
            <div className="flex-1 bg-[#f5f5f5] p-1 text-[8px] font-mono-retro text-black">
              {activeNeo ? "Neo Shadow" : "Classic 98"}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 min-h-0 flex-1">
        <div className="text-xs font-bold text-[#000080]">
          Desktop Wallpaper Preset
        </div>
        <div className={displayPropertiesStyles.list}>
          {WALLPAPER_LIST.map((wp) => {
            const selected = wp.id === activeWallpaper;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => setWallpaperOverride(wp.id)}
                className={cn(
                  displayPropertiesStyles.row,
                  selected && displayPropertiesStyles.rowActive,
                )}
              >
                <div>
                  <div className="font-semibold">{wp.label}</div>
                  <div className="text-[10px] opacity-80">{wp.description}</div>
                </div>
                <span className="text-[10px] font-mono-retro shrink-0">
                  {selected ? "ACTIVE" : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="win98-raised-sm p-2 bg-[#d4d0c8] flex flex-wrap items-center gap-4 text-xs">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={activeNeo}
            onChange={(e) => setNeoModeOverride(e.target.checked)}
          />
          Neo Elevation Shadows
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={activeCrt}
            onChange={(e) => setCrtScanlinesOverride(e.target.checked)}
          />
          CRT Scanlines
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <Win98Button primary onClick={() => closeWindow("display")}>
          OK
        </Win98Button>
      </div>
    </div>
  );
}
