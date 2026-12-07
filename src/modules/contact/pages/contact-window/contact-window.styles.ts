export const contactWindowStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] p-2 gap-2 text-black",
  headerCard:
    "win98-raised-sm p-2 bg-[#d4d0c8] flex flex-wrap items-center justify-between gap-2 text-xs",
  form: "win98-sunken bg-white p-3 flex-1 min-h-0 overflow-y-auto win98-scroll flex flex-col gap-2.5",
  label: "flex flex-col gap-1 text-xs font-medium",
  input:
    "win98-sunken px-2 py-1.5 bg-white text-xs outline-none focus:ring-1 focus:ring-[#000080]",
  textarea:
    "win98-sunken px-2 py-1.5 bg-white text-xs min-h-[110px] resize-y outline-none focus:ring-1 focus:ring-[#000080]",
} as const;
