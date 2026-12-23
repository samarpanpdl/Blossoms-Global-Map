import { useMapStore } from '../store/useMapStore';
import type { Pin } from '../types';

const unique = (values: string[]) => [...new Set(values)].sort();
const SDGS = Array.from({ length: 17 }, (_, i) => i + 1);

interface SelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <select className="field" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">All {label}</option>
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

export function Filters({ pins, kind }: { pins: Pin[]; kind: Pin['kind'] | null }) {
  const { filters, setFilters } = useMapStore();
  const { sdgs, continent, country, city, keyword } = filters;
  const hasFilters = Boolean(sdgs.length || continent || country || city || keyword);

  // Each location list is narrowed by the choice above it
  const ofKind = pins.filter((p) => p.kind === kind);
  const inContinent = ofKind.filter((p) => !continent || p.continent === continent);
  const inCountry = inContinent.filter((p) => !country || p.country === country);

  const toggleSdg = (n: number) =>
    setFilters({ sdgs: sdgs.includes(n) ? sdgs.filter((s) => s !== n) : [...sdgs, n] });

  return (
    <>
      {kind === 'changemaker' && (
        <details className="group">
          <summary>SDG GOALS {sdgs.length > 0 && `(${sdgs.length})`}</summary>
          <div className="sdg-grid">
            {SDGS.map((n) => (
              <label key={n}>
                <input type="checkbox" checked={sdgs.includes(n)} onChange={() => toggleSdg(n)} />
                {n}
              </label>
            ))}
          </div>
        </details>
      )}

      {kind && (
        <>
          <fieldset className="group">
            <legend>LOCATION</legend>
            <Select label="continents" value={continent}
              options={unique(ofKind.map((p) => p.continent))}
              onChange={(v) => setFilters({ continent: v, country: '', city: '' })} />
            <Select label="countries" value={country}
              options={unique(inContinent.map((p) => p.country))}
              onChange={(v) => setFilters({ country: v, city: '' })} />
            <Select label="cities" value={city}
              options={unique(inCountry.map((p) => p.city))}
              onChange={(v) => setFilters({ city: v })} />
          </fieldset>

          <label className="group">
            KEYWORD
            <input
              type="text"
              className="field"
              placeholder={kind === 'artist' ? 'art style or medium' : 'free text'}
              value={keyword}
              onChange={(e) => setFilters({ keyword: e.target.value })}
            />
          </label>
        </>
      )}

      {hasFilters && (
        <button
          type="button"
          className="clear"
          onClick={() => setFilters({ sdgs: [], continent: '', country: '', city: '', keyword: '' })}
        >
          Clear filters
        </button>
      )}
    </>
  );
}
