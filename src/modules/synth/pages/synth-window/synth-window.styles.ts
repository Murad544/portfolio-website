export const synthWindowStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] p-2 gap-2 text-black",
  deckScreen:
    "win98-sunken-dark bg-[#090d16] text-[#e2e8f0] p-2.5 flex flex-col gap-2",
  canvas: "w-full h-24 block bg-[#050810] border border-[#1e293b]",
  controlsBar:
    "win98-raised-sm p-2 bg-[#d4d0c8] flex flex-col gap-2",
  trackList:
    "win98-sunken bg-white p-1.5 flex-1 min-h-0 overflow-y-auto win98-scroll flex flex-col gap-1",
  trackRow:
    "w-full text-left px-2 py-1.5 text-xs flex items-center justify-between gap-2 cursor-pointer border border-transparent hover:bg-[#e8e6e0]",
  trackRowActive: "bg-[#000080] text-white hover:bg-[#000080]",
} as const;
