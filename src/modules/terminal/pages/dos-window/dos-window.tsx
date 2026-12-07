"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { usePortfolioData } from "@/modules/portfolio";
import { useSynthActions } from "@/modules/synth";
import { useWindowManagerStore } from "@/modules/window-manager";
import { Win98Button } from "@/shared/components";
import { cn } from "@/shared/utils";
import {
  useTerminalUiStore,
  type ITerminalLine,
} from "../../stores/terminalUi.store";
import { DOS_COMMANDS_LIST, executeDosCommand } from "../../utils/dosCommands";
import { dosWindowStyles } from "./dos-window.styles";

const QUICK_COMMANDS = [
  "help",
  "neofetch",
  "projects",
  "skills",
  "ping brick.murad-dev.com",
  "synth play",
  "cls",
];

function getLineClass(type: ITerminalLine["type"]) {
  switch (type) {
    case "input":
      return "text-[#94a3b8]";
    case "error":
      return "text-[#f87171]";
    case "accent":
      return "text-[#38bdf8] font-semibold";
    default:
      return "text-[#e2e8f0]";
  }
}

export function DosWindow() {
  const { portfolio } = usePortfolioData();
  const openWindow = useWindowManagerStore((s) => s.openWindow);
  const closeWindow = useWindowManagerStore((s) => s.closeWindow);
  const { playTrack, pause, nextTrack } = useSynthActions();

  const cwd = useTerminalUiStore((s) => s.cwd);
  const lines = useTerminalUiStore((s) => s.lines);
  const history = useTerminalUiStore((s) => s.history);
  const historyIndex = useTerminalUiStore((s) => s.historyIndex);
  const appendLines = useTerminalUiStore((s) => s.appendLines);
  const pushHistory = useTerminalUiStore((s) => s.pushHistory);
  const setHistoryIndex = useTerminalUiStore((s) => s.setHistoryIndex);
  const setCwd = useTerminalUiStore((s) => s.setCwd);
  const clearLines = useTerminalUiStore((s) => s.clearLines);

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const promptLine = { type: "input" as const, text: `${cwd}> ${raw}` };
    if (!trimmed) {
      appendLines([promptLine]);
      return;
    }
    pushHistory(trimmed);
    const result = executeDosCommand(trimmed, {
      cwd,
      portfolio,
      setCwd,
      openWindow,
      closeSelf: () => closeWindow("terminal"),
      clearLines,
      controlSynth: (action) => {
        if (action === "play") {
          void playTrack();
          return "Lo-Fi Synth Deck: PLAYING";
        }
        if (action === "pause") {
          pause();
          return "Lo-Fi Synth Deck: PAUSED";
        }
        nextTrack();
        return "Lo-Fi Synth Deck: NEXT TRACK";
      },
    });
    if (trimmed.toLowerCase() !== "cls" && trimmed.toLowerCase() !== "clear") {
      appendLines([promptLine, ...result]);
    }
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const cmd = input;
      setInput("");
      runCommand(cmd);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] || "");
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIndex - 1;
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] || "");
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const lower = input.trim().toLowerCase();
      if (!lower) return;
      const match = DOS_COMMANDS_LIST.find((c) => c.startsWith(lower));
      if (match) setInput(match);
    }
  };

  return (
    <div className={dosWindowStyles.root}>
      <div className={dosWindowStyles.quickBar}>
        {QUICK_COMMANDS.map((cmd) => (
          <Win98Button
            key={cmd}
            size="sm"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
          >
            {cmd}
          </Win98Button>
        ))}
      </div>

      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className={dosWindowStyles.screen}
      >
        <div className="space-y-0.5 whitespace-pre-wrap break-words leading-relaxed">
          {lines.map((line) => (
            <div key={line.id} className={getLineClass(line.type)}>
              {line.text || "\u00A0"}
            </div>
          ))}
        </div>

        <div className={dosWindowStyles.inputRow}>
          <span className={dosWindowStyles.promptLabel}>{cwd}&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="MS-DOS command input"
            placeholder="type command..."
            className={cn(dosWindowStyles.input)}
          />
        </div>
      </div>
    </div>
  );
}
