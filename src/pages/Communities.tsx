import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, ShieldCheckIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import CommunityDetailsModal from '../components/CommunityDetailsModal';

interface Community {
  id: string;
  name: string;
  members: string;
  description: string;
  trending?: boolean;
  joined?: boolean;
  icon: string;
}

const COMMUNITIES: Community[] = [
  {
    id: 'web',
    name: 'Web Development',
    members: '15,420',
    description: 'Full-stack discussions, architecture reviews, and ship logs.',
    trending: true,
    joined: false,
    icon: '🕸️',
  },
  {
    id: 'mobile',
    name: 'Mobile Apps',
    members: '12,350',
    description: 'Swift, Kotlin, React Native, and Flutter best practices.',
    trending: true,
    joined: false,
    icon: '📱',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    members: '8,920',
    description: 'LLMs, MLOps, evaluation frameworks, and prompt design.',
    joined: true,
    icon: '🧠',
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud',
    members: '6,450',
    description: 'IaC, observability, incident response, and reliability.',
    icon: '☁️',
  },
  {
    id: 'design',
    name: 'UI/UX Design',
    members: '7,890',
    description: 'Design crits, accessibility, and research insights.',
    trending: true,
    icon: '🎨',
  },
  {
    id: 'db',
    name: 'Data & Databases',
    members: '5,670',
    description: 'Modeling, indexing strategies, and query optimization.',
    icon: '🗄️',
  },
];

const vibePalettes = ['Build Lab', 'Mindful Garden', 'Debate Club', 'Creator Commons', 'Career Hub'];
const moduleBlueprints = [
  { id: 'quests', label: 'Quest engine', hint: 'Weekly missions + streaks' },
  { id: 'ama', label: 'Live AMAs', hint: 'Recurring audio/video sessions' },
  { id: 'workshops', label: 'Workshops', hint: 'Cohort-based sessions' },
  { id: 'vault', label: 'Resource vault', hint: 'Curate templates & docs' },
  { id: 'match', label: 'Mentor matching', hint: 'Pair newcomers with guides' },
  { id: 'lounge', label: 'Spatial lounge', hint: 'Always-on drop-in space' },
];

const questBoard = [
  {
    id: 'pulse-003',
    title: 'Pulse 003 · Ship a dopamine delight',
    tier: 'Seasonal',
    rewards: '1,200 XP + Aura frame',
    progress: 48,
    dueIn: '2d 7h',
  },
  {
    id: 'bridge-boss',
    title: 'Bridge Boss · Pair alumni + juniors',
    tier: 'Legendary',
    rewards: 'Mentor coin + exclusive emoji pack',
    progress: 22,
    dueIn: '5d',
  },
  {
    id: 'ritual-rise',
    title: 'Ritual Rise · 5-day focus streak',
    tier: 'Daily Ritual',
    rewards: 'Focus badge + 350 XP',
    progress: 80,
    dueIn: 'Today',
  },
];

