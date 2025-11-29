import React from 'react';
import { motion } from 'framer-motion';

interface FocusModeToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

const FocusModeToggle: React.FC<FocusModeToggleProps> = ({ enabled, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-left text-xs text-white/70 transition hover:border-purple-400/40"
  >
    <motion.span
      layout
      className={`inline-flex h-5 w-9 rounded-full border border-white/20 p-0.5 ${
        enabled ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-slate-900'
      }`}
    >
      <motion.span
        layout
        className="h-4 w-4 rounded-full bg-white shadow"
        transition={{ type: 'spring', stiffness: 700, damping: 30 }}
      />
    </motion.span>
    {enabled ? 'Focus mode on — chrome hidden' : 'Focus mode off'}
  </button>
);

export default FocusModeToggle;


