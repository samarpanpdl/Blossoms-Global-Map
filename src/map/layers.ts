// map/layers.ts
import type { GeoJSONSource, Map } from 'maplibre-gl';
import type { Pin } from '../types';
import { addPinIcon } from './icons';

export function setupPins(map: Map) {
  if (map.getSource('pins')) return;
  addPinIcon(map, 'changemaker', '#3fd0c0', 'circle');
  addPinIcon(map, 'artist', '#ff9d2e', 'diamond');
  map.addSource('pins', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
  map.addLayer({
    id: 'pins',
    type: 'symbol',
    source: 'pins',
    layout: { 'icon-image': ['get', 'kind'], 'icon-allow-overlap': true },
  });
}

export function updatePins(map: Map, pins: Pin[]) {
  (map.getSource('pins') as GeoJSONSource).setData({
    type: 'FeatureCollection',
    features: pins.map((p) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: p.position },
      properties: { id: p.id, kind: p.kind },
    })),
  });
}