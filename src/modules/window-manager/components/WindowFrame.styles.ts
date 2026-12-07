export const windowFrameStyles = {
  rootBase:
    "fixed flex flex-col win98-raised p-[3px] select-none transition-opacity duration-100",
  rootNeo: "win98-neo-window",
  rootClassic: "win98-classic-window",
  rootMaximized: "inset-x-0 top-0 bottom-10 !w-auto !h-auto",
  rootMobile: "inset-x-1 top-1 bottom-11 !w-auto !h-auto",
  titleBarBase:
    "flex items-center justify-between gap-2 px-1.5 py-1 shrink-0 cursor-grab active:cursor-grabbing",
  titleBarActive: "win98-title-active",
  titleBarInactive: "win98-title-inactive",
  titleLeft: "flex items-center gap-1.5 min-w-0",
  titleText: "text-xs font-bold tracking-tight truncate",
  controls: "flex items-center gap-0.5 shrink-0",
  controlBtn:
    "win98-btn w-[18px] h-[16px] !p-0 flex items-center justify-center text-[11px] font-bold leading-none text-black cursor-pointer",
  body: "flex-1 min-h-0 flex flex-col overflow-hidden bg-[#c0c0c0]",
  resizeHandle:
    "hidden md:flex absolute right-[3px] bottom-[3px] w-4 h-4 cursor-nwse-resize items-end justify-end p-0.5 opacity-60 hover:opacity-100 z-20",
} as const;
