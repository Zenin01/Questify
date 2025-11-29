import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks';
import { submitEntry, acknowledgeSubmission, toggleLike, addResponse } from '../store/safeVoiceSlice';

const categories = [
  'Academic Stress',
  'Career Doubt',
  'Family',
  'Identity',
  'Mental Health',
  'Financial',
  'Relationships',
] as const;

const SafeVoice: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { entries, resources, copingPrompts, lastSubmissionId } = useAppSelector(
    (state) => state.safeVoice
  );

  const [form, setForm] = useState({
    category: categories[0],
    title: '',
    details: '',
    allowFollowUp: true,
  });
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  const [showCommentInput, setShowCommentInput] = useState<{ [key: string]: boolean }>({});

  const handleLike = (entryId: string) => {
    if (user?.id) {
      dispatch(toggleLike({ entryId, userId: user.id }));
    }
  };

  const handleComment = (entryId: string) => {
    const comment = commentInputs[entryId]?.trim();
    if (comment && user?.id) {
      dispatch(addResponse({ entryId }));
      setCommentInputs((prev) => ({ ...prev, [entryId]: '' }));
      setShowCommentInput((prev) => ({ ...prev, [entryId]: false }));
    }
  };

  const isLiked = (entryId: string) => {
    const entry = entries.find((e) => e.id === entryId);
    return entry && user?.id ? entry.likedBy.includes(user.id) : false;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.details.trim()) return;
    dispatch(
      submitEntry({
        category: form.category,
        title: form.title.trim(),
        details: form.details.trim(),
        allowFollowUp: form.allowFollowUp,
      })
    );
    setForm((prev) => ({ ...prev, title: '', details: '' }));
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 text-white">
      <section className="rounded-3xl border border-white/5 bg-gradient-to-r from-rose-500/20 via-fuchsia-500/20 to-slate-900/50 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">SafeVoice</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
          Anonymous courage rooms for real-life questions — moderated by counselors, alumni, and
          faculty allies.
        </h1>
        <p className="mt-4 max-w-3xl text-white/80">
          Share what hurts without exposing your identity. We route every entry to trained listeners
          and keep your story safe through encrypted vaults.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
          <span>🛡️ Identity never exposed</span>
          <span>👂 Response teams across time zones</span>
          <span>🧠 Trauma-informed moderators</span>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.2fr,0.8fr]">
        <motion.form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/5 bg-slate-900/70 p-6"
          whileHover={{ translateY: -2 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Share anonymously</p>
          <h2 className="mt-2 text-2xl font-semibold">Your story. Your pace.</h2>
          <div className="mt-6 grid gap-4">
            <label className="text-sm text-white/70">
              Category
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, category }))}
                    className={`rounded-full px-4 py-2 ${
                      form.category === category ? 'bg-white text-slate-900' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </label>
            <label className="text-sm text-white/70">
              Headline
              <input
                type="text"
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Eg. Afraid to tell parents I want to switch careers"
              />
            </label>
            <label className="text-sm text-white/70">
              Tell us more
              <textarea
                value={form.details}
                onChange={(event) => setForm((prev) => ({ ...prev, details: event.target.value }))}
                className="mt-2 min-h-[150px] w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Share only what you're comfortable sharing. We’ll protect the rest."
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-white/70">
              <input
                type="checkbox"
                checked={form.allowFollowUp}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, allowFollowUp: event.target.checked }))
                }
                className="h-4 w-4 rounded border-white/30 bg-transparent accent-purple-500"
              />
              Allow a counselor or mentor to follow up privately
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow"
          >
            Send anonymously
          </button>
          {lastSubmissionId && (
            <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
              We received your story. Human listeners are being notified.{' '}
              <button
                type="button"
                className="underline"
                onClick={() => dispatch(acknowledgeSubmission())}
              >
                Close
              </button>
            </div>
          )}
        </motion.form>

        <div className="space-y-4">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Coping prompts</p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {copingPrompts.map((prompt) => (
                <li key={prompt} className="rounded-2xl bg-slate-950/40 px-4 py-3">
                  {prompt}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/5 bg-slate-950/70 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Rapid support</p>
            <div className="mt-4 space-y-4 text-sm text-white/70">
              {resources.map((resource) => (
                <div key={resource.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
                    {resource.channel}
                  </p>
                  <p className="text-lg font-semibold text-white">{resource.label}</p>
                  <p className="mt-2 text-white/60">{resource.description}</p>
                  <p className="mt-2 text-xs text-white/50">{resource.availability}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Community replies</p>
            <h2 className="text-2xl font-semibold">Anonymous stories receiving care</h2>
          </div>
          <p className="text-sm text-white/60">
            All entries redact identifiable info automatically.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <motion.article
              key={entry.id}
              whileHover={{ translateY: -3 }}
              className="rounded-3xl border border-white/5 bg-white/5 p-5"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50">
                <span>{entry.category}</span>
                <span>·</span>
                <span>{entry.status}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{entry.title}</h3>
              <p className="mt-2 text-sm text-white/70">{entry.details}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => handleLike(entry.id)}
                  className={`flex items-center gap-1 transition ${
                    isLiked(entry.id) ? 'text-rose-400' : 'text-white/50 hover:text-white'
                  }`}
                >
                  <span>❤️</span>
                  <span>{entry.likes}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCommentInput((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))}
                  className="flex items-center gap-1 text-white/50 hover:text-white transition"
                >
                  <span>💬</span>
                  <span>{entry.responseCount} responses</span>
                </button>
                <span className="text-white/50">
                  Submitted {new Date(entry.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {entry.allowFollowUp && <span className="text-emerald-300">Follow-up open</span>}
              </div>
              {showCommentInput[entry.id] && (
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={commentInputs[entry.id] || ''}
                    onChange={(e) =>
                      setCommentInputs((prev) => ({ ...prev, [entry.id]: e.target.value }))
                    }
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleComment(entry.id);
                      }
                    }}
                    placeholder="Share support or advice (anonymous)..."
                    className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-rose-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleComment(entry.id)}
                    className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-600 transition"
                  >
                    Send
                  </button>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SafeVoice;


