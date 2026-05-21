import { create } from 'zustand';
import type { UIState } from '@/types';

interface UIActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>((set, get) => ({
  sidebarOpen: true, theme: 'dark', isRTL: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setTheme: (theme) => { set({ theme }); if (typeof document !== 'undefined') { document.documentElement.classList.remove('light', 'dark'); document.documentElement.classList.add(theme); localStorage.setItem('pyfakhry-theme', theme); }},
  toggleTheme: () => { const current = get().theme; const next = current === 'dark' ? 'light' : 'dark'; set({ theme: next }); if (typeof document !== 'undefined') { document.documentElement.classList.remove('light', 'dark'); document.documentElement.classList.add(next); localStorage.setItem('pyfakhry-theme', next); }},
}));
