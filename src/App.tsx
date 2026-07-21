import { AnimatePresence, motion } from 'framer-motion';
import { useMemo } from 'react';
import { useWheel } from './hooks/useWheel';
import { useSound } from './hooks/useSound';
import WheelStage from './components/WheelStage';
import RevealStage from './components/RevealStage';
import './App.css';

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{
            y: ['0vh', '100vh'],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `-${p.size}px`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `rgba(255, 215, 0, ${0.3 + Math.random() * 0.3})`,
            boxShadow: `0 0 ${p.size * 2}px rgba(255, 215, 0, 0.4)`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const { tick, gong, melody } = useSound();
  const { wheelDishes, rotation, isSpinning, selected, spin, reset } = useWheel(tick);

  const handleSpin = () => {
    spin();
  };

  const handleRetry = () => {
    reset();
  };

  return (
    <div className="app">
      <FloatingParticles />
      <div style={{ textAlign: 'center', marginBottom: 10 }}>
        <h1 className="app-title">🥢 明天吃什么</h1>
        <p className="app-subtitle">食运之轮 · 为你揭晓明日美味</p>
      </div>

      <AnimatePresence mode="wait">
        {!selected ? (
          <WheelStage
            key="wheel"
            dishes={wheelDishes}
            rotation={rotation}
            isSpinning={isSpinning}
            onSpin={handleSpin}
          />
        ) : (
          <RevealStage
            key="reveal"
            dish={selected}
            onRetry={handleRetry}
            onGong={gong}
            onMelody={melody}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
