import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector } from '../hooks';
import EditProfileModal from '../components/EditProfileModal';

const achievementBadges = [
  { id: 'mentor', label: 'Mentor', icon: '🤝', earned: true },
  { id: 'architect', label: 'Architect', icon: '🏛️', earned: true },
  { id: 'strategist', label: 'Strategist', icon: '♟️', earned: true },
  { id: 'innovator', label: 'Innovator', icon: '💡', earned: true },
  { id: 'explorer', label: 'Explorer', icon: '🧭', earned: false },
  { id: 'guardian', label: 'Guardian', icon: '🛡️', earned: false },
  { id: 'connector', label: 'Connector', icon: '🌐', earned: true },
  { id: 'maestro', label: 'Maestro', icon: '🎼', earned: false },
];

const activityTimeline = [
  { id: 1, label: 'Hosted a live AMA on community design', time: '2h ago' },
  { id: 2, label: 'Answered “Modeling community reputation”', time: '5h ago' },
  { id: 3, label: 'Published “Scaling trust & safety ops”', time: '1d ago' },
  { id: 4, label: 'Joined “DevOps & Cloud” community', time: '3d ago' },
  { id: 5, label: 'Unlocked Strategist badge', time: '1w ago' },
];

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'activity', label: 'Activity' },
];

const Profile: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const [activeTab, setActiveTab] = useState('about');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 text-white">
      <section className="rounded-3xl border border-white/5 bg-gradient-to-r from-indigo-600/30 via-purple-500/20 to-pink-500/20 p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-3xl font-semibold uppercase">
              {user?.name?.[0] ?? 'Q'}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/50">Profile</p>
              <h1 className="text-3xl font-semibold">{user?.name ?? 'Questify Member'}</h1>
              <p className="text-white/70">
                Community architect • Reputation {user?.reputation ?? 0}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white/80 transition hover:bg-white/20"
          >
            Edit profile
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/5 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Followers</p>
          <p className="mt-2 text-3xl font-semibold">{user?.followers ?? 0}</p>
          <p className="text-sm text-emerald-300">+420 this month</p>
        </div>
        <div className="rounded-3xl border border-white/5 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Following</p>
          <p className="mt-2 text-3xl font-semibold">{user?.following ?? 0}</p>
          <p className="text-sm text-white/60">Curating 18 collections</p>
        </div>
        <div className="rounded-3xl border border-white/5 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Member since</p>
          <p className="mt-2 text-3xl font-semibold">{user?.joinedDate ?? '2021'}</p>
          <p className="text-sm text-white/60">4 year streak</p>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wide ${
                activeTab === tab.id ? 'bg-white text-slate-900' : 'bg-white/10 text-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'about' && (
          <div className="mt-6 space-y-4 text-sm text-white/70">
            <p>
              Building community infrastructure for ambitious makers. Focused on trust systems,
              multi-layered reputation, and joyful collaboration mechanics.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Skills</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {['System Design', 'Product Strategy', 'ML', 'Storytelling', 'Leadership'].map(
                    (skill) => (
                      <span key={skill} className="rounded-full bg-white/10 px-3 py-1">
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Contact</p>
                <div className="mt-2 space-y-1">
                  <p>📧 hello@questify.dev</p>
                  <p>📍 Remote · Global</p>
                  <p>🌐 questify.dev/you</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {achievementBadges.map((badge) => (
              <motion.div
                key={badge.id}
                whileHover={{ scale: 1.02 }}
                className={`rounded-2xl border border-white/10 p-4 text-center ${
                  badge.earned ? 'bg-white/10 text-white' : 'bg-white/5 text-white/30'
                }`}
              >
                <p className="text-3xl">{badge.icon}</p>
                <p className="mt-2 text-sm font-semibold">{badge.label}</p>
                <p className="text-xs text-white/50">{badge.earned ? 'Unlocked' : 'Locked'}</p>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="mt-6 space-y-4">
            {activityTimeline.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <div>
                  <p className="text-sm text-white/80">{activity.label}</p>
                  <p className="text-xs text-white/40">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <EditProfileModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} />
    </div>
  );
};

export default Profile;

