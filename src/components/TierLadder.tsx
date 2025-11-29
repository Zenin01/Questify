import React from 'react';

const TierLadder: React.FC<{ tiers: { tier: string; reward: string; status: string }[] }> = ({ tiers }) => {
  return (
    <div className="space-y-3">
      {tiers.map((t) => (
        <div key={t.tier} className="rounded-2xl border p-3 bg-white/5 flex items-center justify-between">
          <div>
            <p className="font-semibold">{t.tier}</p>
            <p className="text-sm text-white/60">{t.reward}</p>
          </div>
          <span className="text-xs text-white/50">{t.status}</span>
        </div>
      ))}
    </div>
  );
};

export default TierLadder;