const Communities: React.FC = () => {
  const [communityState, setCommunityState] = useState(COMMUNITIES);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCommunityName, setNewCommunityName] = useState('Orbit Builders');
  const [selectedVibe, setSelectedVibe] = useState(vibePalettes[0]);
  const [selectedModules, setSelectedModules] = useState<string[]>(['quests', 'lounge', 'ama']);
  const [gatingLevel, setGatingLevel] = useState<'open' | 'application' | 'token'>('application');
  const [launchWindow, setLaunchWindow] = useState('This weekend');

  const toggleJoin = (id: string) => {
    setCommunityState((prev) =>
      prev.map((community) =>
        community.id === id ? { ...community, joined: !community.joined } : community
      )
    );
  };

  const handleViewDetails = (community: Community) => {
    setSelectedCommunity(community);
    setIsModalOpen(true);
  };

  const toggleModule = (moduleId: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const launchReadiness = useMemo(() => {
    const score = Math.min(100, selectedModules.length * 18 + (gatingLevel === 'open' ? 10 : 25));
    if (score > 80) return { score, status: 'Ready to launch', tone: 'text-emerald-300' };
    if (score > 50) return { score, status: 'Almost there', tone: 'text-amber-300' };
    return { score, status: 'Needs more modules', tone: 'text-rose-300' };
  }, [selectedModules.length, gatingLevel]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-white">
      <header className="rounded-3xl border border-white/5 bg-slate-900/70 px-6 py-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Communities</p>
        <h1 className="mt-2 text-3xl font-semibold">Discover your next expert circle</h1>
        <p className="mt-3 text-white/60">
          Join conversations built for senior builders—with mentorship, resources, and weekly AMAs.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-glow">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Guild builder</p>
              <h2 className="text-2xl font-semibold text-white">Create your own micro-community</h2>
            </div>
            <span className={`text-sm font-semibold ${launchReadiness.tone}`}>
              {launchReadiness.status} · {launchReadiness.score}%
            </span>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="space-y-4">
              <label className="space-y-2 text-sm text-white/70">
                <span>Name your guild</span>
                <input
                  value={newCommunityName}
                  onChange={(event) => setNewCommunityName(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                />
              </label>
              <label className="space-y-2 text-sm text-white/70">
                <span>Pick a vibe preset</span>
                <div className="flex flex-wrap gap-2">
                  {vibePalettes.map((vibe) => (
                    <button
                      key={vibe}
                      type="button"
                      onClick={() => setSelectedVibe(vibe)}
                      className={`rounded-2xl border px-4 py-2 text-sm transition ${
                        selectedVibe === vibe
                          ? 'border-purple-400/60 bg-purple-500/10 text-white'
                          : 'border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {vibe}
                    </button>
                  ))}
                </div>
              </label>
              <label className="space-y-2 text-sm text-white/70">
                <span>Membership gating</span>
                <div className="grid gap-2">
                  {[
                    { id: 'open', label: 'Open access', hint: 'Anyone can peek + join instantly' },
                    { id: 'application', label: 'Application', hint: 'Screen intros & intents' },
                    { id: 'token', label: 'Token / invite', hint: 'Use passes or codes' },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setGatingLevel(option.id as typeof gatingLevel)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                        gatingLevel === option.id
                          ? 'border-emerald-400/60 bg-emerald-500/10'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{option.label}</p>
                        <p className="text-xs text-white/60">{option.hint}</p>
                      </div>
                      <ShieldCheckIcon className="h-5 w-5 text-white/40" />
                    </button>
                  ))}
                </div>
              </label>
            </div>
            <div className="space-y-4">
              <label className="space-y-2 text-sm text-white/70">
                <span>Modules & rituals</span>
                <div className="grid gap-2">
                  {moduleBlueprints.map((module) => {
                    const isSelected = selectedModules.includes(module.id);
                    return (
                      <button
                        key={module.id}
                        type="button"
                        onClick={() => toggleModule(module.id)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                          isSelected
                            ? 'border-indigo-400/60 bg-indigo-500/10'
                            : 'border-white/10 bg-white/5 hover:border-white/30'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{module.label}</p>
                          <p className="text-xs text-white/60">{module.hint}</p>
                        </div>
                        <SparklesIcon
                          className={`h-4 w-4 ${isSelected ? 'text-indigo-300' : 'text-white/40'}`}
                        />
                      </button>
                    );
                  })}
                </div>
              </label>
              <label className="space-y-2 text-sm text-white/70">
                <span>Launch window</span>
                <select
                  value={launchWindow}
                  onChange={(event) => setLaunchWindow(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
                >
                  <option>This weekend</option>
                  <option>Next week</option>
                  <option>Sync with upcoming festival</option>
                </select>
              </label>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-white/70">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Blueprint preview</p>
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  <li>{newCommunityName} · {selectedVibe}</li>
                  <li>{selectedModules.length} modules enabled</li>
                  <li>{gatingLevel === 'open' ? 'Instant join' : 'Host-approved entries'}</li>
                  <li>Launch window: {launchWindow}</li>
                </ul>
              </div>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:translate-y-[-1px]"
              >
                <AdjustmentsHorizontalIcon className="h-5 w-5" />
                Generate launch kit
              </button>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Quest mission board</p>
          <h3 className="mt-2 text-xl font-semibold">Seasonal challenges for your guild</h3>
          <div className="mt-5 space-y-4">
            {questBoard.map((quest) => (
              <div key={quest.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
                  <span>{quest.id}</span>
                  <span>{quest.tier}</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-white">{quest.title}</p>
                <p className="text-sm text-white/60">{quest.rewards}</p>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-purple-400 to-pink-400"
                    style={{ width: `${quest.progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-white/60">
                  <span>{quest.progress}% synced</span>
                  <span>Due {quest.dueIn}</span>
                </div>
                <button
                  type="button"
                  className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 transition hover:border-white/40 hover:text-white"
                >
                  View quest brief
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {communityState.map((community) => (
          <motion.article
            key={community.id}
            className="flex flex-col rounded-3xl border border-white/5 bg-slate-900/60 p-5 shadow-xl"
            whileHover={{ translateY: -4 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  {community.icon}
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{community.name}</h2>
                  <p className="text-sm text-white/50">{community.members} members</p>
                </div>
              </div>
              {community.trending && (
                <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200">
                  Trending
                </span>
              )}
            </div>
            <p className="mt-4 text-sm text-white/70">{community.description}</p>
            <div className="mt-4 flex flex-1 items-end justify-between gap-3">
              <div className="flex flex-col gap-2">
                <p className="text-sm text-white/50">Daily active conversations · Expert moderators</p>
                <button
                  type="button"
                  onClick={() => handleViewDetails(community)}
                  className="text-left text-xs text-purple-300 hover:text-purple-200 transition"
                >
                  View details →
                </button>
              </div>
              <button
                type="button"
                onClick={() => toggleJoin(community.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                  community.joined
                    ? 'bg-white/10 text-emerald-300 hover:bg-white/20'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                }`}
              >
                {community.joined ? 'Joined' : 'Join'}
              </button>
            </div>
          </motion.article>
        ))}
      </section>
      <CommunityDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        community={selectedCommunity}
        onJoinToggle={toggleJoin}
      />
    </div>
  );
};

export default Communities;

