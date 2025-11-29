import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SafeVoiceCategory =
  | 'Academic Stress'
  | 'Career Doubt'
  | 'Family'
  | 'Identity'
  | 'Mental Health'
  | 'Financial'
  | 'Relationships';

export interface SafeVoiceEntry {
  id: string;
  title: string;
  details: string;
  category: SafeVoiceCategory;
  submittedAt: string;
  allowFollowUp: boolean;
  status: 'Waiting' | 'Matched' | 'In Progress';
  responseCount: number;
  likes: number;
  likedBy: string[];
}

export interface SupportResource {
  id: string;
  label: string;
  description: string;
  channel: 'Chat' | 'Call' | 'Article' | 'Workshop';
  availability: string;
}

interface SafeVoiceState {
  entries: SafeVoiceEntry[];
  resources: SupportResource[];
  copingPrompts: string[];
  lastSubmissionId: string | null;
}

const sampleEntries: SafeVoiceEntry[] = [
  {
    id: 'sv-entry-1',
    title: 'Parents want me to give up CS dream',
    details:
      "Tier-3 college student here. I'm the first engineer in my town and the financial pressure is real. Need advice from someone who has navigated similar expectations.",
    category: 'Family',
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    allowFollowUp: true,
    status: 'Matched',
    responseCount: 7,
    likes: 0,
    likedBy: [],
  },
  {
    id: 'sv-entry-2',
    title: 'Anonymous: anxiety before placements',
    details:
      'I freeze during mock interviews and feel like my college brand is against me. Looking for breathing techniques or alumni hacks that helped.',
    category: 'Mental Health',
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    allowFollowUp: false,
    status: 'In Progress',
    responseCount: 4,
    likes: 0,
    likedBy: [],
  },
];

const sampleResources: SupportResource[] = [
  {
    id: 'resource-helpline',
    label: '24x7 Helpline with Counselors',
    description: 'Certified counselors trained in student-first trauma support.',
    channel: 'Call',
    availability: 'Always On · +91 8600-QUEST',
  },
  {
    id: 'resource-circle',
    label: 'Courage Circle (Anonymous)',
    description: 'Weekly audio circles moderated by mental health coaches.',
    channel: 'Workshop',
    availability: 'Fridays · 9:30 PM IST',
  },
  {
    id: 'resource-guide',
    label: 'Self-Compassion Playbook',
    description: 'Micro-practices to calm spirals during exams, interviews, or conflicts.',
    channel: 'Article',
    availability: 'Read anytime · 7 min',
  },
];

const copingPrompts = [
  'Breathe in for 4, hold for 4, out for 6 — repeat 5 times.',
  'Write one sentence about what you can control right now.',
  'Text a friend, “Thinking of you.” Giving warmth can calm the nervous system.',
];

const initialState: SafeVoiceState = {
  entries: sampleEntries,
  resources: sampleResources,
  copingPrompts,
  lastSubmissionId: null,
};

interface SubmitEntryPayload {
  title: string;
  details: string;
  category: SafeVoiceCategory;
  allowFollowUp: boolean;
}

const safeVoiceSlice = createSlice({
  name: 'safeVoice',
  initialState,
  reducers: {
    submitEntry: (state, action: PayloadAction<SubmitEntryPayload>) => {
      const newEntry: SafeVoiceEntry = {
        id: `sv-${Date.now()}`,
        title: action.payload.title,
        details: action.payload.details,
        category: action.payload.category,
        submittedAt: new Date().toISOString(),
        allowFollowUp: action.payload.allowFollowUp,
        status: 'Waiting',
        responseCount: 0,
        likes: 0,
        likedBy: [],
      };
      state.entries.unshift(newEntry);
      state.lastSubmissionId = newEntry.id;
    },
    acknowledgeSubmission: (state) => {
      state.lastSubmissionId = null;
    },
    markAsSupported: (state, action: PayloadAction<{ id: string }>) => {
      const entry = state.entries.find((item) => item.id === action.payload.id);
      if (entry) {
        entry.status = 'In Progress';
      }
    },
    toggleLike: (state, action: PayloadAction<{ entryId: string; userId: string }>) => {
      const entry = state.entries.find((item) => item.id === action.payload.entryId);
      if (entry) {
        const index = entry.likedBy.indexOf(action.payload.userId);
        if (index > -1) {
          entry.likedBy.splice(index, 1);
          entry.likes = Math.max(0, entry.likes - 1);
        } else {
          entry.likedBy.push(action.payload.userId);
          entry.likes += 1;
        }
      }
    },
    addResponse: (state, action: PayloadAction<{ entryId: string }>) => {
      const entry = state.entries.find((item) => item.id === action.payload.entryId);
      if (entry) {
        entry.responseCount += 1;
      }
    },
  },
});

export const { submitEntry, acknowledgeSubmission, markAsSupported, toggleLike, addResponse } = safeVoiceSlice.actions;
export default safeVoiceSlice.reducer;


