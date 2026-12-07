export const startMenuStyles = {
  root: "fixed bottom-10 left-1 z-[9000] w-64 win98-raised bg-[#c0c0c0] p-1 flex shadow-2xl",
  sidebar:
    "w-7 bg-gradient-to-b from-[#000080] to-[#1084d0] text-white flex items-end justify-center pb-2 shrink-0",
  sidebarText:
    "font-bold text-xs tracking-widest [writing-mode:vertical-rl] rotate-180 select-none",
  list: "flex-1 flex flex-col py-0.5 text-xs text-black",
  item: "w-full px-2.5 py-1.5 flex items-center gap-2.5 text-left hover:bg-[#000080] hover:text-white cursor-pointer",
  divider: "my-1 border-t border-[#808080] border-b border-white",
  greeting:
    "px-2.5 py-1 text-[10px] font-mono-retro text-[#333] border-b border-[#808080] mb-1 truncate",
} as const;
