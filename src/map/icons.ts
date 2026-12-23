// map/icons.ts
import type { Map } from 'maplibre-gl';

export function addPinIcon(map: Map, name: string, color: string, shape: 'circle' | 'diamond') {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  g.fillStyle = color;
  g.beginPath();
  if (shape === 'circle') g.arc(16, 16, 10, 0, Math.PI * 2);
  else { g.moveTo(16, 3); g.lineTo(29, 16); g.lineTo(16, 29); g.lineTo(3, 16); }
  g.fill();
  map.addImage(name, g.getImageData(0, 0, 32, 32), { pixelRatio: 2 });
}