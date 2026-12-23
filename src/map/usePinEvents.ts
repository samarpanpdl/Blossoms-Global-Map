import { useEffect } from 'react';
import type { Map as MapLibre, MapLayerMouseEvent } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';

export function usePinEvents(map: MapLibre | null) {
  useEffect(() => {
    if (!map) return;
    const { hover, select } = useMapStore.getState();
    const subs = [
      map.on('mousemove', 'pins', (e: MapLayerMouseEvent) => {
        map.getCanvas().style.cursor = 'pointer';
        hover(e.features?.[0]?.properties.id ?? null);
      }),
      map.on('mouseleave', 'pins', () => {
        map.getCanvas().style.cursor = '';
        hover(null);
      }),
      map.on('click', 'pins', (e: MapLayerMouseEvent) =>
        select(e.features?.[0]?.properties.id ?? null)),
    ];
    return () => subs.forEach((s) => s.unsubscribe());
  }, [map]);
}
