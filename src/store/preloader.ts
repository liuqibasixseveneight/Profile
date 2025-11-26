import { create } from 'zustand';

type PreloaderState = {
  isComplete: boolean;
  setComplete: () => void;
  reset: () => void;
};

export const usePreloaderStore = create<PreloaderState>((set) => ({
  isComplete: false,
  setComplete: () => set({ isComplete: true }),
  reset: () => set({ isComplete: false }),
}));

export type { PreloaderState };
