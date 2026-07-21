import { motion } from 'framer-motion';

export default function TransitionOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(circle, rgba(255,215,0,0.15), rgba(0,0,0,0.6))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        style={{ fontSize: '3rem' }}
      >
        ✨
      </motion.div>
    </motion.div>
  );
}
