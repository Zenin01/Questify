import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks';

const ExperienceDock: React.FC = () => {
  const navigate = useNavigate();
  const mentorCount = useAppSelector((state) => state.mentor.mentors.length);
  const openSafeVoice = useAppSelector((state) => state.safeVoice.entries.filter((entry) => entry.status !== 'Matched').length);

  const actions = [
    {
      title: 'Connect with mentors',
      description: `${mentorCount}+ verified faculty, alumni, and peer mentors`,
      cta: 'Open Mentor Mesh',
      onClick: () => navigate('/mentors'),
    },
    {
      title: 'Share anonymously',
      description: `${openSafeVoice} stories awaiting care in SafeVoice`,
      cta: 'Open SafeVoice',
      onClick: () => navigate('/safe-voice'),
    },
    {
      title: 'Jump into chat',
      description: 'Join Discord-style rooms for live collaboration',
      cta: 'Go to Chat',
      onClick: () => navigate('/chat'),
    },
  ];

  return (
    <div className="mx-auto mt-10 flex w-full max-w-5xl flex-col gap-4 rounded-3xl border border-white/5 bg-slate-900/70 px-6 py-5 shadow-2xl backdrop-blur">
      <div className="flex flex-col gap-2 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Experience Dock</p>
          <p className="text-lg font-semibold text-white">What do you want to do next?</p>
        </div>
        <p>Press <span className="rounded-full border border-white/20 px-2 py-1 text-xs">⌘K</span> to open the universal navigator.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.title}
            type="button"
            onClick={action.onClick}
            className="flex flex-col items-start rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-white transition hover:border-purple-400/40"
          >
            <p className="text-sm font-semibold">{action.title}</p>
            <p className="mt-1 text-xs text-white/60">{action.description}</p>
            <span className="mt-3 text-xs text-purple-200">{action.cta} →</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExperienceDock;


