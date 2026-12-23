import { useEffect, useState } from 'react';
import type { Map as MapLibre } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';
import type { Pin } from '../types';
import './cards.css';

export function HoverCard({ map, pins }: { map: MapLibre | null; pins: Pin[] }) {
  const hoveredId = useMapStore((s) => s.hoveredId);
  const selectedId = useMapStore((s) => s.selectedId);
  const hover = useMapStore((s) => s.hover);
  const select = useMapStore((s) => s.select);
  const [shownId, setShownId] = useState<string | null>(null);
  const [, redraw] = useState(0);

  // open at once, close after 200 ms so the cursor can reach the card
  useEffect(() => {
    const t = setTimeout(() => setShownId(hoveredId), hoveredId ? 0 : 200);
    return () => clearTimeout(t);
  }, [hoveredId]);

  useEffect(() => {
    if (!map) return;
    const sub = map.on('move', () => redraw((n) => n + 1));
    return () => sub.unsubscribe();
  }, [map]);

  const pin = pins.find((p) => p.id === shownId);
  if (!map || !pin || pin.id === selectedId) return null;
  const { x, y } = map.project(pin.position);

  return (
    <div className="hover-card" style={{ left: x + 12, top: y }}
      onMouseEnter={() => hover(pin.id)} onMouseLeave={() => hover(null)}>
      {pin.imageUrl && <img src={pin.imageUrl} alt="" />}
      <h3>{pin.name}</h3>
      <p>{pin.city}, {pin.country}</p>
      <p>{pin.intro}</p>
      <p>Ripples: {pin.rippleCount}</p>
      <button onClick={() => select(pin.id)}>Learn more</button>
      <button disabled>Create a ripple</button>
    </div>
  );
}
