import { useEffect, useState } from 'react';
import { loadMapData } from './api/data';
import { Globe } from './components/Globe';
import { LeftPanel } from './components/LeftPanel';
import type { Pin, Ripple } from './types';

export default function App() {
  const [pins, setPins] = useState<Pin[]>([]);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    loadMapData().then((data) => {
      setPins(data.pins);
      setRipples(data.ripples);
    });
  }, []);

  return (
    <main className="app">
      <Globe pins={pins} ripples={ripples} />
      <LeftPanel pins={pins} />
    </main>
  );
}