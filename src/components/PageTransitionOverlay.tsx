import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PageTransitionOverlayProps {
  active: boolean;
}

const PageTransitionOverlay: React.FC<PageTransitionOverlayProps> = ({ active }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-br from-indigo-500/40 via-purple-500/30 to-rose-500/20 backdrop-blur-xl"
        style={{ willChange: 'opacity, transform', transform: 'translateZ(0)' }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <motion.div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent"
          style={{ willChange: 'opacity, transform', transform: 'translateZ(0)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.55, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    )}
  </AnimatePresence>
);

export default PageTransitionOverlay;


