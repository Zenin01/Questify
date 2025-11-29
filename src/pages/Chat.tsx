import React, { useMemo, useRef, useState } from 'react';
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  FaceSmileIcon,
  MicrophoneIcon,
  VideoCameraIcon,
  SignalIcon,
  UserGroupIcon,
  MusicalNoteIcon,
  BoltIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import {
  addReaction,
  deleteMessage,
  editMessage,
  sendMessage,
  setActiveRoom,
  togglePin,
} from '../store/chatSlice';
import { useAppDispatch, useAppSelector } from '../hooks';
import EmojiPicker from '../components/EmojiPicker';

const reactionSet = ['👍', '🔥', '💡', '🎯', '😍', '💬', '💯', '🚀'];

type PodType = 'voice' | 'video';

interface LivePod {
  id: string;
  title: string;
  host: string;
  type: PodType;
  vibe: string;
  nowPlaying: string;
  occupancy: { current: number; max: number };
  lockStatus?: 'open' | 'invite-only';
  participants: Array<{
    name: string;
    avatar: string;
    status: 'speaking' | 'listening';
  }>;
}

interface LoungeZone {
  id: string;
  label: string;
  vibe: string;
  population: string;
  heat: number;
  avatars: string[];
  prompt: string;
}

const livePods: LivePod[] = [
  {
    id: 'build-lab',
    title: 'Build Lab · Night Owl Sprint',
    host: 'Nora Kapoor',
    type: 'voice',
    vibe: 'Deep work + gentle lo-fi',
    nowPlaying: 'Lo-fi Rainwave',
    occupancy: { current: 9, max: 16 },
    participants: [
      { name: 'Nora', avatar: 'NK', status: 'speaking' },
      { name: 'Leo', avatar: 'LB', status: 'listening' },
      { name: 'Mia', avatar: 'MK', status: 'speaking' },
    ],
  },
  {
    id: 'fireside-video',
    title: 'Fireside · Alumni x Final Years',
    host: 'Arjun Menon',
    type: 'video',
    vibe: 'Career hot seat + demos',
    nowPlaying: 'Live guitars + cheer sfx',
    occupancy: { current: 6, max: 12 },
    lockStatus: 'invite-only',
    participants: [
      { name: 'Arjun', avatar: 'AM', status: 'speaking' },
      { name: 'Viya', avatar: 'VP', status: 'listening' },
      { name: 'Sid', avatar: 'ST', status: 'listening' },
    ],
  },
  {
    id: 'coffee-break',
    title: 'Creator Commons · Coffee Break',
    host: 'Reva N',
    type: 'voice',
    vibe: 'Casual check-ins',
    nowPlaying: 'Cafe vibes playlist',
    occupancy: { current: 14, max: 20 },
    participants: [
      { name: 'Reva', avatar: 'RN', status: 'speaking' },
      { name: 'Akash', avatar: 'AK', status: 'listening' },
      { name: 'June', avatar: 'JL', status: 'listening' },
    ],
  },
];

const loungeZones: LoungeZone[] = [
  {
    id: 'campus-quad',
    label: 'Campus Quad',
    vibe: 'Casual banter',
    population: '6 of your friends',
    heat: 82,
    avatars: ['AA', 'MB', 'CS', 'LK'],
    prompt: 'A debate just started about AI wearables.',
  },
  {
    id: 'creator-commons',
    label: 'Creator Commons',
    vibe: 'Co-build & critique',
    population: '9 makers',
    heat: 91,
    avatars: ['RC', 'VM', 'NT', 'OG'],
    prompt: 'Two prototypes need instant feedback.',
  },
  {
    id: 'zen-garden',
    label: 'Zen Garden',
    vibe: 'Mindful focus',
    population: '4 deep work partners',
    heat: 64,
    avatars: ['PL', 'SR', 'IA'],
    prompt: 'Drop in for a guided breathing reset.',
  },
];

const socialPrompts = [
  {
    id: 'coffee',
    title: 'Coffee chat is live in Creator Commons',
    meta: '3 collaborators you follow are inside',
    action: 'Drop in',
  },
  {
    id: 'watch-party',
    title: 'Watch Party: Hackathon highlights',
    meta: 'Begins in 6 minutes · 42 RSVPs',
    action: 'Save my seat',
  },
  {
    id: 'mentor-nudge',
    title: 'Mentor Mesh: Priya opened office hours',
    meta: '2 mentees already queued',
    action: 'Raise hand',
  },
];

