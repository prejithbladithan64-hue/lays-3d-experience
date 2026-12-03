import { useEffect, useState } from 'react';

export type QualityTier = 'high' | 'medium' | 'low';

export function useQualityTier(): {
  tier: QualityTier;
  dpr: [number, number];
  particleCount: number;
  isTouch: boolean;
} {
  const [isTouch, setIsTouch] = useState(false);
  const [tier, setTier] = useState<QualityTier>('high');

  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    setIsTouch(touch);

    const cores = navigator.hardwareConcurrency || 4;
    const width = window.innerWidth;

    if (width < 640 || cores <= 4) {
      setTier('medium');
    } else if (width < 400 && touch) {
      setTier('low');
    } else {
      setTier('high');
    }
  }, []);

  if (tier === 'low') {
    return { tier, dpr: [1, 1.25], particleCount: 28, isTouch };
  }
  if (tier === 'medium') {
    return { tier, dpr: [1, 1.5], particleCount: 56, isTouch };
  }
  return { tier, dpr: [1, 2], particleCount: 96, isTouch };
}
