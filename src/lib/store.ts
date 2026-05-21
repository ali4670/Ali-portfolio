import { create } from "zustand";

interface AppState {
  mouse: { x: number; y: number; lerpX: number; lerpY: number };
  scroll: { y: number; velocity: number };
  isShattered: boolean;
  shatterPosition: { x: number; y: number };
  setMouse: (mouse: { x: number; y: number }) => void;
  updateLerpMouse: () => void;
  setScroll: (scroll: { y: number; velocity: number }) => void;
  setShattered: (val: boolean, pos?: { x: number; y: number }) => void;
}

const LERP_FACTOR = 0.1;

export const useStore = create<AppState>((set, get) => ({
  mouse: { x: 0, y: 0, lerpX: 0, lerpY: 0 },
  scroll: { y: 0, velocity: 0 },
  isShattered: false,
  shatterPosition: { x: 0, y: 0 },

  setMouse: (mouse) =>
    set((state) => ({
      mouse: { ...state.mouse, x: mouse.x, y: mouse.y },
    })),

  updateLerpMouse: () => {
    const { x, y, lerpX, lerpY } = get().mouse;
    set((state) => ({
      mouse: {
        ...state.mouse,
        lerpX: lerpX + (x - lerpX) * LERP_FACTOR,
        lerpY: lerpY + (y - lerpY) * LERP_FACTOR,
      },
    }));
  },

  setScroll: (scroll) => set({ scroll }),
  setShattered: (val, pos) =>
    set({
      isShattered: val,
      shatterPosition: pos || { x: 0, y: 0 },
    }),
}));
