import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Community {
  id: string;
  name: string;
  members: string;
  description: string;
  trending?: boolean;
  joined?: boolean;
  icon: string;
}

interface CommunityDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  community: Community | null;
  onJoinToggle: (id: string) => void;
}

const CommunityDetailsModal: React.FC<CommunityDetailsModalProps> = ({
  isOpen,
  onClose,
  community,
  onJoinToggle,
}) => {
  if (!community) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
                  {community.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">{community.name}</h2>
                  <p className="text-sm text-white/60">{community.members} members</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white transition"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-2">
                  About
                </h3>
                <p className="text-white/80">{community.description}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-3">
                  What you'll find here
                </h3>
                <ul className="space-y-2 text-white/70">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Expert-led discussions and AMAs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Weekly challenges and projects</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Code reviews and feedback</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Career guidance and networking</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 transition"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onJoinToggle(community.id);
                    onClose();
                  }}
                  className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    community.joined
                      ? 'border border-white/10 bg-white/5 text-emerald-300 hover:bg-white/10'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-glow hover:from-purple-600 hover:to-pink-600'
                  }`}
                >
                  {community.joined ? 'Leave Community' : 'Join Community'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommunityDetailsModal;

