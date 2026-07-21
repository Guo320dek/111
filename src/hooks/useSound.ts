import { useCallback, useRef } from 'react';
import { playTick, playGong, playMelody } from '../utils/audio';

export function useSound() {
  const enabled = useRef(true);

  const tick = useCallback(() => { if (enabled.current) playTick(); }, []);
  const gong = useCallback(() => { if (enabled.current) playGong(); }, []);
  const melody = useCallback(() => { if (enabled.current) playMelody(); }, []);

  return { tick, gong, melody };
}
