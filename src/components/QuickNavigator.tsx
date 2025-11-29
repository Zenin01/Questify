import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export interface QuickNavItem {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

interface QuickNavigatorProps {
  open: boolean;
  onClose: () => void;
  items: QuickNavItem[];
}

const QuickNavigator: React.FC<QuickNavigatorProps> = ({ open, onClose, items }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const lower = query.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(lower) ||
        item.description.toLowerCase().includes(lower) ||
        item.badge?.toLowerCase().includes(lower)
    );
  }, [items, query]);

  const handleNavigate = (href: string) => {
    navigate(href);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="mx-auto mt-24 w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Quick Navigator</p>
              <span className="text-[11px] text-white/40">Press Esc to close</span>
            </div>
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search mentors, SafeVoice, chat, communities..."
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
            />
            <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
              {filtered.length === 0 && (
                <p className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/60">
                  Nothing matches “{query}”. Try “Mentor”, “SafeVoice”, or “Chat”.
                </p>
              )}
              {filtered.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavigate(item.href)}
                  className="w-full rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-left transition hover:border-purple-400/50"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-white font-semibold">{item.label}</p>
                    {item.badge && (
                      <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/70">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/60">{item.description}</p>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuickNavigator;