const Chat: React.FC = () => {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { rooms, activeRoomId, messages } = useAppSelector((state) => state.chat);
  const user = useAppSelector((state) => state.auth.user);
  const [composer, setComposer] = useState('');
  const [activeZoneId, setActiveZoneId] = useState(loungeZones[0].id);
  const activeRoom = useMemo(
    () => rooms.find((room) => room.id === activeRoomId) ?? rooms[0],
    [rooms, activeRoomId]
  );

  const activeMessages = activeRoom ? messages[activeRoom.id] ?? [] : [];
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleSend = () => {
    if (!composer.trim() || !activeRoom) return;
    dispatch(
      sendMessage({
        roomId: activeRoom.id,
        senderId: user?.id ?? 'me',
        senderName: user?.name ?? 'You',
        avatar: user?.name?.[0] ?? 'Q',
        content: composer.trim(),
      })
    );
    setComposer('');
  };

  const handleReaction = (messageId: string, emoji: string) => {
    if (!activeRoom) return;
    dispatch(
      addReaction({
        roomId: activeRoom.id,
        messageId,
        emoji,
        userId: user?.id ?? 'me',
      })
    );
  };

  const handleEditMessage = (messageId: string, content: string) => {
    if (!activeRoom) return;
    dispatch(
      editMessage({
        roomId: activeRoom.id,
        messageId,
        content,
      })
    );
  };

  const handleDeleteMessage = (messageId: string) => {
    if (!activeRoom) return;
    dispatch(deleteMessage({ roomId: activeRoom.id, messageId }));
  };

  const handlePinMessage = (messageId: string) => {
    if (!activeRoom) return;
    dispatch(togglePin({ roomId: activeRoom.id, messageId }));
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files?.length || !activeRoom) return;
    const attachments = Array.from(files).map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      type: file.type || 'file',
    }));

    dispatch(
      sendMessage({
        roomId: activeRoom.id,
        senderId: user?.id ?? 'me',
        senderName: user?.name ?? 'You',
        avatar: user?.name?.[0] ?? 'Q',
        content: `${user?.name ?? 'You'} shared ${attachments.length} attachment(s).`,
        type: 'file',
        attachments,
      })
    );
  };

  const activeZone = loungeZones.find((zone) => zone.id === activeZoneId) ?? loungeZones[0];

  const renderParticipantStack = (participants: LivePod['participants']) => (
    <div className="flex items-center -space-x-3">
      {participants.map((participant) => (
        <span
          key={participant.name}
          className="flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-900 bg-white/10 text-xs font-semibold text-white"
        >
          {participant.avatar}
        </span>
      ))}
      <span className="ml-3 text-xs text-white/60">
        {participants[0]?.name} + {Math.max(participants.length - 1, 0)} more
      </span>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-3xl border border-white/5 bg-white/5 p-5 shadow-[0_25px_65px_rgba(15,23,42,0.45)]">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Live pods</p>
              <h2 className="text-2xl font-semibold text-white">Jump into voice & video lounges</h2>
            </div>
            <button
              type="button"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/40 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/70 transition hover:border-white/40 hover:text-white"
            >
              <BoltIcon className="h-4 w-4" />
              Auto-match me
            </button>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {livePods.map((pod) => {
              const isVideo = pod.type === 'video';
              const occupancyPercent = Math.round(
                (pod.occupancy.current / pod.occupancy.max) * 100
              );
              return (
                <div
                  key={pod.id}
                  className="rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-900/40 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/40">Hosted by {pod.host}</p>
                      <h3 className="mt-1 text-lg font-semibold text-white">{pod.title}</h3>
                    </div>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-2xl ${isVideo ? 'bg-pink-500/20 text-pink-200' : 'bg-emerald-500/20 text-emerald-100'}`}
                    >
                      {isVideo ? <VideoCameraIcon className="h-5 w-5" /> : <MicrophoneIcon className="h-5 w-5" />}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/70">{pod.vibe}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                    <span className="flex items-center gap-2">
                      <MusicalNoteIcon className="h-4 w-4" />
                      {pod.nowPlaying}
                    </span>
                    <span className="flex items-center gap-1">
                      <SignalIcon className="h-4 w-4 text-emerald-300" />
                      {pod.occupancy.current}/{pod.occupancy.max} · {occupancyPercent}%
                    </span>
                  </div>
                  <div className="mt-4">{renderParticipantStack(pod.participants)}</div>
                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:translate-y-[-1px]"
                    >
                      {isVideo ? 'Join video' : 'Join voice'}
                    </button>
                    <button
                      type="button"
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 transition hover:border-white/40 hover:text-white"
                    >
                      Peek
                    </button>
                  </div>
                  {pod.lockStatus === 'invite-only' && (
                    <p className="mt-3 text-xs text-amber-300">Invite-only · ping host</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Spatial lounge</p>
                <h3 className="text-lg font-semibold text-white">Move across vibe zones</h3>
              </div>
              <SparklesIcon className="h-5 w-5 text-purple-300" />
            </div>
            <div className="mt-5 space-y-3">
              {loungeZones.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    activeZoneId === zone.id
                      ? 'border-purple-400/60 bg-purple-500/10'
                      : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-sm text-white">
                    <span className="font-semibold">{zone.label}</span>
                    <span className="text-xs text-white/60">{zone.vibe}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                    <span className="flex items-center gap-2">
                      <UserGroupIcon className="h-4 w-4" />
                      {zone.population}
                    </span>
                    <span
                      className="flex items-center gap-1 text-emerald-300"
                      aria-label="Heat meter"
                    >
                      <BoltIcon className="h-4 w-4" />
                      {zone.heat}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 to-slate-800 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{activeZone.label}</p>
              <p className="mt-2 text-sm text-white/70">{activeZone.prompt}</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
                {activeZone.avatars.map((avatar) => (
                  <span
                    key={avatar}
                    className="flex h-8 w-8 items-center justify-center rounded-2xl border border-slate-900 bg-white/10 text-[11px] font-semibold text-white"
                  >
                    {avatar}
                  </span>
                ))}
                <span>+ others</span>
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                Slide into {activeZone.label}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Momentum nudges</p>
            <div className="mt-4 space-y-3">
              {socialPrompts.map((prompt) => (
                <div
                  key={prompt.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/40 p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{prompt.title}</p>
                    <p className="text-xs text-white/60">{prompt.meta}</p>
                  </div>
                  <button
                    type="button"
                    className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white/70 transition hover:border-white/40 hover:text-white"
                  >
                    {prompt.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="w-full rounded-3xl border border-white/5 bg-slate-900/60 p-4 lg:w-72">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
            <span>Channels</span>
            <span>{rooms.length}</span>
          </div>
          <div className="mt-4 space-y-2">
            {rooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => dispatch(setActiveRoom(room.id))}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                  activeRoom?.id === room.id
                    ? 'border-purple-400/60 bg-white/5 text-white'
                    : 'border-white/5 bg-transparent text-white/60 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{room.name}</span>
                  {room.unreadCount > 0 && (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-200">
                      {room.unreadCount}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-white/50">{room.description}</p>
              </button>
            ))}
          </div>
        </aside>

        <section className="flex-1 rounded-3xl border border-white/5 bg-slate-900/60 p-4 md:p-6">
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Room</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold text-white">{activeRoom?.name}</h2>
              <span className="text-sm text-white/50">
                {activeRoom?.members.length} members online
              </span>
            </div>
          </div>

          <div className="mt-4 max-h-[520px] space-y-4 overflow-y-auto pr-2">
            {activeMessages.map((message) => (
              <motion.article
                key={message.id}
                whileHover={{ translateX: 4 }}
                className="rounded-2xl border border-white/5 bg-white/5 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold uppercase text-white">
                    {message.avatar}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <p className="font-semibold text-white">{message.senderName}</p>
                    <span className="text-white/40">{message.timestamp}</span>
                    {message.isPinned && (
                      <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs text-amber-200">
                        Pinned
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm text-white/80">{message.content}</p>

                {message.attachments && message.attachments.length > 0 && (
                  <div className="mt-3 rounded-2xl border border-white/5 bg-slate-900/60 p-3 text-xs text-white/60">
                    {message.attachments.map((attachment) => (
                      <p key={attachment.id}>📎 {attachment.name}</p>
                    ))}
                  </div>
                )}

                {message.reactions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.reactions.map((reaction) => (
                      <button
                        key={reaction.emoji}
                        type="button"
                        onClick={() => handleReaction(message.id, reaction.emoji)}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70"
                      >
                        {reaction.emoji} {reaction.users.length}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/40">
                  <button type="button" onClick={() => handlePinMessage(message.id)}>
                    Pin
                  </button>
                  <button type="button" onClick={() => handleEditMessage(message.id, `${message.content} (edited)`)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => handleDeleteMessage(message.id)}>
                    Delete
                  </button>
                  <div className="flex flex-wrap gap-2">
                    {reactionSet.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => handleReaction(message.id, emoji)}
                        className="rounded-full bg-white/5 px-2 py-1"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/5 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white/70"
                onClick={() => fileInputRef.current?.click()}
              >
                <PaperClipIcon className="h-5 w-5" />
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white/70 hover:bg-white/10 transition"
                >
                  <FaceSmileIcon className="h-5 w-5" />
                </button>
                <EmojiPicker
                  isOpen={showEmojiPicker}
                  onSelect={(emoji) => {
                    setComposer((prev) => prev + emoji);
                    setShowEmojiPicker(false);
                  }}
                  onClose={() => setShowEmojiPicker(false)}
                />
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                multiple
                onChange={(event) => handleFileUpload(event.target.files)}
              />
              <textarea
                value={composer}
                onChange={(event) => setComposer(event.target.value)}
                placeholder="Share a note, attach a file, or @mention"
                className="min-h-[80px] flex-1 resize-none rounded-2xl border border-white/5 bg-slate-950/40 px-4 py-3 text-sm text-white focus:border-purple-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSend}
                className="rounded-2xl bg-gradient-to-r from-indigo-500 to-pink-500 p-3 text-white shadow-glow"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Chat;

