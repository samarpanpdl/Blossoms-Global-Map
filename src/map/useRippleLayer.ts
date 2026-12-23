import { useEffect } from 'react';
import type { GeoJSONSource, Map as MapLibre } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';
import { shownRipples } from '../lib/ripples';
import { SDG_COLORS } from '../lib/sdg';
import type { Pin, Ripple } from '../types';
import { triangle } from './arcs';
import { addPinIcon } from './icons';

const empty = () => ({ type: 'FeatureCollection' as const, features: [] });

function setup(map: MapLibre) {
  if (map.getSource('ripples')) return;
  addPinIcon(map, 'supporter', '#f5efe0', 'circle');
  map.addSource('ripples', { type: 'geojson', data: empty() });
  map.addSource('supporters', { type: 'geojson', data: empty() });
  map.addLayer({ id: 'ripples', type: 'line', source: 'ripples',
    paint: { 'line-color': ['get', 'color'], 'line-width': 1.5 } }, 'pins');
  map.addLayer({ id: 'supporters', type: 'symbol', source: 'supporters',
    layout: { 'icon-image': 'supporter', 'icon-size': 0.6, 'icon-allow-overlap': true } }, 'pins');
}

export function useRippleLayer(map: MapLibre | null, visible: Pin[], ripples: Ripple[]) {
  const on = useMapStore((s) => s.layers.ripples);
  const showAll = useMapStore((s) => s.showAllRipples);
  const focus = useMapStore((s) => s.hoveredId ?? s.selectedId);

  useEffect(() => {
    if (!map) return;
    setup(map);
    const byId = new Map(visible.map((p) => [p.id, p]));
    const shown = shownRipples(ripples, visible, on, showAll, focus);

    (map.getSource('ripples') as GeoJSONSource).setData({
      type: 'FeatureCollection',
      features: shown.map((r) => ({
        type: 'Feature',
        properties: { color: SDG_COLORS[r.sdg - 1] },
        geometry: { type: 'LineString', coordinates: triangle(
          byId.get(r.changemakerId)!.position,
          byId.get(r.artistId)!.position,
          r.supporterPosition) },
      })),
    });
    (map.getSource('supporters') as GeoJSONSource).setData({
      type: 'FeatureCollection',
      features: shown.map((r) => ({
        type: 'Feature', properties: {},
        geometry: { type: 'Point', coordinates: r.supporterPosition },
      })),
    });
    map.setPaintProperty('ripples', 'line-opacity', showAll ? 0.6 : 1);
  }, [map, visible, ripples, on, showAll, focus]);
}
