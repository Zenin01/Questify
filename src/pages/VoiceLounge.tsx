import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setPods } from '../store/podSlice';
import { seededPods } from '../mocks/pods';

const VoiceLounge: React.FC = () => {
  const dispatch = useAppDispatch();
  const pods = useAppSelector((s) => s.pods.pods);

  useEffect(() => {
    dispatch(setPods(seededPods));
  }, [dispatch]);

  return (
    <div className="mx-auto max-w-4xl text-white">
      <h2 className="text-2xl font-semibold">Voice Lounge</h2>
      <div className="mt-4 grid gap-3">
        {pods.map((p) => (
          <div key={p.id} className="rounded-2xl border p-4 bg-white/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{p.title}</p>
                <p className="text-xs text-white/60">{p.vibe} · {p.medium}</p>
              </div>
              <div className="text-sm text-white/50">{p.listeners} listeners</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VoiceLounge;
