import type { Dish } from '../data/dishes';

/** Fisher-Yates shuffle */
function shuffle<T>(arr: readonly T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Pick `count` random items without replacement */
export function pickWheelDishes(pool: readonly Dish[], count: number): Dish[] {
  return shuffle(pool).slice(0, count);
}

/** Determine which dish the wheel landed on from final rotation angle */
export function pickWinner(dishes: readonly Dish[], angle: number): Dish {
  const normalized = ((angle % 360) + 360) % 360;
  const sliceDeg = 360 / dishes.length;
  const pointerPosition = (360 - normalized) % 360;
  const index = Math.floor(pointerPosition / sliceDeg);
  return dishes[index % dishes.length];
}

/** Generate random spin target: 5-7 rotations + random offset */
export function randomSpinTarget(): number {
  const baseSpins = 5 + Math.floor(Math.random() * 3);
  const baseDeg = baseSpins * 360;
  const offset = Math.random() * 360;
  return baseDeg + offset;
}
