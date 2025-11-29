import React from 'react';
import { Quest } from '../store/questSlice';

type Props = {
  quest: Quest | null;
  onClose: () => void;
  onAccept?: (id: string) => void;
  onComplete?: (id: string) => void;
  isActive?: boolean;
  isCompleted?: boolean;
};

const QuestDetailModal: React.FC<Props> = ({ quest, onClose, onAccept, onComplete, isActive, isCompleted }) => {
  if (!quest) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-slate-900 p-6">
        <h3 className="text-lg font-semibold">{quest.title}</h3>
        <p className="text-xs text-white/60">{quest.difficulty} · {quest.rewards}</p>
        <ol className="mt-4 list-decimal list-inside space-y-2">
          {quest.checkpoints?.map((cp) => (
            <li key={cp} className="text-sm">{cp}</li>
          ))}
        </ol>
        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-white/60">Progress: {quest.progress ?? 0}%</div>
          <div className="flex gap-3">
            {!isActive && !isCompleted && onAccept && (
              <button onClick={() => onAccept(quest.id)} className="rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold">Accept</button>
            )}
            {isActive && !isCompleted && onComplete && (
              <button onClick={() => onComplete(quest.id)} className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold">Complete</button>
            )}
            <button onClick={onClose} className="rounded-2xl border px-4 py-2">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestDetailModal;
