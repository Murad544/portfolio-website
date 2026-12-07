import { WALLPAPER_LIST } from "@/shared/constants";
import type { IOsConfig, WallpaperPreset } from "@/shared/types";
import { adminSectionStyles } from "./adminSections.styles";

export interface IOsSettingsSectionProps {
  osConfig: IOsConfig;
  onChange: (next: IOsConfig) => void;
}

export function OsSettingsSection({
  osConfig,
  onChange,
}: IOsSettingsSectionProps) {
  const update = <K extends keyof IOsConfig>(key: K, value: IOsConfig[K]) => {
    onChange({ ...osConfig, [key]: value });
  };

  return (
    <div className={adminSectionStyles.section}>
      <div className={adminSectionStyles.card}>
        <h4 className="text-xs font-bold uppercase text-[#000080] font-mono-retro">
          OS Shell & Aesthetic Registry
        </h4>
        <div className={adminSectionStyles.fieldGrid}>
          <label className={adminSectionStyles.label}>
            OS Name
            <input
              type="text"
              value={osConfig.osName}
              onChange={(e) => update("osName", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            OS Version
            <input
              type="text"
              value={osConfig.version}
              onChange={(e) => update("version", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
          <label className={adminSectionStyles.label}>
            Default Wallpaper
            <select
              value={osConfig.wallpaper}
              onChange={(e) =>
                update("wallpaper", e.target.value as WallpaperPreset)
              }
              className={adminSectionStyles.select}
            >
              {WALLPAPER_LIST.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
            </select>
          </label>
          <label className={adminSectionStyles.label}>
            Start Menu Banner
            <input
              type="text"
              value={osConfig.startMenuGreeting}
              onChange={(e) => update("startMenuGreeting", e.target.value)}
              className={adminSectionStyles.input}
            />
          </label>
        </div>

        <label className={adminSectionStyles.label}>
          MS-DOS MOTD (Message of the Day)
          <input
            type="text"
            value={osConfig.dosMotd}
            onChange={(e) => update("dosMotd", e.target.value)}
            className={adminSectionStyles.input}
          />
        </label>

        <div className="flex flex-wrap gap-4 pt-1 text-xs">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={osConfig.neoMode}
              onChange={(e) => update("neoMode", e.target.checked)}
            />
            Neo Depth Shadows
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={osConfig.crtScanlines}
              onChange={(e) => update("crtScanlines", e.target.checked)}
            />
            Subtle CRT Scanlines
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={osConfig.bootScreenEnabled}
              onChange={(e) => update("bootScreenEnabled", e.target.checked)}
            />
            Show BIOS Boot Splash
          </label>
        </div>
      </div>
    </div>
  );
}
