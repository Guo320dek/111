import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import WheelCanvas from './WheelCanvas';
import SpinButton from './SpinButton';

interface Props {
  dishes: Dish[];
  rotation: number;
  isSpinning: boolean;
  onSpin: () => void;
}

export default function WheelStage({ dishes, rotation, isSpinning, onSpin }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          color: '#ffd700',
          fontSize: '1.6rem',
          letterSpacing: '0.15em',
        }}
      >
        🥢 转动食运之轮 🥢
      </motion.h2>

      <div style={{ position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            top: -15,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '14px solid transparent',
            borderRight: '14px solid transparent',
            borderTop: '28px solid #ffd700',
            zIndex: 10,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
          }}
        />
        <WheelCanvas dishes={dishes} rotation={rotation} />
      </div>

      <SpinButton onClick={onSpin} disabled={isSpinning} />
    </motion.div>
  );
}
