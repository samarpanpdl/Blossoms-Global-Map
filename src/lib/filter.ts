import type { Pin } from '../types';
import type { Filters, Layer } from '../store/useMapStore';
export function visiblePins(pins: Pin[], layers: Record<Layer, boolean>, f:
Filters) {
 const q = f.keyword.trim().toLowerCase();
 return pins.filter((p) => {
 const on = layers.ripples ||
 (p.kind === 'changemaker' ? layers.changemakers : layers.artists);
 if (!on) return false;
 if (f.continent && p.continent !== f.continent) return false;
 if (f.country && p.country !== f.country) return false;
 if (f.city && p.city !== f.city) return false;
 if (p.kind === 'changemaker' && f.sdgs.length &&
 !f.sdgs.some((s) => p.sdgs.includes(s))) return false;
 return !q || [p.name, p.intro, ...p.keywords].join(' ').toLowerCase().includes(q);
 });
}