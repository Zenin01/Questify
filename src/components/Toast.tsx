import React, { useEffect } from 'react';

const Toast: React.FC<{ message: string; open: boolean; onClose?: () => void }> = ({ message, open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose && onClose(), 3500);
    return () => clearTimeout(t);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-pink-500 px-5 py-3 shadow-lg text-white">
        <div className="font-semibold">{message}</div>
      </div>
    </div>
  );
};

export default Toast;
