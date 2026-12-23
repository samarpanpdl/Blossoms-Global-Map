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

/** Closed line of three arcs, continuous across the date line. */
export function triangle(a: LngLat, b: LngLat, c: LngLat, steps = 32): LngLat[] {
  const out: LngLat[] = [a];
  for (const [from, to] of [[a, b], [b, c], [c, a]]) {
    for (const [rawLng, lat] of arc(from, to, steps).slice(1)) {
      let lng = rawLng;
      const prev = out[out.length - 1][0];
      while (lng - prev > 180) lng -= 360;
      while (lng - prev < -180) lng += 360;
      out.push([lng, lat]);
    }
  }
  return out;
}
