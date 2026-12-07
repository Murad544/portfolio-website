export const bootScreenStyles = {
  overlay:
    "fixed inset-0 z-[9999] bg-[#070a0e] text-[#cbd5e1] font-mono-retro p-6 sm:p-10 flex flex-col justify-between cursor-pointer select-none",
  logLine: "text-xs sm:text-sm leading-relaxed",
  progressTrack:
    "w-full max-w-md h-4 win98-sunken-dark bg-[#111827] p-0.5 overflow-hidden",
  progressFill: "h-full bg-gradient-to-r from-[#000080] via-[#1084d0] to-[#38bdf8] transition-all duration-150",
} as const;
