import { useEffect } from 'react';
import type { GeoJSONSource, Map as MapLibre } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';
import type { Pin, Ripple } from '../types';
import { arc } from './arcs';

export function usePartnerLines(map: MapLibre | null, visible: Pin[], ripples: Ripple[]) {
  const hoveredId = useMapStore((s) => s.hoveredId);
  const layers = useMapStore((s) => s.layers);
  const on = layers.changemakers && layers.artists && !layers.ripples;

  useEffect(() => {
    if (!map) return;
    if (!map.getSource('partners')) {
      map.addSource('partners', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer(
        { id: 'partners', type: 'line', source: 'partners',
          paint: { 'line-color': '#f5efe0', 'line-width': 1.5 } },
        map.getLayer('pins') ? 'pins' : undefined,
      );
    }
    const byId = new Map(visible.map((p) => [p.id, p]));
    const from = on && hoveredId ? byId.get(hoveredId) : undefined;
    const partnerIds = new Set(
      from ? ripples.flatMap((r) =>
        r.changemakerId === from.id ? [r.artistId]
        : r.artistId === from.id ? [r.changemakerId] : []) : [],
    );
    (map.getSource('partners') as GeoJSONSource).setData({
      type: 'FeatureCollection',
      features: [...partnerIds].flatMap((id) => {
        const to = byId.get(id);
        return from && to
          ? [{ type: 'Feature' as const, properties: {},
              geometry: { type: 'LineString' as const, coordinates: arc(from.position, to.position) } }]
          : [];
      }),
    });
  }, [map, visible, ripples, hoveredId, on]);
}
