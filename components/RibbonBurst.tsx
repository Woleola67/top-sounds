'use client';

import { useEffect, useState } from 'react';

interface Ribbon {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  drift: number;
  rotate: number;
  width: number;
}

const COLORS = ['#1DB954', '#1ed760', '#ffffff', '#a7f3b8', '#0d0d0d'];

function makeRibbons(count: number): Ribbon[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: COLORS[i % COLORS.length],
    delay: Math.random() * 0.5,
    duration: 2.4 + Math.random() * 1.4,
    drift: (Math.random() - 0.5) * 240,
    rotate: 360 + Math.random() * 360,
    width: 6 + Math.random() * 6,
  }));
}

/** A one-shot confetti-ribbon burst that plays once on mount, then removes itself. */
export default function RibbonBurst() {
  const [ribbons, setRibbons] = useState<Ribbon[] | null>(null);

  useEffect(() => {
    setRibbons(makeRibbons(40));
    const timeout = setTimeout(() => setRibbons(null), 4200);
    return () => clearTimeout(timeout);
  }, []);

  if (!ribbons) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {ribbons.map((r) => (
        <span
          key={r.id}
          className="absolute top-[-10vh] block rounded-sm"
          style={
            {
              left: `${r.left}%`,
              width: `${r.width}px`,
              height: `${r.width * 3}px`,
              backgroundColor: r.color,
              animation: `ribbon-fall ${r.duration}s ease-in ${r.delay}s forwards`,
              '--drift': `${r.drift}px`,
              '--rotate': `${r.rotate}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
