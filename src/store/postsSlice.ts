import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Post {
  id: number;
  type: string;
  title: string;
  author: string;
  tags: string[];
  likes: number;
  comments: number;
  likedBy: string[];
  followedBy: string[];
}

interface PostsState {
  posts: Post[];
  questions: Post[];
}

const initialState: PostsState = {
  posts: [
    {
      id: 1,
      type: 'Question',
      title: 'How would you architect a community graph for millions of users?',
      author: 'Sofia Patel',
      tags: ['system-design', 'graph-db', 'scalability'],
      likes: 324,
      comments: 42,
      likedBy: [],
      followedBy: [],
    },
    {
      id: 2,
      type: 'Discussion',
      title: "What's your framework for designing delightful onboarding?",
      author: 'Marcus Reid',
      tags: ['product', 'ux', 'onboarding'],
      likes: 212,
      comments: 31,
      likedBy: [],
      followedBy: [],
    },
    {
      id: 3,
      type: 'Showcase',
      title: 'Launched my AI-moderated community hub – lessons learned',
      author: 'Elena Garcia',
      tags: ['ai', 'community', 'launch'],
      likes: 189,
      comments: 27,
      likedBy: [],
      followedBy: [],
    },
  ],
  questions: [
    {
      id: 1,
      type: 'Question',
      title: 'Designing a scalable notification system for 5M users',
      author: 'Alex Morgan',
      tags: ['system-design', 'event-driven', 'aws'],
      likes: 0,
      comments: 6,
      likedBy: [],
      followedBy: [],
    },
    {
      id: 2,
      type: 'Question',
      title: 'How do you build a trust & safety review workflow?',
      author: 'Jamie Lee',
      tags: ['moderation', 'ai', 'product'],
      likes: 0,
      comments: 3,
      likedBy: [],
      followedBy: [],
    },
    {
      id: 3,
      type: 'Question',
      title: 'Best practices for onboarding funnels in multi-sided communities?',
      author: 'Elena Garcia',
      tags: ['growth', 'product', 'ux'],
      likes: 0,
      comments: 8,
      likedBy: [],
      followedBy: [],
    },
    {
      id: 4,
      type: 'Question',
      title: "What's your approach to modeling community reputation?",
      author: 'Priya Nair',
      tags: ['data', 'machine-learning', 'experiments'],
      likes: 0,
      comments: 5,
      likedBy: [],
      followedBy: [],
    },
  ],
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<{ postId: number; userId: string; isQuestion?: boolean }>) => {
      const { postId, userId, isQuestion } = action.payload;
      const targetArray = isQuestion ? state.questions : state.posts;
      const post = targetArray.find((p) => p.id === postId);
      if (post) {
        const index = post.likedBy.indexOf(userId);
        if (index > -1) {
          post.likedBy.splice(index, 1);
          post.likes = Math.max(0, post.likes - 1);
        } else {
          post.likedBy.push(userId);
          post.likes += 1;
        }
      }
    },
    toggleFollow: (state, action: PayloadAction<{ postId: number; userId: string; isQuestion?: boolean }>) => {
      const { postId, userId, isQuestion } = action.payload;
      const targetArray = isQuestion ? state.questions : state.posts;
      const post = targetArray.find((p) => p.id === postId);
      if (post) {
        const index = post.followedBy.indexOf(userId);
        if (index > -1) {
          post.followedBy.splice(index, 1);
        } else {
          post.followedBy.push(userId);
        }
      }
    },
    addComment: (state, action: PayloadAction<{ postId: number; isQuestion?: boolean }>) => {
      const { postId, isQuestion } = action.payload;
      const targetArray = isQuestion ? state.questions : state.posts;
      const post = targetArray.find((p) => p.id === postId);
      if (post) {
        post.comments += 1;
      }
    },
  },
});

export const { toggleLike, toggleFollow, addComment } = postsSlice.actions;
export default postsSlice.reducer;

