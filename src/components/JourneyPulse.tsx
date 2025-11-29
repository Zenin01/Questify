import React from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../hooks';

const JourneyPulse: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const mentorRequests = useAppSelector((state) => state.mentor.requests.length);
  const safeVoiceEntries = useAppSelector((state) => state.safeVoice.entries.length);
  const chatRooms = useAppSelector((state) => state.chat.rooms.length);

  const highlights = [
    {
      label: 'Mentor requests',
      value: mentorRequests,
      meta: mentorRequests > 0 ? 'Bridge requests in queue' : 'Tap Mentor Mesh to reach out',
    },
    {
      label: 'SafeVoice stories',
      value: safeVoiceEntries,
      meta: 'Stories receiving care this week',
    },
    {
      label: 'Active rooms',
      value: chatRooms,
      meta: 'Discord-like spaces online',
    },
  ];

  return (
    <motion.div
      className="mx-auto mt-6 flex w-full max-w-5xl flex-col gap-4 rounded-3xl border border-white/5 bg-white/5 p-6 shadow-2xl backdrop-blur"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Journey Pulse</p>
          <p className="text-lg font-semibold text-white">Hey {user?.name?.split(' ')[0] ?? 'Trailblazer'}, here’s what’s alive.</p>
        </div>
        <p className="text-sm text-white/60">New signals refresh every few minutes.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
            <p className="mt-2 text-sm text-white/60">{item.meta}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default JourneyPulse;


