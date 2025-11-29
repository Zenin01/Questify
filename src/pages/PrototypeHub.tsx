import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const voicePods = [
  {
    id: 'midnight-cafe',
    title: 'Midnight Builders Café',
    vibe: 'Chill code + lo-fi',
    avatarColor: '#8b5cf6',
    listeners: 24,
    medium: 'Spatial Audio',
    description: 'Drop-in study hall with reactive soundscape and shared pomodoro timers.',
    spotlight: ['Soundboard reactions', 'Tap-to-sprint timers', 'Invite-only breakout tables'],
  },
  {
    id: 'edge-demoday',
    title: 'Edge Launch Demo Day',
    vibe: 'High energy',
    avatarColor: '#f97316',
    listeners: 112,
    medium: 'Live Video',
    description: '10-minute lightning demos with live emoji cannons and investor lounges.',
    spotlight: ['Backstage greenroom', 'Live polls', 'Clip-to-share moments'],
  },
  {
    id: 'faculty-lounge',
    title: 'Faculty Lounge',
    vibe: 'Deep research',
    avatarColor: '#14b8a6',
    listeners: 11,
    medium: 'Voice',
    description: 'Invite-only lounge for professors to host office hours and AMAs.',
    spotlight: ['Role-gated entry', 'Whisper-to-cohost', 'Auto transcript'],
  },
];

const creationKits = [
  { id: 'open', label: 'Open gates', helper: 'Anyone can join instantly' },
  { id: 'role', label: 'Role-gated', helper: 'Professors + mentors only' },
  { id: 'xp', label: 'Reputation boost', helper: 'Requires 1200 XP or invite' },
  { id: 'paid', label: 'Premium hub', helper: 'Ticketed lounge with perks' },
];

const questCatalog = [
  {
    id: 'quest-build',
    title: 'Ship a micro-SaaS in 7 days',
    difficulty: 'Legendary',
    reward: '3,000 XP + Builder Sigil',
    checkpoints: ['Idea & scope lock', 'Public build log', 'Live demo', 'Retro & highlights'],
  },
  {
    id: 'quest-mentor',
    title: 'Mentor Power Hours',
    difficulty: 'Rare',
    reward: 'Mentor Crest + tip multipliers',
    checkpoints: ['Host two AMAs', 'Review 5 portfolios', 'Publish reflection'],
  },
  {
    id: 'quest-care',
    title: 'Wellness Week Relay',
    difficulty: 'Uncommon',
    reward: 'Care Champion badge',
    checkpoints: ['Daily mood check', 'Buddy note', 'Guided unwind session'],
  },
];

const battlePassRewards = [
  { tier: 'Tier 1 · Ignite', reward: 'Animated avatar frames', status: 'Unlocked' },
  { tier: 'Tier 3 · Momentum', reward: 'Creator coin boosts + spotlight slot', status: 'In progress' },
  { tier: 'Tier 5 · Apex', reward: 'Invite to Premium Studio + merch drop', status: 'Locked' },
];

const ritualLanes = [
  { title: 'Sunrise Primers', description: '15-min focus boost with breathwork + playlist', time: '6:30 AM', streak: 9 },
  { title: 'Lunch Power Hours', description: 'Cowork timers with shared hype music', time: '1:00 PM', streak: 4 },
  { title: 'Nightly Wins Board', description: 'Gratitude voice snippets + badges', time: '10:00 PM', streak: 17 },
];

const reactionBoosters = [
  { name: 'Reaction Theater', details: 'Looping micro-GIFs, voice snippets, and confetti macros' },
  { name: 'Moodboards 2.0', details: 'Collaborative walls for inspo drops, playlists, and memes' },
  { name: 'Audio Stories', details: '30-second voice wins auto-captioned for bingeable feeds' },
];

const liveProgramming = [
  {
    id: 'radio',
    title: 'Campus Radio · “Night Shift”',
    format: 'Audio + chat',
    perks: ['Drop promo codes', 'Award XP to listeners', 'Crowd-curated playlists'],
  },
  {
    id: 'watch',
    title: 'Watch Party · “Debug Duels”',
    format: 'Sync video + co-browsing',
    perks: ['Interactive polls', 'Clip moments', 'In-stream quests'],
  },
  {
    id: 'arena',
    title: 'Challenge Arena · “Speed Build”',
    format: 'Real-time showdown',
    perks: ['Onlookers gift boosts', 'Leaderboard bets', 'Instant trophies'],
  },
];

const aiCompanions = [
  {
    name: 'Questify Sidekick',
    pitch: 'Summarizes rooms, nudges you into hot threads, drafts follow-ups, and surfaces perfect collaborators.',
  },
  {
    name: 'Mood-Adaptive UI',
    pitch: 'Detects when you need focus vs. play and shifts theming, music, and prompts automatically.',
  },
  {
    name: 'Highlight Reels',
    pitch: 'Weekly auto-generated stories of your top wins, clips, and community shout-outs.',
  },
];

