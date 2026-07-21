import { motion } from 'framer-motion';

interface Props {
  onClick: () => void;
  disabled: boolean;
}

export default function SpinButton({ onClick, disabled }: Props) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      style={{
        padding: '16px 48px',
        fontSize: '1.4rem',
        fontWeight: 'bold',
        background: disabled
          ? 'linear-gradient(135deg, #888, #666)'
          : 'linear-gradient(135deg, #ffd700, #c8a000)',
        color: disabled ? '#444' : '#2d0a0a',
        border: 'none',
        borderRadius: '50px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '0.1em',
        boxShadow: disabled ? 'none' : '0 4px 20px rgba(255, 215, 0, 0.4)',
      }}
    >
      {disabled ? '✨ 选中中...' : '🎯 开始抽签'}
    </motion.button>
  );
}
