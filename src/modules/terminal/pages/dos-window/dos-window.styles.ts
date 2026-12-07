export const dosWindowStyles = {
  root: "flex flex-col h-full bg-[#c0c0c0] p-1.5 gap-1.5 min-w-0",
  quickBar: "flex flex-wrap items-center gap-1 shrink-0 min-w-0",
  screen:
    "win98-sunken-dark flex-1 min-h-0 bg-[#080b0e] text-[#d9e2ec] font-mono-retro text-xs p-3 overflow-y-auto win98-scroll selectable-text",
  inputRow: "flex items-center gap-1.5 pt-1",
  promptLabel: "text-[#22c55e] font-bold shrink-0",
  input:
    "flex-1 bg-transparent border-none outline-none text-[#f8fafc] font-mono-retro text-xs caret-[#22c55e]",
} as const;
