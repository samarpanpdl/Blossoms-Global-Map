import { create } from 'zustand';

export type Layer = 'changemakers' | 'artists' | 'ripples';

export interface Filters {
  sdgs: number[];
  continent: string;
  country: string;
  city: string;
  keyword: string;
}

const emptyFilters: Filters = { sdgs: [], continent: '', country: '', city: '', keyword: '' };

interface MapState {
  layers: Record<Layer, boolean>;
  showAllRipples: boolean; // 'See the waves'
  filters: Filters;
  hoveredId: string | null;
  selectedId: string | null;
  toggleLayer: (l: Layer) => void;
  setShowAllRipples: (v: boolean) => void;
  setFilters: (f: Partial<Filters>) => void;
  hover: (id: string | null) => void;
  select: (id: string | null) => void;
}

export const useMapStore = create<MapState>()((set) => ({
  layers: { changemakers: false, artists: false, ripples: false },
  showAllRipples: false,
  filters: emptyFilters,
  hoveredId: null,
  selectedId: null,
  toggleLayer: (l) => set((s) => ({ layers: { ...s.layers, [l]: !s.layers[l] } })),
  setShowAllRipples: (showAllRipples) => set({ showAllRipples }),
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  hover: (hoveredId) => set({ hoveredId }),
  select: (selectedId) => set({ selectedId }),
}));