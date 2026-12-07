export const taskbarStyles = {
  bar: "fixed bottom-0 inset-x-0 h-10 z-[8500] win98-raised bg-[#c0c0c0] px-1.5 py-1 flex items-center gap-1.5 select-none",
  startBtn:
    "win98-btn px-2.5 h-7 inline-flex items-center gap-1.5 text-xs font-bold text-black shrink-0 cursor-pointer",
  startBtnActive: "win98-btn-pressed bg-[#d6d6d6]",
  divider: "w-[2px] h-6 border-l border-[#808080] border-r border-white mx-0.5 shrink-0",
  quickLaunch: "hidden sm:flex items-center gap-1 shrink-0",
  quickBtn:
    "p-1 hover:bg-[#d4d0c8] active:translate-y-[1px] cursor-pointer rounded-none",
  taskList: "flex-1 flex items-center gap-1 min-w-0 overflow-x-auto",
  taskBtn:
    "win98-btn h-7 px-2 min-w-0 flex-1 max-w-[168px] flex items-center gap-1.5 text-xs text-left truncate cursor-pointer",
  taskBtnActive:
    "win98-btn-pressed bg-[#dfdfdf] font-bold text-[#000080]",
  tray: "win98-sunken !bg-[#c0c0c0] h-7 px-2 flex items-center gap-2 text-[11px] font-mono-retro text-black shrink-0",
} as const;
