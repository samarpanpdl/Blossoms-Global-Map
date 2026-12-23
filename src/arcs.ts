import { geoInterpolate } from 'd3-geo';
import type { LngLat } from '../types';

export function arc(a: LngLat, b: LngLat, steps = 32): LngLat[] {
  const at = geoInterpolate(a, b);
  const out: LngLat[] = [a];
  for (let i = 1; i <= steps; i++) {
    let [lng, lat] = at(i / steps);
    const prev = out[out.length - 1][0];
    while (lng - prev > 180) lng -= 360; // no jump at the date line
    while (lng - prev < -180) lng += 360;
    out.push([lng, lat]);
  }
  return out;
}
