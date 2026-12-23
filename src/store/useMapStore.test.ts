import { beforeEach, describe, expect, it } from 'vitest';
import { useMapStore } from './useMapStore';

const initial = useMapStore.getState();
const state = () => useMapStore.getState();

describe('useMapStore', () => {
  beforeEach(() => useMapStore.setState(initial, true));

  it('starts with everything off', () => {
    expect(state().layers).toEqual({ changemakers: false, artists: false, ripples: false });
    expect(state().showAllRipples).toBe(false);
    expect(state().selectedId).toBeNull();
  });

  it('toggles one layer without touching the others', () => {
    state().toggleLayer('artists');
    expect(state().layers).toEqual({ changemakers: false, artists: true, ripples: false });
    state().toggleLayer('artists');
    expect(state().layers.artists).toBe(false);
  });

  it('merges partial filters', () => {
    state().setFilters({ country: 'Kenya' });
    state().setFilters({ sdgs: [15] });
    expect(state().filters.country).toBe('Kenya');
    expect(state().filters.sdgs).toEqual([15]);
    expect(state().filters.keyword).toBe('');
  });

  it('tracks hover, selection and See the waves', () => {
    state().hover('c1');
    state().select('a1');
    state().setShowAllRipples(true);
    expect(state().hoveredId).toBe('c1');
    expect(state().selectedId).toBe('a1');
    expect(state().showAllRipples).toBe(true);
  });
});