import type { Pin, Ripple } from '../types';

export function shownRipples(
  ripples: Ripple[], visible: Pin[], on: boolean, showAll: boolean, focus: string | null,
) {
  if (!on) return [];
  const ids = new Set(visible.map((p) => p.id));
  return ripples.filter((r) =>
    ids.has(r.changemakerId) && ids.has(r.artistId) &&
    (showAll || r.changemakerId === focus || r.artistId === focus));
}
