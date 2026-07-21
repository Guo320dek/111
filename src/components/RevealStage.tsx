import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import RevealCard from './RevealCard';
import EmojiRain from './EmojiRain';
import TransitionOverlay from './TransitionOverlay';

interface Props {
  dish: Dish;
  onRetry: () => void;
  onGong: () => void;
  onMelody: () => void;
}

export default function RevealStage({ dish, onRetry, onGong, onMelody }: Props) {
  const [showTransition, setShowTransition] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setShowTransition(false);
      setShowContent(true);
      onGong();
    }, 500);
    const t2 = setTimeout(() => {
      onMelody();
    }, 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onGong, onMelody]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}
    >
      {showTransition && <TransitionOverlay />}

      {showContent && (
        <>
          <EmojiRain emoji={dish.emoji} active={showContent} />
          <RevealCard dish={dish} />

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRetry}
            style={{
              marginTop: '10px',
              padding: '12px 40px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              background: 'transparent',
              color: '#ffd700',
              border: '2px solid #ffd700',
              borderRadius: '50px',
              cursor: 'pointer',
              letterSpacing: '0.1em',
            }}
          >
            🔄 再抽一次
          </motion.button>
        </>
      )}
    </motion.div>
  );
}
