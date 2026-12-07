export const aboutWindowStyles = {
  root: "flex flex-col h-full p-2 gap-2 bg-[#c0c0c0] text-black",
  heroCard:
    "win98-sunken p-3 bg-[#f7f6f2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",
  avatarBox:
    "w-16 h-16 shrink-0 win98-raised bg-[#000080] text-white flex flex-col items-center justify-center font-mono-retro",
  statGrid: "grid grid-cols-2 sm:grid-cols-4 gap-2",
  statCell: "win98-sunken p-2 bg-[#ffffff] flex flex-col gap-0.5",
  sectionBox: "win98-sunken p-3 bg-white flex flex-col gap-2 selectable-text",
  timelineCard:
    "win98-sunken p-3 bg-white flex flex-col gap-1.5 selectable-text",
  skillChip:
    "px-2 py-0.5 text-xs font-mono-retro bg-[#e4e2dc] border border-[#808080] text-black",
  footerBar:
    "flex items-center justify-between gap-2 pt-1 text-[11px] text-[#333] shrink-0",
} as const;
