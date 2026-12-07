export const desktopShellStyles = {
  viewport: "relative w-full h-full overflow-hidden select-none",
  iconGrid:
    "absolute top-3 left-3 bottom-12 flex flex-col flex-wrap content-start gap-2.5 z-10 max-w-[260px] pointer-events-none",
  iconBtn:
    "pointer-events-auto w-[84px] p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer border border-transparent focus:outline-none",
  iconSelected:
    "bg-[#000080]/55 border-dotted border-white/80",
  iconLabelLight:
    "text-[11px] leading-tight font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] px-1",
  iconLabelDark:
    "text-[11px] leading-tight font-semibold text-[#111] bg-[#ffffff]/65 px-1",
  watermark:
    "hidden sm:flex fixed bottom-12 right-3 z-0 flex-col items-end pointer-events-none text-right font-mono-retro",
} as const;
