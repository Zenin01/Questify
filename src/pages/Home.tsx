import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { toggleLike, addComment } from '../store/postsSlice';

const stats = [
  { id: 'followers', label: 'Followers', value: '14.2K', change: '+180 this week' },
  { id: 'following', label: 'Following', value: '318', change: '+6 new creators' },
  { id: 'reputation', label: 'Reputation', value: '4,820', change: 'Top 2% on Questify' },
  { id: 'joined', label: 'Member Since', value: '2021', change: '4 year streak' },
];

const powerHours = [
  {
    id: 'midnight-sprint',
    title: 'Midnight Sprint',
    vibe: 'Deep work x low-fi',
    startsIn: 'in 14 min',
    host: 'Orbit Guild',
    bonus: '+180 XP',
  },
  {
    id: 'sunrise-sync',
    title: 'Sunrise Sync',
    vibe: 'Standups & gratitude loop',
    startsIn: 'Tomorrow · 7 A.M.',
    host: 'Zen Garden',
    bonus: '+150 XP',
  },
];

const highlightMoments = [
  { id: 1, label: 'Mentor shoutout', detail: 'Reva mentioned you in AMA recap' },
  { id: 2, label: 'Vibe check', detail: 'Creator Commons unlocked DJ role for you' },
  { id: 3, label: 'Quest streak', detail: '14-day Ritual Rise streak intact' },
];

