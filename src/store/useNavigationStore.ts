import { create } from 'zustand';
import type { PageId } from '../types';

interface NavigationState {
  currentPage: PageId;
  navigate: (page: PageId) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  currentPage: 'HOME',
  navigate: (page) => set({ currentPage: page }),
}));
