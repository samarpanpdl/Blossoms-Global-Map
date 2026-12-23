import { describe, it, expect } from 'vitest';
import { visiblePins } from './filter';
import type { Pin } from '../types';
import type { Filters } from '../store/useMapStore';

const base = {
  intro: '', position: [0, 0] as [number, number], keywords: [], rippleCount: 0,
};
const pins: Pin[] = [
  { ...base, id: 'c1', kind: 'changemaker', name: 'Ana', intro: 'Trees',
    founder: 'A', sdgs: [5, 13], continent: 'Africa', country: 'Kenya', city: 'Nairobi' },
  { ...base, id: 'a1', kind: 'artist', name: 'Bo', gallery: [],
    continent: 'Asia', country: 'India', city: 'Jaipur' },
];

const none: Filters = { sdgs: [], continent: '', country: '', city: '', keyword: '' };
const all = { changemakers: true, artists: true, ripples: false };
const ids = (f: Partial<Filters> = {}, layers = all) =>
  visiblePins(pins, layers, { ...none, ...f }).map((p) => p.id);

describe('visiblePins', () => {
  it('respects layers', () => {
    expect(ids({}, { ...all, artists: false })).toEqual(['c1']);
    expect(ids({}, { changemakers: false, artists: false, ripples: true })).toEqual(['c1', 'a1']);
  });
  it('filters by location', () => {
    expect(ids({ continent: 'Asia' })).toEqual(['a1']);
    expect(ids({ country: 'Kenya' })).toEqual(['c1']);
    expect(ids({ city: 'Jaipur' })).toEqual(['a1']);
  });
  it('applies SDGs to Changemakers only', () => {
    expect(ids({ sdgs: [1, 5] })).toEqual(['c1', 'a1']);
    expect(ids({ sdgs: [1] })).toEqual(['a1']);
  });
  it('matches keywords without joining fields', () => {
    expect(ids({ keyword: ' TREES ' })).toEqual(['c1']);
    expect(ids({ keyword: 'nat' })).toEqual([]);
  });
  it('combines filters', () => {
    expect(ids({ continent: 'Africa', sdgs: [13], keyword: 'ana' })).toEqual(['c1']);
  });
});