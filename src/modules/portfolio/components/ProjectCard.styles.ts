export const projectCardStyles = {
  card: "win98-raised-sm p-2.5 flex flex-col gap-2 cursor-pointer text-left transition-colors bg-[#d8d5ce] hover:bg-[#e2dfd8]",
  cardSelected: "bg-[#000080] text-white hover:bg-[#000080]",
  header: "flex items-start justify-between gap-2",
  titleRow: "flex items-center gap-2 min-w-0",
  name: "text-xs font-bold truncate",
  badgeLive:
    "px-1.5 py-0.5 text-[10px] font-mono-retro font-semibold bg-emerald-700 text-white shrink-0",
  badgeFeatured:
    "px-1.5 py-0.5 text-[10px] font-mono-retro font-semibold bg-amber-600 text-white shrink-0",
  desc: "text-[11px] leading-snug line-clamp-2 opacity-90",
  tags: "flex flex-wrap gap-1 pt-0.5",
  tag: "px-1.5 py-0.5 text-[10px] font-mono-retro bg-[#c0c0c0] text-black border border-[#808080]",
  tagSelected:
    "px-1.5 py-0.5 text-[10px] font-mono-retro bg-white/15 text-white border border-white/30",
} as const;
