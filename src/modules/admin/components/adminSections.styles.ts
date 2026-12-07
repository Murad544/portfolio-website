export const adminSectionStyles = {
  section: "flex flex-col gap-3",
  card: "win98-sunken bg-white p-3 flex flex-col gap-2.5",
  fieldGrid: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
  label: "flex flex-col gap-1 text-xs font-medium text-[#111]",
  input:
    "win98-sunken px-2 py-1 bg-white text-xs outline-none focus:ring-1 focus:ring-[#000080]",
  textarea:
    "win98-sunken px-2 py-1 bg-white text-xs min-h-[76px] resize-y outline-none focus:ring-1 focus:ring-[#000080]",
  select:
    "win98-sunken px-2 py-1 bg-white text-xs outline-none focus:ring-1 focus:ring-[#000080]",
  listRow:
    "win98-raised-sm p-2 bg-[#f1efe9] flex flex-wrap items-center justify-between gap-2",
} as const;
