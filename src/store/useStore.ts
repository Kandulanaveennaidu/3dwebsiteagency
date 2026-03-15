import { create } from 'zustand';

interface AppState {
  isLoaded: boolean;
  setLoaded: (loaded: boolean) => void;
  activeSection: number;
  setActiveSection: (section: number) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
}

export const useStore = create<AppState>((set) => ({
  isLoaded: false,
  setLoaded: (loaded) => set({ isLoaded: loaded }),
  activeSection: 0,
  setActiveSection: (section) => set({ activeSection: section }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
