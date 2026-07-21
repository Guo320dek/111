import { useState, useCallback, useRef } from 'react';
import type { Dish } from '../data/dishes';
import { dishes as dishPool } from '../data/dishes';
import { pickWheelDishes, randomSpinTarget, pickWinner } from '../utils/random';

export function useWheel() {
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

    setTimeout(() => {
      setIsSpinning(false);
      const winner = pickWinner(wheelDishes, target);
      setSelected(winner);
    }, 4100);
  }, [isSpinning, wheelDishes]);

  const reset = useCallback(() => {
    prevRotation.current = 0;
    setRotation(0);
    setIsSpinning(false);
    setSelected(null);
    setWheelDishes(pickWheelDishes(dishPool, 10));
  }, []);

  return { wheelDishes, rotation, isSpinning, selected, spin, reset };
}
