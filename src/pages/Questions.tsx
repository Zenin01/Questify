import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks';
import { toggleLike, toggleFollow, addComment } from '../store/postsSlice';

interface Question {
  id: number;
  title: string;
  author: string;
  tags: string[];
  answers: number;
  views: number;
  solved: boolean;
  summary: string;
  updated: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    title: 'Designing a scalable notification system for 5M users',
    author: 'Alex Morgan',
    tags: ['system-design', 'event-driven', 'aws'],
    answers: 6,
    views: 18_400,
    solved: true,
    summary: 'Need to handle fan-out, retries, batching, and preference storage.',
    updated: '2h ago',
  },
  {
    id: 2,
    title: 'How do you build a trust & safety review workflow?',
    author: 'Jamie Lee',
    tags: ['moderation', 'ai', 'product'],
    answers: 3,
    views: 6_210,
    solved: false,
    summary: 'Looking for frameworks to triage abuse reports with humans-in-the-loop.',
    updated: '4h ago',
  },
  {
    id: 3,
    title: 'Best practices for onboarding funnels in multi-sided communities?',
    author: 'Elena Garcia',
    tags: ['growth', 'product', 'ux'],
    answers: 8,
    views: 12_050,
    solved: true,
    summary: 'Balancing creator vs. member onboarding; need metrics and guardrails.',
    updated: '1d ago',
  },
  {
    id: 4,
    title: 'What’s your approach to modeling community reputation?',
    author: 'Priya Nair',
    tags: ['data', 'machine-learning', 'experiments'],
    answers: 5,
    views: 8_710,
    solved: false,
    summary: 'Need to avoid inflation while rewarding depth and diversity of contributions.',
    updated: '3d ago',
  },
];

const tagFilters = ['system-design', 'product', 'growth', 'ai', 'experiments'];
const sortOptions = [
  { id: 'newest', label: 'Newest' },
  { id: 'views', label: 'Most viewed' },
  { id: 'answers', label: 'Most answered' },
];

const Questions: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const questionsFromStore = useAppSelector((state) => state.posts.questions);
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState(sortOptions[0].id);
  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});
  const [showCommentInput, setShowCommentInput] = useState<{ [key: number]: boolean }>({});

  const handleLike = (questionId: number) => {
    if (user?.id) {
      dispatch(toggleLike({ postId: questionId, userId: user.id, isQuestion: true }));
    }
  };

  const handleFollow = (questionId: number) => {
    if (user?.id) {
      dispatch(toggleFollow({ postId: questionId, userId: user.id, isQuestion: true }));
    }
  };

  const handleComment = (questionId: number) => {
    const comment = commentInputs[questionId]?.trim();
    if (comment && user?.id) {
      dispatch(addComment({ postId: questionId, isQuestion: true }));
      setCommentInputs((prev) => ({ ...prev, [questionId]: '' }));
      setShowCommentInput((prev) => ({ ...prev, [questionId]: false }));
    }
  };

  const isLiked = (questionId: number) => {
    const question = questionsFromStore.find((q) => q.id === questionId);
    return question && user?.id ? question.likedBy.includes(user.id) : false;
  };

  const isFollowed = (questionId: number) => {
    const question = questionsFromStore.find((q) => q.id === questionId);
    return question && user?.id ? question.followedBy.includes(user.id) : false;
  };

  const mergedQuestions = useMemo(() => {
    return QUESTIONS.map((q) => {
      const storeQuestion = questionsFromStore.find((sq) => sq.id === q.id);
      return {
        ...q,
        likes: storeQuestion?.likes ?? 0,
        comments: storeQuestion?.comments ?? q.answers,
      };
    });
  }, [questionsFromStore]);

  const filteredQuestions = useMemo(() => {
    let result = mergedQuestions;

    if (activeTag) {
      result = result.filter((question) => question.tags.includes(activeTag));
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (question) =>
          question.title.toLowerCase().includes(query) ||
          question.summary.toLowerCase().includes(query)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'views') return b.views - a.views;
      if (sortBy === 'answers') return b.answers - a.answers;
      return b.id - a.id;
    });

    return result;
  }, [search, activeTag, sortBy, mergedQuestions]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 text-white">
      <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Questions</p>
            <h1 className="mt-2 text-3xl font-semibold">Top strategic questions this week</h1>
          </div>
          <div className="flex gap-2">
            {sortOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSortBy(option.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
                  sortBy === option.id ? 'bg-white/90 text-slate-900' : 'bg-white/10 text-white/70'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row">
          <input
            type="search"
            placeholder="Search by title, summary, or tag..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
          />
          <div className="flex flex-wrap gap-2 text-xs">
            {tagFilters.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                className={`rounded-full px-4 py-2 ${
                  activeTag === tag ? 'bg-purple-500 text-white' : 'bg-white/10 text-white/70'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredQuestions.map((question) => (
          <motion.article
            key={question.id}
            whileHover={{ translateY: -4 }}
            className="rounded-3xl border border-white/5 bg-slate-900/60 p-6 shadow-lg"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-white/50">
              <span className="text-white/80">Asked by {question.author}</span>
              <span>·</span>
              <span>{question.updated}</span>
              {question.solved && (
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-200">
                  Solved
                </span>
              )}
            </div>
            <h2 className="mt-3 text-2xl font-semibold">{question.title}</h2>
            <p className="mt-2 text-white/60">{question.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/50">
              {question.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/5 px-3 py-1">
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={() => handleLike(question.id)}
                className={`flex items-center gap-2 transition ${
                  isLiked(question.id) ? 'text-purple-400' : 'text-white/70 hover:text-white'
                }`}
              >
                <span>👍</span>
                <span>{question.likes}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCommentInput((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
                className="flex items-center gap-2 text-white/70 hover:text-white transition"
              >
                <span>💬</span>
                <span>{question.comments} answers</span>
              </button>
              <span className="text-white/70">👁️ {question.views.toLocaleString()} views</span>
              <button
                type="button"
                onClick={() => handleFollow(question.id)}
                className={`transition ${
                  isFollowed(question.id)
                    ? 'text-emerald-400 hover:text-emerald-300'
                    : 'text-purple-300 hover:text-purple-200'
                }`}
              >
                {isFollowed(question.id) ? '✓ Following' : 'Follow thread →'}
              </button>
            </div>
            {showCommentInput[question.id] && (
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={commentInputs[question.id] || ''}
                  onChange={(e) =>
                    setCommentInputs((prev) => ({ ...prev, [question.id]: e.target.value }))
                  }
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleComment(question.id);
                    }
                  }}
                  placeholder="Add your answer or comment..."
                  className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-purple-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleComment(question.id)}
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
  );
};

export default Questions;