const rituals = [
  { id: 'focus', name: 'Focus Lane', status: 'Ready', reward: '+50 XP' },
  { id: 'social', name: 'Social Spark', status: 'Pending', reward: 'Unlock emoji pack' },
  { id: 'wellness', name: 'Wellness Reset', status: 'In progress', reward: '+1 mentor coin' },
];

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const featuredPosts = useAppSelector((state) => state.posts.posts);
  const mentorHighlights = useAppSelector((state) => state.mentor.mentors.slice(0, 3));
  const mentorPrograms = useAppSelector((state) => state.mentor.programs.slice(0, 2));
  const safeVoiceStories = useAppSelector((state) => state.safeVoice.entries.slice(0, 2));
  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});
  const [showCommentInput, setShowCommentInput] = useState<{ [key: number]: boolean }>({});
  const [activeMood, setActiveMood] = useState<'Focus' | 'Social' | 'Chill'>('Focus');

  const handleLike = (postId: number) => {
    if (user?.id) {
      dispatch(toggleLike({ postId, userId: user.id }));
    }
  };

  const handleComment = (postId: number) => {
    const comment = commentInputs[postId]?.trim();
    if (comment && user?.id) {
      dispatch(addComment({ postId }));
      setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
      setShowCommentInput((prev) => ({ ...prev, [postId]: false }));
    }
  };

  const isLiked = (postId: number) => {
    const post = featuredPosts.find((p) => p.id === postId);
    return post && user?.id ? post.likedBy.includes(user.id) : false;
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <div className="rounded-3xl border border-white/5 bg-gradient-to-r from-indigo-500/30 via-purple-500/20 to-pink-500/20 p-6 shadow-glow md:p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">Welcome back</p>
        <h1 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
          {user?.name || 'Questify Member'}, you’re trending in 3 communities
        </h1>
        <p className="mt-4 max-w-2xl text-white/70">
          Keep the momentum going: answer a high-impact question, join a live chat, or share what
          you’ve learned this week.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            whileHover={{ translateY: -6 }}
            className="rounded-3xl border border-white/5 bg-white/5 p-5 text-white backdrop-blur-xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
            <p className="mt-2 text-sm text-emerald-300">{stat.change}</p>
          </motion.div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Power hours</p>
              <h2 className="text-xl font-semibold">Drop into live co-working rituals</h2>
            </div>
            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 transition hover:border-white/40 hover:text-white"
            >
              Auto-schedule
            </button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {powerHours.map((session) => (
              <div key={session.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{session.host}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{session.title}</h3>
                <p className="text-sm text-white/60">{session.vibe}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                  <span>Starts {session.startsIn}</span>
                  <span className="text-emerald-300">{session.bonus}</span>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-glow"
                >
                  Join waitlist
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Highlight reel</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {highlightMoments.map((moment) => (
                <li key={moment.id} className="rounded-2xl border border-white/10 bg-slate-900/40 p-3">
                  <p className="font-semibold text-white">{moment.label}</p>
                  <p>{moment.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Mood mode</p>
            <div className="mt-3 flex gap-2">
              {(['Focus', 'Social', 'Chill'] as const).map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setActiveMood(mood)}
                  className={`flex-1 rounded-2xl border px-3 py-2 text-sm transition ${
                    activeMood === mood
                      ? 'border-purple-400/60 bg-purple-500/10 text-white'
                      : 'border-white/10 bg-white/5 text-white/60 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/70">
              {activeMood === 'Focus' &&
                'UI dims distractions, enabling Focus Mode overlays & ambient lo-fi.'}
              {activeMood === 'Social' &&
                'Bright badges + DM shortcuts appear to nudge spontaneous hangouts.'}
              {activeMood === 'Chill' &&
                'Gradient hues cool down, surfacing wellness prompts and calm audio.'}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Featured threads</h2>
            <p className="text-sm text-white/50">Based on your interests</p>
          </div>
          <div className="mt-6 space-y-4">
            {featuredPosts.map((post) => (
              <motion.article
                key={post.id}
                className="rounded-2xl border border-white/5 bg-white/5 p-5 transition hover:border-purple-400/40"
                whileHover={{ translateY: -4 }}
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-purple-300">
                  <span className="rounded-full bg-purple-400/20 px-3 py-1 text-[11px] font-semibold">
                    {post.type}
                  </span>
                  <span className="text-white/50">by {post.author}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/50">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-3 py-1">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-6 text-sm">
                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 transition ${
                      isLiked(post.id) ? 'text-purple-400' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <span>{isLiked(post.id) ? '👍' : '👍'}</span>
                    <span>{post.likes}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCommentInput((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                    className="flex items-center gap-2 text-white/60 hover:text-white transition"
                  >
                    <span>💬</span>
                    <span>{post.comments}</span>
                  </button>
                </div>
                {showCommentInput[post.id] && (
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ''}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleComment(post.id);
                        }
                      }}
                      placeholder="Add a comment..."
                      className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleComment(post.id)}
                      className="rounded-2xl bg-purple-500 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-600 transition"
                    >
                      Post
                    </button>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold">Your quick actions</h2>
          <div className="mt-6 space-y-3 text-sm">
            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="w-full rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-left text-white/70 transition hover:border-purple-400/70 hover:text-white"
            >
              Answer an expert-level question
            </button>
            <button
              type="button"
              onClick={() => navigate('/chat')}
              className="w-full rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-left text-white/70 transition hover:border-purple-400/70 hover:text-white"
            >
              Schedule a live chat AMA
            </button>
            <button
              type="button"
              onClick={() => navigate('/communities')}
              className="w-full rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-left text-white/70 transition hover:border-purple-400/70 hover:text-white"
            >
              Review community invites
            </button>
          </div>
          <div className="mt-6 rounded-2xl border border-white/5 bg-gradient-to-r from-slate-900 to-slate-800 p-5">
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">Streak</p>
            <p className="mt-2 text-3xl font-semibold text-emerald-300">12 days</p>
            <p className="mt-2 text-sm text-white/60">
              Keep showing up — unlock the Mentor badge at 21 consecutive days.
            </p>
          </div>
          <div className="mt-4 rounded-2xl border border-white/5 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Ritual lanes</p>
            <div className="mt-4 space-y-3">
              {rituals.map((ritual) => (
                <div key={ritual.id} className="flex items-center justify-between text-sm text-white/70">
                  <div>
                    <p className="font-semibold text-white">{ritual.name}</p>
                    <p className="text-xs text-white/50">{ritual.status}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-200">
                    {ritual.reward}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
        <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Mentor mesh</p>
              <h2 className="text-xl font-semibold">People ready to answer you tonight</h2>
            </div>
            <span className="text-sm text-white/50">Tap Mentor Mesh for more</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {mentorHighlights.map((mentor) => (
              <div key={mentor.id} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{mentor.role}</p>
                <p className="mt-2 text-lg font-semibold text-white">{mentor.name}</p>
                <p className="text-sm text-white/60">{mentor.institution}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/60">
                  {mentor.expertise.slice(0, 3).map((skill) => (
                    <span key={skill} className="rounded-full bg-white/10 px-3 py-1">
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-emerald-300">
                  Next slot: {mentor.availability[0] ?? 'Ask to unlock'}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Bridge programs</p>
          <div className="mt-4 space-y-4">
            {mentorPrograms.map((program) => (
              <div key={program.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
                  {program.format}
                </p>
                <p className="mt-1 text-lg font-semibold text-white">{program.title}</p>
                <p className="mt-2 text-sm text-white/60">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">SafeVoice</p>
            <h2 className="text-xl font-semibold text-white">Real stories receiving care</h2>
          </div>
          <p className="text-sm text-white/60">Share anonymously in the SafeVoice tab.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {safeVoiceStories.map((story) => (
            <div key={story.id} className="rounded-3xl border border-white/5 bg-white/5 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/40">
                <span>{story.category}</span>
                <span>·</span>
                <span>{story.status}</span>
              </div>
              <p className="mt-2 text-lg font-semibold text-white">{story.title}</p>
              <p className="mt-2 text-sm text-white/70">{story.details}</p>
              <div className="mt-3 flex gap-3 text-xs text-white/50">
                <span>💬 {story.responseCount} replies</span>
                {story.allowFollowUp && <span>Follow-up open</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

