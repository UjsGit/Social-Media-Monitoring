import { create } from 'zustand';

export type ViewMode = 'table' | 'cards' | 'hierarchy' | 'map' | 'timeline' | 'media';

export interface FilterState {
  keyword: string;
  hashtags: string[];
  sources: string[];
  dateRange: { start: Date | null; end: Date | null };
  sentiment: string | null;
  mediaType: string | null;
  location: string | null;
}

export interface DashboardState {
  // Navigation & View
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // Filter State
  filters: FilterState;
  setFilter: (key: keyof FilterState, value: any) => void;
  resetFilters: () => void;
  
  // Selection / Drill-down
  selectedItemId: string | null;
  setSelectedItemId: (id: string | null) => void;
  
  // System Status
  status: 'live' | 'paused' | 'error' | 'syncing';
  setStatus: (status: DashboardState['status']) => void;
}

const defaultFilters: FilterState = {
  keyword: '',
  hashtags: [],
  sources: [],
  dateRange: { start: null, end: null },
  sentiment: null,
  mediaType: null,
  location: null,
};

export const useDashboardStore = create<DashboardState>((set) => ({
  viewMode: 'table',
  setViewMode: (mode) => set({ viewMode: mode }),
  
  filters: defaultFilters,
  setFilter: (key, value) => 
    set((state) => ({ 
      filters: { ...state.filters, [key]: value } 
    })),
  resetFilters: () => set({ filters: defaultFilters }),
  
  selectedItemId: null,
  setSelectedItemId: (id) => set({ selectedItemId: id }),
  
  status: 'live',
  setStatus: (status) => set({ status }),
}));
