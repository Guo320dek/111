import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import FortuneSign from './FortuneSign';

interface Props {
  dish: Dish;
}

export default function RevealCard({ dish }: Props) {
  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
      style={{ perspective: '1000px' }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #f5f0e8, #ede0cc)',
          borderRadius: '20px',
          padding: '40px 30px',
          maxWidth: '380px',
          width: '90vw',
          textAlign: 'center',
          boxShadow:
            '0 10px 40px rgba(0, 0, 0, 0.5), 0 0 60px rgba(255, 215, 0, 0.15)',
          border: '2px solid #c9a96e',
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          style={{ fontSize: '5rem', marginBottom: '10px' }}
        >
          {dish.emoji}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: '2rem',
            color: '#2d0a0a',
            margin: '10px 0',
            fontWeight: 'bold',
          }}
        >
          明天吃
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
          style={{
            fontSize: '2.8rem',
            color: '#c41e3a',
            margin: '5px 0 8px',
            fontWeight: 'bold',
            textShadow: '0 2px 4px rgba(196, 30, 58, 0.2)',
          }}
        >
          {dish.name}
        </motion.h1>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          style={{
            display: 'inline-block',
            padding: '3px 12px',
            background: '#2d0a0a',
            color: '#ffd700',
            borderRadius: '10px',
            fontSize: '0.8rem',
            marginBottom: '12px',
          }}
        >
          {dish.category}
        </motion.span>

        <FortuneSign level={dish.fortuneLevel} text={dish.fortuneText} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          style={{
            marginTop: '16px',
            padding: '16px',
            background: 'rgba(0, 0, 0, 0.04)',
            borderRadius: '12px',
            fontSize: '0.95rem',
            color: '#5c4033',
            lineHeight: 1.7,
            textAlign: 'left',
          }}
        >
          <span style={{ fontWeight: 'bold', color: '#2d0a0a' }}>💡 推荐理由：</span>
          {dish.reason}
        </motion.div>
      </div>
    </motion.div>
  );
}
