"use client";

import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { Win98Button } from "@/shared/components";
import { cn } from "@/shared/utils";
import { LOFI_TRACKS } from "../../constants/tracks";
import { lofiAudioEngine } from "../../services/lofiAudioEngine";
import { useSynthUiStore } from "../../stores/synthUi.store";
import { synthWindowStyles } from "./synth-window.styles";

export function SynthWindow() {
  const isPlaying = useSynthUiStore((s) => s.isPlaying);
  const trackIndex = useSynthUiStore((s) => s.trackIndex);
  const volume = useSynthUiStore((s) => s.volume);
  const warmthHz = useSynthUiStore((s) => s.warmthHz);
  const vinylCrackle = useSynthUiStore((s) => s.vinylCrackle);
  const currentStep = useSynthUiStore((s) => s.currentStep);

  const togglePlay = useSynthUiStore((s) => s.togglePlay);
  const playTrack = useSynthUiStore((s) => s.playTrack);
  const nextTrack = useSynthUiStore((s) => s.nextTrack);
  const prevTrack = useSynthUiStore((s) => s.prevTrack);
  const setVolume = useSynthUiStore((s) => s.setVolume);
  const setWarmthHz = useSynthUiStore((s) => s.setWarmthHz);
  const toggleVinyl = useSynthUiStore((s) => s.toggleVinyl);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const track = LOFI_TRACKS[trackIndex] || LOFI_TRACKS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const buffer = new Uint8Array(64);
    let rafId = 0;

    const renderFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#060913";
      ctx.fillRect(0, 0, w, h);

      // Subtle CRT grid lines
      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1;
      for (let y = 16; y < h; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const active = lofiAudioEngine.getFrequencyData(buffer);
      const bars = 28;
      const gap = 3;
      const barW = (w - gap * (bars + 1)) / bars;

      for (let i = 0; i < bars; i++) {
        const val = active ? buffer[i] / 255 : 0.08 + Math.sin(i * 0.5) * 0.04;
        const barH = Math.max(4, val * (h - 14));
        const x = gap + i * (barW + gap);
        const y = h - barH - 4;

        ctx.fillStyle = active ? track.accentHex : "#334155";
        ctx.fillRect(x, y, barW, barH);

        // Peak pixel cap
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(x, Math.max(2, y - 3), barW, 2);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [track.accentHex]);

  return (
    <div className={synthWindowStyles.root}>
      <div className={synthWindowStyles.deckScreen}>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-bold font-mono-retro text-[#38bdf8] truncate">
              {track.title}
            </div>
            <div className="text-[10px] font-mono-retro text-[#94a3b8] truncate">
              {track.subtitle}
            </div>
          </div>
          <div className="text-right font-mono-retro shrink-0">
            <div className="text-xs font-bold text-[#22c55e]">
              {track.bpm} BPM
            </div>
            <div className="text-[10px] text-[#94a3b8]">
              {isPlaying ? "SYNTH: ON" : "STANDBY"}
            </div>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={360}
          height={96}
          className={synthWindowStyles.canvas}
        />

        {/* 16-Step Sequencer LED Strip */}
        <div className="grid grid-cols-16 gap-1 pt-0.5">
          {Array.from({ length: 16 }).map((_, idx) => {
            const active = isPlaying && currentStep === idx;
            return (
              <div
                key={idx}
                className={cn(
                  "h-1.5 border border-[#1e293b]",
                  active ? "bg-[#22c55e]" : "bg-[#111827]",
                )}
              />
            );
          })}
        </div>
      </div>

      <div className={synthWindowStyles.controlsBar}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <Win98Button
              size="sm"
              aria-label="Previous track"
              onClick={prevTrack}
            >
              <SkipBack className="w-3.5 h-3.5" />
            </Win98Button>
            <Win98Button
              size="sm"
              primary
              aria-label={isPlaying ? "Pause synth" : "Play synth"}
              onClick={() => void togglePlay()}
              className="min-w-[76px]"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Play
                </>
              )}
            </Win98Button>
            <Win98Button size="sm" aria-label="Next track" onClick={nextTrack}>
              <SkipForward className="w-3.5 h-3.5" />
            </Win98Button>
          </div>

          <Win98Button
            size="sm"
            active={vinylCrackle}
            onClick={toggleVinyl}
            title="Toggle subtle vinyl dust crackle"
          >
            Vinyl: {vinylCrackle ? "ON" : "OFF"}
          </Win98Button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <label className="flex flex-col gap-1 text-[11px] font-mono-retro">
            <span className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <Volume2 className="w-3 h-3" /> Volume
              </span>
              <span>{Math.round(volume * 100)}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="accent-[#000080] cursor-pointer"
            />
          </label>

          <label className="flex flex-col gap-1 text-[11px] font-mono-retro">
            <span className="flex items-center justify-between">
              <span>LP Filter</span>
              <span>{warmthHz} Hz</span>
            </span>
            <input
              type="range"
              min={600}
              max={6000}
              step={100}
              value={warmthHz}
              onChange={(e) => setWarmthHz(Number(e.target.value))}
              className="accent-[#000080] cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className={synthWindowStyles.trackList}>
        {LOFI_TRACKS.map((t) => {
          const active = t.id === trackIndex;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => void playTrack(t.id)}
              className={cn(
                synthWindowStyles.trackRow,
                active && synthWindowStyles.trackRowActive,
              )}
            >
              <span className="truncate font-medium">
                {active && isPlaying ? "▶ " : ""}
                {t.title}
              </span>
              <span className="font-mono-retro text-[10px] opacity-80 shrink-0">
                {t.bpm} BPM
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
