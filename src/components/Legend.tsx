import { useMapStore } from '../store/useMapStore';
import { SDG_COLORS } from '../lib/sdg';
import './cards.css';

export function Legend() {
  const on = useMapStore((s) => s.layers.ripples);
  if (!on) return null;
  return (
    <div className="legend">
      <div>
        <span style={{ color: '#3fd0c0' }}>●</span> Changemaker{' '}
        <span style={{ color: '#ff9d2e' }}>◆</span> Artist{' '}
        <span>•</span> Supporter
      </div>
      <ul aria-label="SDG colours">
        {SDG_COLORS.map((color, i) => (
          <li key={color} style={{ borderColor: color }}>{i + 1}</li>
        ))}
      </ul>
    </div>
  );
}
