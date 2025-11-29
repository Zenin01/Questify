import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageProgressBarProps {
  progress: number;
}

const PageProgressBar: React.FC<PageProgressBarProps> = ({ progress }) => (
  <AnimatePresence>
    {progress > 0 && (
      <motion.div
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-1.5 bg-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="h-full w-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 shadow-lg"
          style={{ originX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ ease: 'easeInOut', duration: 0.2 }}
        />
      </motion.div>
    )}
  </AnimatePresence>
);

export default PageProgressBar;


