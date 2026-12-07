import { create } from "zustand";
import { LOFI_TRACKS } from "../constants/tracks";
import { lofiAudioEngine } from "../services/lofiAudioEngine";

export interface ISynthUiState {
  isPlaying: boolean;
  trackIndex: number;
  volume: number;
  warmthHz: number;
  vinylCrackle: boolean;
  currentStep: number;
  playTrack: (index?: number) => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  setWarmthHz: (hz: number) => void;
  toggleVinyl: () => void;
  setCurrentStep: (step: number) => void;
  reset: () => void;
}

const INITIAL_STATE = {
  isPlaying: false,
  trackIndex: 0,
  volume: 0.65,
  warmthHz: 2200,
  vinylCrackle: true,
  currentStep: 0,
};

export const useSynthUiStore = create<ISynthUiState>()((set, get) => {
  lofiAudioEngine.setStepListener((step) => {
    set({ currentStep: step });
  });

  return {
    ...INITIAL_STATE,

    playTrack: async (index) => {
      const targetIdx = typeof index === "number" ? index : get().trackIndex;
      set({ trackIndex: targetIdx, isPlaying: true });
      await lofiAudioEngine.play(targetIdx);
    },

    pause: () => {
      lofiAudioEngine.pause();
      set({ isPlaying: false });
    },

    togglePlay: async () => {
      if (get().isPlaying) {
        get().pause();
      } else {
        await get().playTrack();
      }
    },

    nextTrack: () => {
      const next = (get().trackIndex + 1) % LOFI_TRACKS.length;
      set({ trackIndex: next, currentStep: 0 });
      lofiAudioEngine.setTrack(next);
    },

    prevTrack: () => {
      const prev =
        (get().trackIndex - 1 + LOFI_TRACKS.length) % LOFI_TRACKS.length;
      set({ trackIndex: prev, currentStep: 0 });
      lofiAudioEngine.setTrack(prev);
    },

    setVolume: (volume) => {
      lofiAudioEngine.setVolume(volume);
      set({ volume });
    },

    setWarmthHz: (warmthHz) => {
      lofiAudioEngine.setWarmthHz(warmthHz);
      set({ warmthHz });
    },

    toggleVinyl: () => {
      const next = !get().vinylCrackle;
      lofiAudioEngine.setVinylEnabled(next);
      set({ vinylCrackle: next });
    },

    setCurrentStep: (currentStep) => set({ currentStep }),

    reset: () => {
      lofiAudioEngine.pause();
      set({ ...INITIAL_STATE });
    },
  };
});

export function useSynthActions() {
  const playTrack = useSynthUiStore((s) => s.playTrack);
  const pause = useSynthUiStore((s) => s.pause);
  const nextTrack = useSynthUiStore((s) => s.nextTrack);
  const togglePlay = useSynthUiStore((s) => s.togglePlay);
  return { playTrack, pause, nextTrack, togglePlay };
}
