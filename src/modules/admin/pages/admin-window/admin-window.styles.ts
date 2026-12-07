export const adminWindowStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] p-2 gap-2 text-black",
  loginWrap:
    "flex-1 flex items-center justify-center p-4",
  loginBox:
    "win98-raised p-4 bg-[#c0c0c0] w-full max-w-sm flex flex-col gap-3",
  topBar:
    "win98-raised-sm p-2 bg-[#d4d0c8] flex flex-wrap items-center justify-between gap-2 shrink-0",
  input:
    "win98-sunken px-2 py-1.5 bg-white text-xs outline-none focus:ring-1 focus:ring-[#000080]",
} as const;
