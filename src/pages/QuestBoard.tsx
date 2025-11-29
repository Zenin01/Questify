import React, { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setAvailable, acceptQuest, completeQuest } from '../store/questSlice';
import { addXP } from '../store/battlePassSlice';
import { fireConfetti } from '../utils/confetti';
import Toast from '../components/Toast';
import { seededQuests } from '../mocks/quests';
import QuestDetailModal from '../components/QuestDetailModal';

const difficultyXP = (difficulty?: string) => {
  switch ((difficulty || '').toLowerCase()) {
    case 'legendary':
      return 1000;
    case 'rare':
      return 400;
    case 'uncommon':
      return 150;
    default:
      return 50;
  }
};

const QuestBoard: React.FC = () => {
  const dispatch = useAppDispatch();
  const quests = useAppSelector((s) => s.quests.available);
  const active = useAppSelector((s) => s.quests.active);
  const completed = useAppSelector((s) => s.quests.completed);
  const [selected, setSelected] = useState<string | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string }>({ open: false, message: '' });

  useEffect(() => {
    // fetch from mock API (proxy in package.json forwards /api to mock server)
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('/api/quests');
        if (!mounted) return;
        if (!res.ok) throw new Error('Failed to fetch quests');
        const data = await res.json();
        dispatch(setAvailable(data));
      } catch (err) {
        // fallback to seeded data
        dispatch(setAvailable(seededQuests));
      }
    })();
    return () => {
      mounted = false;
    };
  }, [dispatch]);

  const selectedQuest = useMemo(() => quests.find((q) => q.id === selected) || active.find((a) => a.id === selected) || completed.find((c) => c.id === selected) || null, [selected, quests, active, completed]);

  const handleAccept = (id: string) => {
    (async () => {
      try {
        const res = await fetch(`/api/quests/${id}/accept`, { method: 'POST' });
        if (res.ok) {
          dispatch(acceptQuest(id));
        }
      } catch (e) {
        dispatch(acceptQuest(id));
      }
    })();
  };

  const handleComplete = (id: string) => {
    (async () => {
      try {
        const res = await fetch(`/api/quests/${id}/complete`, { method: 'PATCH' });
        if (res.ok) {
          const body = await res.json();
          dispatch(completeQuest(id));
          if (body?.xpAwarded) dispatch(addXP(body.xpAwarded));
          // celebration
          fireConfetti();
          setToast({ open: true, message: `Quest complete! +${body?.xpAwarded || 0} XP` });
        } else {
          // fallback local
          const q = quests.find((x) => x.id === id) || active.find((x) => x.id === id);
          const xp = difficultyXP(q?.difficulty);
          dispatch(completeQuest(id));
          dispatch(addXP(xp));
          fireConfetti();
          setToast({ open: true, message: `Quest complete! +${xp} XP` });
        }
      } catch (e) {
        const q = quests.find((x) => x.id === id) || active.find((x) => x.id === id);
        const xp = difficultyXP(q?.difficulty);
        dispatch(completeQuest(id));
        dispatch(addXP(xp));
        fireConfetti();
        setToast({ open: true, message: `Quest complete! +${xp} XP` });
      } finally {
        setSelected(null);
      }
    })();
  };

  return (
    <div className="mx-auto w-full max-w-4xl text-white">
      <h2 className="text-2xl font-semibold">Quest Board</h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold">Available Quests</h3>
          <div className="mt-4 space-y-4">
            {quests.map((q) => (
              <div key={q.id} className="rounded-2xl border p-4 bg-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{q.title}</p>
                    <p className="text-xs text-white/60">{q.difficulty} · {q.rewards}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSelected(q.id)} className="rounded-2xl border px-3 py-2">View</button>
                    <button
                      type="button"
                      onClick={() => handleAccept(q.id)}
                      className="rounded-2xl bg-indigo-500 px-3 py-2 text-sm font-semibold"
                    >
                      Accept
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-white/70">{q.checkpoints?.slice(0, 2).join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Active Quests</h3>
          <div className="mt-4 space-y-4">
            {active.length === 0 && <p className="text-sm text-white/60">No active quests yet.</p>}
            {active.map((a) => (
              <div key={a.id} className="rounded-2xl border p-4 bg-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-xs text-white/60">Progress: {a.progress ?? 0}%</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSelected(a.id)} className="rounded-2xl border px-3 py-2">View</button>
                    <button onClick={() => handleComplete(a.id)} className="rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-semibold">Complete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold">Completed</h3>
            <div className="mt-4 space-y-2">
              {completed.map((c) => (
                <div key={c.id} className="rounded-2xl border p-3 bg-white/5 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-xs text-white/60">Completed</p>
                  </div>
                  <button onClick={() => setSelected(c.id)} className="rounded-2xl border px-3 py-2">View</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <QuestDetailModal
        quest={selectedQuest}
        onClose={() => setSelected(null)}
        onAccept={handleAccept}
        onComplete={handleComplete}
        isActive={Boolean(selectedQuest && active.find((x) => x.id === selectedQuest.id))}
        isCompleted={Boolean(selectedQuest && completed.find((x) => x.id === selectedQuest.id))}
      />
      <Toast open={toast.open} message={toast.message} onClose={() => setToast({ open: false, message: '' })} />
    </div>
  );
};

export default QuestBoard;
