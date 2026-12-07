export const projectsWindowStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] text-black p-2 gap-2",
  toolbar:
    "win98-raised-sm p-1.5 flex flex-wrap items-center justify-between gap-2",
  addressBar:
    "win98-sunken px-2 py-1 bg-white text-xs font-mono-retro flex items-center gap-2 flex-1 min-w-[200px]",
  searchInput:
    "win98-sunken px-2 py-1 bg-white text-xs w-full sm:w-44 outline-none focus:ring-1 focus:ring-[#000080]",
  splitPane:
    "flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2 overflow-hidden",
  listPane:
    "md:col-span-5 win98-sunken bg-white p-2 overflow-y-auto win98-scroll flex flex-col gap-2 min-h-[160px]",
  detailPane:
    "md:col-span-7 win98-sunken bg-[#faf9f5] p-3 overflow-y-auto win98-scroll flex flex-col gap-3 selectable-text",
  statusBar:
    "win98-sunken-dark !bg-[#c0c0c0] px-2 py-1 text-[11px] font-mono-retro flex items-center justify-between text-[#222]",
} as const;
