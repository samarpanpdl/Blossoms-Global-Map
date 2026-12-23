import { describe, expect, it } from 'vitest';
import { loadMapData } from './data';

describe('loadMapData', () => {
  it('returns all the mock data', async () => {
    const { pins, ripples } = await loadMapData();
    expect(pins).toHaveLength(20);
    expect(ripples).toHaveLength(25);
  });

  it('links every ripple to real pins', async () => {
    const { pins, ripples } = await loadMapData();
    const kindOf = new Map(pins.map((p) => [p.id, p.kind]));
    for (const r of ripples) {
      expect(kindOf.get(r.changemakerId)).toBe('changemaker');
      expect(kindOf.get(r.artistId)).toBe('artist');
    }
  });
});