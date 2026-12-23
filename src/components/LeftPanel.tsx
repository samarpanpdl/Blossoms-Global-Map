import { useState } from 'react';
import { useMapStore, type Layer } from '../store/useMapStore';
import type { Pin } from '../types';
import { Filters } from './Filters';
import './LeftPanel.css';

const LAYERS: { id: Layer; label: string; color: string }[] = [
  { id: 'changemakers', label: 'Changemakers', color: '#1f8f83' },
  { id: 'artists', label: 'Artists', color: '#d9731a' },
  { id: 'ripples', label: 'Ripples', color: '#7a1f2b' },
];

export function LeftPanel({ pins }: { pins: Pin[] }) {
  const [search, setSearch] = useState(''); // wired to results in Step 7
  const { layers, toggleLayer, showAllRipples, setShowAllRipples } = useMapStore();

  // Filters show only when exactly one pin layer is on, as in the mockups
  const activeKind =
    layers.changemakers && !layers.artists ? 'changemaker'
    : layers.artists && !layers.changemakers ? 'artist'
    : null;

  return (
    <aside className="panel" aria-label="Map controls">
      <h1>Explore the Map</h1>

      <input
        type="search"
        className="field"
        placeholder="Search…"
        aria-label="Search the map"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {LAYERS.map(({ id, label, color }) => (
        <button
          key={id}
          type="button"
          className="toggle"
          aria-pressed={layers[id]}
          onClick={() => toggleLayer(id)}
        >
          <span className="dot" style={{ borderColor: color }} />
          {label}
        </button>
      ))}

      {layers.ripples && (
        <div className="waves">
          <span>default</span>
          <button
            type="button"
            role="switch"
            className="switch"
            aria-checked={showAllRipples}
            aria-label="See the waves"
            onClick={() => setShowAllRipples(!showAllRipples)}
          />
          <span>See the waves</span>
        </div>
      )}

      <hr />

      <Filters pins={pins} kind={activeKind} />
    </aside>
  );
}
