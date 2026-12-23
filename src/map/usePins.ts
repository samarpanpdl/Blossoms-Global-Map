import { useEffect } from 'react';
import type { Map } from 'maplibre-gl';
import { useMapStore } from '../store/useMapStore';
import type { Pin } from '../types';
import { setupPins, updatePins } from './layers';

export function usePins(map: Map | null, pins: Pin[]) {
  const layers = useMapStore((s) => s.layers);

  useEffect(() => {
    if (!map) return;
    setupPins(map);
    const visible = pins.filter((p) =>
      layers.ripples ||
      (p.kind === 'changemaker' ? layers.changemakers : layers.artists),
    );
    updatePins(map, visible);
    console.log('visible pins:', visible.length);
  }, [map, pins, layers]);
}