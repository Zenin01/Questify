import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setSeason } from '../store/battlePassSlice';
import { seededBattlePass } from '../mocks/battlePass';

const BattlePass: React.FC = () => {
  const dispatch = useAppDispatch();
  const bp = useAppSelector((s) => s.battlePass);

  useEffect(() => {
    dispatch(setSeason({ id: seededBattlePass.seasonId, tiers: seededBattlePass.tiers }));
  }, [dispatch]);

  return (
    <div className="mx-auto max-w-4xl text-white">
      <h2 className="text-2xl font-semibold">Season Pass</h2>
      <div className="mt-4 grid gap-3">
        {bp.tiers.map((t) => (
          <div key={t.tier} className="rounded-2xl border p-4 bg-white/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{t.tier}</p>
                <p className="text-sm text-white/60">{t.reward}</p>
              </div>
              <span className="text-xs text-white/50">{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BattlePass;