const trustSignals = [
  { label: 'Role Signals', details: 'Professor office hours toggles, recruiter “hiring now” beacons, mentor seats left.' },
  { label: 'Community Health', details: 'Vibe indicators (warmth, activity, response speed) surface for every hub.' },
  { label: 'Verification Paths', details: 'Institutional email, LinkedIn, or proof doc workflows with badge states.' },
];

const monetizationIdeas = [
  { label: 'Creator Coins', details: 'Tip mentors, storytellers, or event hosts. Coins unlock studio gear + perks.' },
  { label: 'Premium Studios', details: 'High-fidelity audio/video, collaborative boards, concierge event ops.' },
  { label: 'Seasonal Drops', details: 'Battle pass cosmetics, limited emojis, physical merch for top contributors.' },
];

const PrototypeHub: React.FC = () => {
  const [activePod, setActivePod] = useState(voicePods[0]);
  const [selectedQuest, setSelectedQuest] = useState(questCatalog[0]);
  const [activeShow, setActiveShow] = useState(liveProgramming[0]);
  const totalSpotlight = useMemo(
    () => voicePods.reduce((acc, pod) => acc + pod.listeners, 0),
    []
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 text-white">
      <header className="rounded-3xl border border-white/5 bg-gradient-to-r from-indigo-500/30 via-purple-500/20 to-pink-500/20 px-6 py-10 shadow-glow">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">Prototype playground</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Questify Dopamine Lab</h1>
        <p className="mt-4 max-w-3xl text-white/70">
          A sandbox that brings every experiential idea to life: live presence, creator quests, battle
          passes, expressive reactions, campus radio, AI sidekicks, and trust-first monetization. Test
          drive the future before it ships to production.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
          <span className="rounded-full border border-white/20 px-4 py-2">Live prototypes · 9 modules</span>
          <span className="rounded-full border border-white/20 px-4 py-2">
            {totalSpotlight}+ listeners across pods
          </span>
          <span className="rounded-full border border-white/20 px-4 py-2">Season 01 · “Neon Commons”</span>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Live pods</p>
              <h2 className="text-2xl font-semibold">Voice & video lounges</h2>
            </div>
            <span className="text-sm text-white/50">{voicePods.length} pods · Tap to jump in</span>
          </div>
          <div className="mt-6 grid gap-4">
            {voicePods.map((pod) => (
              <motion.button
                key={pod.id}
                type="button"
                whileHover={{ translateY: -2 }}
                onClick={() => setActivePod(pod)}
                className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition ${
                  activePod.id === pod.id ? 'border-emerald-400/60 bg-emerald-500/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-semibold uppercase"
                  style={{ backgroundColor: `${pod.avatarColor}33`, color: pod.avatarColor }}
                >
                  {pod.title.split(' ').map((word) => word[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
                    <span>{pod.medium}</span>
                    <span>•</span>
                    <span>{pod.vibe}</span>
                    <span>•</span>
                    <span>{pod.listeners} tuned in</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold">{pod.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{pod.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/60">
                    {pod.spotlight.map((item) => (
                      <span key={item} className="rounded-full bg-white/10 px-3 py-1">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Proactive nudges</p>
          <h2 className="mt-2 text-xl font-semibold">Social momentum</h2>
          <ul className="mt-4 space-y-4 text-sm text-white/70">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">“Friends in Flow”</p>
              <p className="mt-1">
                Shows when your circle is co-working, listening to campus radio, or racing through quests.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">Presence signals</p>
              <p className="mt-1">Status chips: deep work, social, mentoring, gaming — change the UI soundtrack.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">“Tap in” alerts</p>
              <p className="mt-1">One-tap jumps when someone you follow spins up a pod or challenge arena.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Community forge</p>
          <h2 className="mt-2 text-2xl font-semibold">Build-your-own micro guild</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-[0.3em] text-white/40">Name</label>
              <input
                type="text"
                placeholder="e.g., Neon Night Coders"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
              />
              <label className="text-xs uppercase tracking-[0.3em] text-white/40">Onboarding question</label>
              <textarea
                placeholder="What do you want members to share before joining?"
                className="h-24 w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-[0.3em] text-white/40">Access controls</label>
              <div className="grid gap-3">
                {creationKits.map((kit) => (
                  <label
                    key={kit.id}
                    className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-white">{kit.label}</p>
                      <p className="text-xs text-white/60">{kit.helper}</p>
                    </div>
                    <input type="checkbox" className="h-4 w-4 rounded border-white/30 bg-transparent accent-purple-500" />
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
            <p className="font-semibold text-white">Modules to add:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Quests', 'Battle pass', 'Voice pods', 'Premium lounge', 'Talent board', 'Wellness rituals'].map(
                (module) => (
                  <span key={module} className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs">
                    {module}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Interest graph feed</p>
          <h2 className="mt-2 text-xl font-semibold">Adaptive discovery</h2>
          <ul className="mt-4 space-y-4 text-sm text-white/70">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">Signal mixing</p>
              <p className="mt-1">
                Blend academic deep dives with playful highlights. Dopamine hits meet serious outcomes.
              </p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">IRL to URL</p>
              <p className="mt-1">Hook event RSVPs, voice pods, and DM streaks into one personalized stream.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-semibold text-white">Collectible artifacts</p>
              <p className="mt-1">Quest completions mint badges that drive the algorithm and unlock new spaces.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Quest engine</p>
              <h2 className="text-2xl font-semibold">Choose your next adventure</h2>
            </div>
            <span className="text-sm text-white/50">Rewards scale with hype meters</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {questCatalog.map((quest) => (
              <motion.button
                key={quest.id}
                type="button"
                onClick={() => setSelectedQuest(quest)}
                whileHover={{ translateY: -4 }}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedQuest.id === quest.id ? 'border-indigo-400/70 bg-indigo-500/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{quest.difficulty}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{quest.title}</h3>
                <p className="mt-3 text-sm text-white/70">Reward: {quest.reward}</p>
              </motion.button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Checkpoints</p>
            <ol className="mt-3 space-y-2 text-sm text-white/80 list-decimal list-inside">
              {selectedQuest.checkpoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Seasonal battle pass</p>
          <div className="mt-4 space-y-4">
            {battlePassRewards.map((reward) => (
              <div key={reward.tier} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{reward.tier}</p>
                <p className="mt-1 text-sm text-white/70">{reward.reward}</p>
                <p className="mt-2 text-xs text-emerald-300">{reward.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Engagement loops</p>
          <h2 className="mt-2 text-2xl font-semibold">Ritual lanes & power hours</h2>
          <div className="mt-6 space-y-4">
            {ritualLanes.map((lane) => (
              <div key={lane.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{lane.time}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{lane.title}</h3>
                <p className="mt-2 text-sm text-white/70">{lane.description}</p>
                <p className="mt-3 text-xs text-emerald-300">{lane.streak}-day streak</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Power hour stats</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>• Shared timer completions today: 182</p>
            <p>• Focus playlists trending: “Synth Bloom”, “Lo-fi Sparks”</p>
            <p>• Dopamine meter: 87% (based on reaction storms + streak saves)</p>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 p-4 text-sm text-white/80">
            <p className="font-semibold text-white">Next ritual unlock</p>
            <p className="mt-2">Complete two power hours with friends to unlock the “Neon Flow” room skin.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Expression lab</p>
          <h2 className="mt-2 text-2xl font-semibold">Keep vibes playful</h2>
          <div className="mt-6 space-y-4">
            {reactionBoosters.map((booster) => (
              <div key={booster.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">{booster.name}</p>
                <p className="mt-1 text-sm text-white/70">{booster.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Story vault</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>• 58 new moodboards published in the last 24 hours.</p>
            <p>• Audio story binge rate up 32% week-over-week.</p>
            <p>• “Win-of-the-day” reminders convert 64% of streak savers.</p>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Coming soon</p>
            <p className="mt-2 text-sm text-white/80">AR sticker packs for video pods + haptic “cheer” feedback.</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Live programming</p>
            <h2 className="text-2xl font-semibold">Radio, watch parties, challenge arenas</h2>
          </div>
          <span className="text-sm text-white/50">Pick a format to preview controls</span>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {liveProgramming.map((show) => (
            <motion.button
              key={show.id}
              type="button"
              whileHover={{ translateY: -4 }}
              onClick={() => setActiveShow(show)}
              className={`rounded-2xl border p-4 text-left transition ${
                activeShow.id === show.id ? 'border-pink-400/70 bg-pink-500/10' : 'border-white/10 bg-white/5'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{show.format}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{show.title}</h3>
            </motion.button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">Perks</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
            {activeShow.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Personalization & AI</p>
          <div className="mt-4 space-y-4">
            {aiCompanions.map((companion) => (
              <div key={companion.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">{companion.name}</p>
                <p className="mt-1 text-sm text-white/70">{companion.pitch}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Trust & monetization</p>
          <div className="mt-4 space-y-4">
            {trustSignals.map((signal) => (
              <div key={signal.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">{signal.label}</p>
                <p className="mt-1 text-sm text-white/70">{signal.details}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Monetization loops</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
              {monetizationIdeas.map((idea) => (
                <li key={idea.label}>
                  <span className="font-semibold text-white">{idea.label}:</span> {idea.details}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrototypeHub;


