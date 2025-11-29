import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks';
import { requestSession, acknowledgeRequest } from '../store/mentorSlice';

const tiers: Array<'All' | 'Tier 1' | 'Tier 2' | 'Tier 3'> = ['All', 'Tier 1', 'Tier 2', 'Tier 3'];
const focusTracks = [
  'Systems Design',
  'Career Navigation',
  'AI Crashpath',
  'Leadership',
  'Robotics Foundry',
];
const formats: Array<'Async' | 'Live Session' | 'Office Hours'> = [
  'Async',
  'Live Session',
  'Office Hours',
];

const MentorMesh: React.FC = () => {
  const dispatch = useAppDispatch();
  const { mentors, programs, lastSubmittedRequestId } = useAppSelector((state) => state.mentor);

  const [tierFilter, setTierFilter] = useState<(typeof tiers)[number]>('All');
  const [trackFilter, setTrackFilter] = useState<string>('Systems Design');
  const [form, setForm] = useState({
    mentorId: mentors[0]?.id ?? '',
    topic: 'Career navigation guidance',
    preferredFormat: 'Async' as (typeof formats)[number],
    context: '',
  });

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const matchesTier = tierFilter === 'All' || mentor.tier === tierFilter;
      const matchesTrack =
        !trackFilter || mentor.focusTracks.some((track) => track.includes(trackFilter));
      return matchesTier && matchesTrack;
    });
  }, [mentors, tierFilter, trackFilter]);

  const handleRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.mentorId) return;
    dispatch(
      requestSession({
        mentorId: form.mentorId,
        topic: form.topic,
        preferredFormat: form.preferredFormat,
        context: form.context || 'Help me design a path that bridges my college constraints.',
      })
    );
    setForm((prev) => ({ ...prev, context: '' }));
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 text-white">
      <section className="rounded-3xl border border-white/5 bg-gradient-to-r from-purple-600/30 via-indigo-500/20 to-blue-500/20 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">Mentor Mesh</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
          Bridge every campus ceiling with shared classrooms, alumni guilds, and faculty allies.
        </h1>
        <p className="mt-4 max-w-3xl text-white/75">
          Tier-3 ambition meets Tier-1 guidance. Request live studio time, async reviews, or safe
          circles with mentors who believe brilliance can come from anywhere.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/60">
          <span>🎓 180+ verified faculty & alumni</span>
          <span>🛰️ 1,200+ bridge sessions scheduled</span>
          <span>🛡️ Background checks + student advocates</span>
        </div>
      </section>

      <section className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Filter mentors</p>
            <h2 className="text-2xl font-semibold">Find the guide you need tonight</h2>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            {tiers.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-full px-4 py-2 ${
                  tierFilter === tier ? 'bg-white text-slate-900' : 'bg-white/10 text-white/70'
                }`}
              >
                {tier === 'All' ? 'All Tiers' : tier}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {focusTracks.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setTrackFilter(track)}
              className={`rounded-full px-3 py-1 ${
                trackFilter === track ? 'bg-purple-500 text-white' : 'bg-white/10 text-white/60'
              }`}
            >
              {track}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filteredMentors.map((mentor) => (
            <motion.article
              key={mentor.id}
              whileHover={{ translateY: -4 }}
              className="rounded-3xl border border-white/5 bg-white/5 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold uppercase text-white">
                  {mentor.avatarSeed}
                </div>
                <div>
                  <p className="text-lg font-semibold">{mentor.name}</p>
                  <p className="text-sm text-white/60">
                    {mentor.role} · {mentor.institution}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/50">
                <span className="rounded-full bg-white/10 px-3 py-1">{mentor.tier}</span>
                <span className="rounded-full bg-white/10 px-3 py-1">{mentor.responseTime} avg</span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  {mentor.channels.join(' + ')}
                </span>
              </div>
              <p className="mt-4 text-sm text-white/80">{mentor.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/60">
                {mentor.expertise.map((skill) => (
                  <span key={skill} className="rounded-full bg-white/10 px-3 py-1">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">Availability</p>
              <div className="mt-2 flex flex-wrap gap-2 text-sm text-emerald-300">
                {mentor.availability.map((slot) => (
                  <span key={slot} className="rounded-full bg-emerald-400/10 px-3 py-1">
                    {slot}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[2fr,1fr]">
        <motion.form
          onSubmit={handleRequest}
          className="rounded-3xl border border-white/5 bg-slate-900/70 p-6"
          whileHover={{ translateY: -2 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Bridge request</p>
          <h2 className="mt-2 text-2xl font-semibold">Request guidance in under 60 seconds</h2>
          <p className="mt-2 text-sm text-white/60">
            We route your request to the right mentor, faculty, or alumni — you’ll hear back within
            six hours.
          </p>
          <div className="mt-6 grid gap-4">
            <label className="text-sm text-white/70">
              Mentor
              <select
                value={form.mentorId}
                onChange={(event) => setForm((prev) => ({ ...prev, mentorId: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                {mentors.map((mentor) => (
                  <option key={mentor.id} value={mentor.id} className="bg-slate-900">
                    {mentor.name} · {mentor.institution}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-white/70">
              Focus
              <input
                type="text"
                value={form.topic}
                onChange={(event) => setForm((prev) => ({ ...prev, topic: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Eg. Systems interview coaching"
              />
            </label>
            <label className="text-sm text-white/70">
              Preferred format
              <div className="mt-2 flex flex-wrap gap-2">
                {formats.map((format) => (
                  <button
                    type="button"
                    key={format}
                    onClick={() => setForm((prev) => ({ ...prev, preferredFormat: format }))}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
                      form.preferredFormat === format
                        ? 'bg-white text-slate-900'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </label>
            <label className="text-sm text-white/70">
              Context (optional)
              <textarea
                value={form.context}
                onChange={(event) => setForm((prev) => ({ ...prev, context: event.target.value }))}
                className="mt-2 min-h-[120px] w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                placeholder="Tell us about your campus, blockers, or desired outcome."
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow"
          >
            Send request
          </button>
          {lastSubmittedRequestId && (
            <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
              Request received! A mentor will respond within 6 hours.{' '}
              <button
                type="button"
                className="underline"
                onClick={() => dispatch(acknowledgeRequest())}
              >
                Okay
              </button>
            </div>
          )}
        </motion.form>

        <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Programs</p>
          <h3 className="mt-3 text-xl font-semibold text-white">Live cohorts & safe circles</h3>
          <div className="mt-4 space-y-4">
            {programs.map((program) => (
              <div key={program.id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
                  {program.format}
                </p>
                <p className="mt-1 text-lg font-semibold">{program.title}</p>
                <p className="mt-2 text-sm text-white/60">{program.description}</p>
                <p className="mt-3 text-xs text-white/50">
                  Hosts: {program.hosts.join(', ')} · {program.seats} seats
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MentorMesh;


