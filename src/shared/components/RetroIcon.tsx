import { cn } from "@/shared/utils";

export interface IRetroIconProps {
  name: string;
  size?: number;
  className?: string;
}

/** Crisp pixel-inspired Neo-Win98 SVG icon set. */
export function RetroIcon({ name, size = 32, className }: IRetroIconProps) {
  const s = size;
  const cls = cn("shrink-0 inline-block", className);

  switch (name) {
    case "windows":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="2" y="3" width="9" height="8" fill="#e11d48" stroke="#111" strokeWidth="1.2" />
          <rect x="13" y="3" width="9" height="8" fill="#16a34a" stroke="#111" strokeWidth="1.2" />
          <rect x="2" y="13" width="9" height="8" fill="#2563eb" stroke="#111" strokeWidth="1.2" />
          <rect x="13" y="13" width="9" height="8" fill="#eab308" stroke="#111" strokeWidth="1.2" />
        </svg>
      );
    case "computer":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="4" width="24" height="17" fill="#d4d0c8" stroke="#111" strokeWidth="1.5" />
          <rect x="7" y="7" width="18" height="11" fill="#0f766e" stroke="#111" strokeWidth="1.2" />
          <path d="M9 11h7M9 14h11" stroke="#5eead4" strokeWidth="1.5" />
          <rect x="12" y="21" width="8" height="3" fill="#808080" stroke="#111" strokeWidth="1.2" />
          <rect x="6" y="24" width="20" height="4" fill="#c0c0c0" stroke="#111" strokeWidth="1.5" />
          <rect x="20" y="25.5" width="4" height="1.2" fill="#16a34a" />
        </svg>
      );
    case "projects":
    case "folder":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M3 8h10l3 3h13v15H3V8z"
            fill="#facc15"
            stroke="#111"
            strokeWidth="1.5"
          />
          <rect x="3" y="12" width="26" height="14" fill="#fde047" stroke="#111" strokeWidth="1.5" />
          <path d="M6 16h12" stroke="#854d0e" strokeWidth="1.5" />
        </svg>
      );
    case "terminal":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" fill="#0b0f14" stroke="#111" strokeWidth="1.5" />
          <rect x="3" y="5" width="26" height="4" fill="#000080" stroke="#111" strokeWidth="1.2" />
          <path
            d="M8 14l4 3-4 3M14 20h6"
            stroke="#22c55e"
            strokeWidth="2"
            fill="none"
            strokeLinecap="square"
          />
        </svg>
      );
    case "synth":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" fill="#1e1b4b" stroke="#111" strokeWidth="1.5" />
          <rect x="6" y="9" width="20" height="7" fill="#0f172a" stroke="#475569" strokeWidth="1" />
          <path
            d="M8 13v-2m3 3v-4m3 5v-6m3 4v-3m3 5v-6m3 3v-2"
            stroke="#38bdf8"
            strokeWidth="1.8"
          />
          <rect x="6" y="19" width="20" height="4" fill="#e2e8f0" stroke="#111" strokeWidth="1" />
          <path d="M10 19v2.5M14 19v2.5M20 19v2.5" stroke="#111" strokeWidth="2" />
        </svg>
      );
    case "mail":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="7" width="26" height="18" fill="#f8fafc" stroke="#111" strokeWidth="1.5" />
          <path d="M3 8l13 10L29 8" fill="none" stroke="#111" strokeWidth="1.5" />
          <rect x="20" y="10" width="6" height="5" fill="#dc2626" stroke="#111" strokeWidth="1" />
        </svg>
      );
    case "admin":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" fill="#c0c0c0" stroke="#111" strokeWidth="1.5" />
          <rect x="7" y="7" width="18" height="4" fill="#000080" />
          <circle cx="13" cy="18" r="4.5" fill="#f59e0b" stroke="#111" strokeWidth="1.4" />
          <path d="M17.5 18H26v3h-2.5v-1.5H22V21h-2v-3z" fill="#f59e0b" stroke="#111" strokeWidth="1.2" />
        </svg>
      );
    case "display":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="5" width="24" height="17" fill="#d4d0c8" stroke="#111" strokeWidth="1.5" />
          <rect x="7" y="8" width="18" height="11" fill="#ec4899" stroke="#111" strokeWidth="1" />
          <rect x="13" y="8" width="12" height="11" fill="#06b6d4" />
          <rect x="11" y="22" width="10" height="4" fill="#808080" stroke="#111" strokeWidth="1.2" />
        </svg>
      );
    case "brick":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="11" width="24" height="14" fill="#dc2626" stroke="#111" strokeWidth="1.5" />
          <rect x="7" y="7" width="7" height="4" fill="#ef4444" stroke="#111" strokeWidth="1.4" />
          <rect x="18" y="7" width="7" height="4" fill="#ef4444" stroke="#111" strokeWidth="1.4" />
          <rect x="7" y="14" width="5" height="3" fill="#fca5a5" opacity="0.6" />
        </svg>
      );
    case "sparkles":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="9" y="10" width="14" height="17" fill="#99f6e4" stroke="#111" strokeWidth="1.5" />
          <rect x="12" y="5" width="8" height="5" fill="#111827" stroke="#111" strokeWidth="1.2" />
          <rect x="12" y="15" width="8" height="7" fill="#ffffff" stroke="#111" strokeWidth="1" />
        </svg>
      );
    case "bank":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path d="M4 12L16 5l12 7H4z" fill="#2563eb" stroke="#111" strokeWidth="1.5" />
          <rect x="6" y="12" width="4" height="11" fill="#e2e8f0" stroke="#111" strokeWidth="1.2" />
          <rect x="14" y="12" width="4" height="11" fill="#e2e8f0" stroke="#111" strokeWidth="1.2" />
          <rect x="22" y="12" width="4" height="11" fill="#e2e8f0" stroke="#111" strokeWidth="1.2" />
          <rect x="4" y="23" width="24" height="4" fill="#1e40af" stroke="#111" strokeWidth="1.5" />
        </svg>
      );
    case "smartphone":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="9" y="4" width="14" height="24" rx="2" fill="#334155" stroke="#111" strokeWidth="1.5" />
          <rect x="11" y="7" width="10" height="15" fill="#38bdf8" stroke="#111" strokeWidth="1" />
          <circle cx="16" cy="25" r="1.3" fill="#e2e8f0" />
        </svg>
      );
    case "truck":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="10" width="17" height="12" fill="#10b981" stroke="#111" strokeWidth="1.5" />
          <path d="M20 13h6l3 4v5h-9v-9z" fill="#34d399" stroke="#111" strokeWidth="1.5" />
          <circle cx="9" cy="24" r="3" fill="#1e293b" stroke="#111" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="3" fill="#1e293b" stroke="#111" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#3b82f6" stroke="#111" strokeWidth="1.5" />
          <ellipse cx="16" cy="16" rx="5" ry="11" fill="none" stroke="#bfdbfe" strokeWidth="1.3" />
          <path d="M5 16h22" stroke="#bfdbfe" strokeWidth="1.3" />
        </svg>
      );
  }
}
