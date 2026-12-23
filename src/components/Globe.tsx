import { useEffect, useMemo, useRef, useState } from 'react';
import { Map as MapLibre, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useMapStore } from '../store/useMapStore';
import { setupPins, updatePins } from '../map/layers';
import { usePinEvents } from '../map/usePinEvents';
import { usePartnerLines } from '../map/usePartnerLines';
import { useRippleLayer } from '../map/useRippleLayer';
import { Legend } from './Legend';
import { visiblePins } from '../lib/filter';
import { HoverCard } from './HoverCard';
import { DetailPanel } from './DetailPanel';
import type { Pin, Ripple } from '../types';

setWorkerUrl(workerUrl);

export function Globe({ pins, ripples }: { pins: Pin[]; ripples: Ripple[] }) {
  const container = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<MapLibre | null>(null);
  const layers = useMapStore((s) => s.layers);
  const filters = useMapStore((s) => s.filters);

  const visible = useMemo(
    () => visiblePins(pins, layers, filters),
    [pins, layers, filters],
  );

  useEffect(() => {
    const m = new MapLibre({
      container: container.current!,
      style: 'https://tiles.openfreemap.org/styles/dark',
      center: [20, 10],
      zoom: 1.8,
    });
    m.on('style.load', () => m.setProjection({ type: 'globe' }));
    m.on('load', () => {
      m.setPadding({ left: 320, top: 0, right: 0, bottom: 0 }); // sits right of centre
      setMap(m);
    });
    return () => {
      setMap(null);
      m.remove();
    };
  }, []);

  useEffect(() => {
    if (!map) return;
    setupPins(map);
    updatePins(map, visible);
  }, [map, visible]);

  usePinEvents(map);
  usePartnerLines(map, visible, ripples); // keep below the pins effect
  useRippleLayer(map, visible, ripples);

  return (
    <>
      <div ref={container} style={{ position: 'absolute', inset: 0 }} />
      <Legend />
      <HoverCard map={map} pins={visible} />
      <DetailPanel map={map} pins={pins} ripples={ripples} />
    </>
  );
}
