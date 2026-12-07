export const displayPropertiesStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] p-3 gap-3 text-black",
  monitorBox:
    "win98-raised-sm bg-[#d4d0c8] p-3 flex items-center justify-center",
  monitorScreen:
    "w-48 h-28 border-4 border-[#333] p-2 flex flex-col justify-between shadow-inner",
  miniWin: "win98-raised bg-[#c0c0c0] w-28 h-16 p-0.5 flex flex-col",
  miniTitle: "h-2.5 win98-title-active",
  list: "win98-sunken bg-white p-1.5 flex-1 min-h-0 overflow-y-auto win98-scroll flex flex-col gap-1",
  row: "w-full px-2 py-1.5 text-left text-xs flex items-center justify-between gap-2 cursor-pointer hover:bg-[#e8e6e0]",
  rowActive: "bg-[#000080] text-white hover:bg-[#000080]",
} as const;
