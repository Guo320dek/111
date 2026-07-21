import { motion } from 'framer-motion';

interface Props {
  level: string;
  text: string;
}

const levelColors: Record<string, string> = {
  '大吉': '#ffd700',
  '吉': '#ff8c00',
  '中吉': '#c8a000',
  '小吉': '#888',
};

export default function FortuneSign({ level, text }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      style={{ textAlign: 'center', margin: '16px 0' }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 300 }}
        style={{
          display: 'inline-block',
          padding: '6px 20px',
          border: `2px solid ${levelColors[level] || '#ffd700'}`,
          borderRadius: '20px',
          color: levelColors[level] || '#ffd700',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          marginBottom: '10px',
          textShadow: `0 0 10px ${(levelColors[level] || '#ffd700')}40`,
        }}
      >
        {level}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        style={{
          fontSize: '1.3rem',
          color: '#3b2f2f',
          fontWeight: 600,
          letterSpacing: '0.1em',
        }}
      >
        「{text}」
      </motion.p>
    </motion.div>
  );
}
