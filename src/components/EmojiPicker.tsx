import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EmojiPickerProps {
  isOpen: boolean;
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

const emojiCategories = [
  { name: 'Reactions', emojis: ['👍', '❤️', '😂', '😮', '😢', '🙏', '🔥', '💯'] },
  { name: 'Common', emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋'] },
  { name: 'Gestures', emojis: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍'] },
  { name: 'Objects', emojis: ['💡', '🎯', '🚀', '⭐', '✨', '💫', '🌟', '💎', '🏆', '🎖️', '🎗️', '🎟️', '🎫', '🎪', '🎭', '🎨', '🎬', '🎤', '🎧', '🎹'] },
];

const EmojiPicker: React.FC<EmojiPickerProps> = ({ isOpen, onSelect, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-20 left-4 z-50 w-80 rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Emoji Picker</h3>
              <button
                type="button"
                onClick={onClose}
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>
            <div className="max-h-64 space-y-4 overflow-y-auto">
              {emojiCategories.map((category) => (
                <div key={category.name}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/50">
                    {category.name}
                  </p>
                  <div className="grid grid-cols-8 gap-2">
                    {category.emojis.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => {
                          onSelect(emoji);
                          onClose();
                        }}
                        className="rounded-lg p-2 text-xl transition hover:bg-white/10"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EmojiPicker;

