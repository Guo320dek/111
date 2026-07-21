import { useState, useCallback, useRef } from 'react';
import type { Dish } from '../data/dishes';
import { dishes as dishPool } from '../data/dishes';
import { pickWheelDishes, randomSpinTarget, pickWinner } from '../utils/random';

/** Schedule ticks at progressively slowing intervals to simulate wheel clicks */
function scheduleTicks(onTick: () => void) {
  const tickTimings: number[] = [];
  // Fast ticks early, slowing down
  let t = 50;
  for (let i = 0; i < 30; i++) {
    tickTimings.push(t);
    t += 20 + i * 6; // progressively slower
    if (t > 3500) break;
  }
  const timers: ReturnType<typeof setTimeout>[] = [];
  tickTimings.forEach((delay) => {
    timers.push(setTimeout(onTick, delay));
  });
  // Cleanup
  setTimeout(() => timers.forEach(clearTimeout), 4000);
}

export function useWheel(onTick?: () => void) {
  const [wheelDishes, setWheelDishes] = useState<Dish[]>(() =>
    pickWheelDishes(dishPool, 10)
  );
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selected, setSelected] = useState<Dish | null>(null);
  const prevRotation = useRef(0);

  const spin = useCallback(() => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelected(null);

    const target = prevRotation.current + randomSpinTarget();
    prevRotation.current = target;
    setRotation(target);

    if (onTick) scheduleTicks(onTick);

    setTimeout(() => {
      setIsSpinning(false);
      const winner = pickWinner(wheelDishes, target);
      setSelected(winner);
    }, 4100);
  }, [isSpinning, wheelDishes, onTick]);

  const reset = useCallback(() => {
    prevRotation.current = 0;
    setRotation(0);
    setIsSpinning(false);
    setSelected(null);
    setWheelDishes(pickWheelDishes(dishPool, 10));
  }, []);

  return { wheelDishes, rotation, isSpinning, selected, spin, reset };
}
