import { AnimatePresence } from 'framer-motion';
import { useWheel } from './hooks/useWheel';
import { useSound } from './hooks/useSound';
import WheelStage from './components/WheelStage';
import RevealStage from './components/RevealStage';
import './App.css';

export default function App() {
  const { wheelDishes, rotation, isSpinning, selected, spin, reset } = useWheel();
  const { tick, gong, melody } = useSound();

  const handleSpin = () => {
    spin();
    tick();
  };

  const handleRetry = () => {
    reset();
  };

  return (
    <div className="app">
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
