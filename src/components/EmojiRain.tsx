import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  delay: number;
  size: number;
  rotation: number;
}

interface Props {
  emoji: string;
  active: boolean;
}

export default function EmojiRain({ emoji, active }: Props) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (active) {
      setParticles(
        Array.from({ length: 15 }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 1.5,
          size: 16 + Math.random() * 24,
          rotation: Math.random() * 360,
        }))
      );
    } else {
      setParticles([]);
    }
  }, [active, emoji]);

  return (
    <AnimatePresence>
      {active &&
        particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: -60, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
            animate={{ y: '110vh', opacity: 0, rotate: p.rotation }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: p.delay,
              ease: 'easeIn',
            }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              fontSize: `${p.size}px`,
              pointerEvents: 'none',
              zIndex: 100,
            }}
          >
            {emoji}
          </motion.div>
        ))}
    </AnimatePresence>
  );
}
