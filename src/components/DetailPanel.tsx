import { useEffect } from 'react';
import type { Map as MapLibre } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';
import type { Pin, Ripple } from '../types';
import './cards.css';

type Props = { map: MapLibre | null; pins: Pin[]; ripples: Ripple[] };

export function DetailPanel({ map, pins, ripples }: Props) {
  const selectedId = useMapStore((s) => s.selectedId);
  const select = useMapStore((s) => s.select);
  const pin = pins.find((p) => p.id === selectedId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && select(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [select]);

  // make room for the panel so the selected pin stays visible
  useEffect(() => {
    if (!map) return;
    map.easeTo({
      padding: { left: 320, top: 0, bottom: 0, right: pin ? 360 : 0 },
      ...(pin && { center: pin.position }),
    });
  }, [map, pin]);

  if (!pin) return null;

  const partnerIds = new Set(
    ripples.flatMap((r) =>
      r.changemakerId === pin.id ? [r.artistId]
      : r.artistId === pin.id ? [r.changemakerId] : []),
  );
  const partners = pins.filter((p) => partnerIds.has(p.id));

  return (
    <aside className="detail-panel" aria-label={pin.name}>
      <button onClick={() => select(null)}>Close</button>
      <h2>{pin.name}</h2>
      {pin.imageUrl && <img src={pin.imageUrl} alt={pin.name} />}
      <p>{pin.city}, {pin.country}</p>
      <p>{pin.intro}</p>

      {pin.kind === 'changemaker' ? (
        <>
          <p>Founder: {pin.founder}</p>
          <p>SDGs: {pin.sdgs.join(', ')}</p>
          <p>Ripples: {pin.rippleCount}</p>
        </>
      ) : (
        <div className="gallery">
          {pin.gallery.map((src, i) => (
            <img key={src} src={src} alt={`Work ${i + 1} by ${pin.name}`} loading="lazy" />
          ))}
        </div>
      )}

      <h3>{pin.kind === 'changemaker' ? 'Connected artists' : 'In support of'}</h3>
      <ul>
        {partners.map((p) => (
          <li key={p.id}><button onClick={() => select(p.id)}>{p.name}</button></li>
        ))}
      </ul>

      {pin.website && <a href={pin.website} target="_blank" rel="noreferrer">Website</a>}{' '}
      {pin.instagram && <a href={pin.instagram} target="_blank" rel="noreferrer">Instagram</a>}
    </aside>
  );
}
