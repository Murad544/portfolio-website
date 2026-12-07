import { create } from "zustand";

export interface ITerminalLine {
  id: string;
  type: "input" | "output" | "error" | "accent";
  text: string;
}

export interface ITerminalUiState {
  cwd: string;
  lines: ITerminalLine[];
  history: string[];
  historyIndex: number;
  appendLines: (lines: Omit<ITerminalLine, "id">[]) => void;
  pushHistory: (cmd: string) => void;
  setHistoryIndex: (idx: number) => void;
  setCwd: (cwd: string) => void;
  clearLines: () => void;
  reset: () => void;
}

function makeId() {
  return `line-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const INITIAL_LINES: ITerminalLine[] = [
  {
    id: "init-1",
    type: "accent",
    text: "Microsoft(R) Windows 98 / MURAD-OS Command Prompt [Version 98.26]",
  },
  {
    id: "init-2",
    type: "output",
    text: "(C) Copyright Murad Bayramov · murad-dev.com",
  },
  {
    id: "init-3",
    type: "output",
    text: "Type 'help' for available commands, 'neofetch' for system info, or 'open projects'.",
  },
];

export const useTerminalUiStore = create<ITerminalUiState>()((set) => ({
  cwd: "C:\\MURAD",
  lines: INITIAL_LINES,
  history: [],
  historyIndex: -1,

  appendLines: (newLines) =>
    set((state) => ({
      lines: [
        ...state.lines,
        ...newLines.map((l) => ({ ...l, id: makeId() })),
      ].slice(-300),
    })),

  pushHistory: (cmd) =>
    set((state) => ({
      history: [cmd, ...state.history.filter((c) => c !== cmd)].slice(0, 50),
      historyIndex: -1,
    })),

  setHistoryIndex: (historyIndex) => set({ historyIndex }),
  setCwd: (cwd) => set({ cwd }),
  clearLines: () => set({ lines: [] }),
  reset: () =>
    set({
      cwd: "C:\\MURAD",
      lines: INITIAL_LINES,
      history: [],
      historyIndex: -1,
    }),
}));
