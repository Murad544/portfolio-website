"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Win98Button } from "@/shared/components";
import { bootScreenStyles } from "./BootScreen.styles";

export interface IBootScreenProps {
  osName: string;
  version: string;
  domain: string;
  onComplete: () => void;
}

const BOOT_MESSAGES = [
  "AMIBIOS(C) 1998-2026 Murad Systems Inc.",
  "CPU: React 19 + TypeScript Engine @ 60FPS",
  "Memory Test: 65536K OK (Zustand + API Cache)",
  "Mounting C:\\MURAD\\PROJECTS -> brick.murad-dev.com [OK]",
  "Mounting C:\\MURAD\\PROJECTS -> scentology.az [OK]",
  "Mounting C:\\MURAD\\PROJECTS -> abb-bank.az [OK]",
  "Initializing Web Audio API Lo-Fi Synth Driver... [READY]",
  "Starting MURAD-OS Graphical Shell...",
];

export function BootScreen({
  osName,
  version,
  domain,
  onComplete,
}: IBootScreenProps) {
  const [step, setStep] = useState(1);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stepTimer = window.setInterval(() => {
      setStep((s) => {
        if (s >= BOOT_MESSAGES.length) {
          window.clearInterval(stepTimer);
          return s;
        }
        return s + 1;
      });
    }, 115);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1250);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onComplete]);

  useLayoutEffect(() => {
    if (fillRef.current) {
      const pct = Math.min(100, Math.round((step / BOOT_MESSAGES.length) * 100));
      fillRef.current.style.width = `${pct}%`;
    }
  }, [step]);

  return (
    <div
      role="status"
      aria-label="Booting MURAD-OS"
      onClick={onComplete}
      className={bootScreenStyles.overlay}
    >
      <div className="max-w-2xl space-y-1.5">
        <div className="text-[#38bdf8] text-sm sm:text-base font-bold mb-3">
          {osName} {version} — {domain}
        </div>
        {BOOT_MESSAGES.slice(0, step).map((line, i) => (
          <div key={i} className={bootScreenStyles.logLine}>
            <span className="text-[#22c55e] mr-2">&gt;</span>
            {line}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[220px]">
          <div className="text-[11px] text-[#94a3b8]">
            Loading Desktop Environment...
          </div>
          <div className={bootScreenStyles.progressTrack}>
            <div ref={fillRef} className={bootScreenStyles.progressFill} />
          </div>
        </div>
        <Win98Button
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
        >
          Skip Boot [ESC]
        </Win98Button>
      </div>
    </div>
  );
}
