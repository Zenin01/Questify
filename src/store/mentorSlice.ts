import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type MentorTier = 'Tier 1' | 'Tier 2' | 'Tier 3';
export type MentorRole = 'Faculty' | 'Alumni' | 'Peer Mentor';

export interface MentorProfile {
  id: string;
  name: string;
  role: MentorRole;
  institution: string;
  tier: MentorTier;
  expertise: string[];
  focusTracks: string[];
  bio: string;
  availability: string[];
  channels: ('Async' | 'Live Session' | 'Office Hour')[];
  responseTime: string;
  avatarSeed: string;
}

export interface MentorProgram {
  id: string;
  title: string;
  description: string;
  hosts: string[];
  seats: number;
  format: 'Cohort' | 'Sprint' | 'Office Hours';
}

export interface MentorRequest {
  id: string;
  mentorId: string;
  topic: string;
  preferredFormat: 'Async' | 'Live Session' | 'Office Hours';
  context: string;
  submittedAt: string;
  status: 'Pending' | 'Accepted' | 'Scheduled';
}

interface MentorState {
  mentors: MentorProfile[];
  programs: MentorProgram[];
  requests: MentorRequest[];
  lastSubmittedRequestId: string | null;
}

const mentorProfiles: MentorProfile[] = [
  {
    id: 'mentor-iitd-faculty',
    name: 'Prof. Mira Desai',
    role: 'Faculty',
    institution: 'IIT Delhi',
    tier: 'Tier 1',
    expertise: ['Distributed Systems', 'Systems Design', 'Startups'],
    focusTracks: ['Backend Mastery', 'Systems Interviews'],
    bio: 'Leads the Systems Lab at IIT Delhi, coaching founders on resilient architecture.',
    availability: ['Tonight · 9:00 PM IST', 'Sat · 11:00 AM IST'],
    channels: ['Live Session', 'Async'],
    responseTime: '< 6 hrs',
    avatarSeed: 'MD',
  },
  {
    id: 'mentor-iimb-alumni',
    name: 'Arjun Malhotra',
    role: 'Alumni',
    institution: 'IIM Bangalore',
    tier: 'Tier 1',
    expertise: ['Product Strategy', 'Career Navigation', 'Storytelling'],
    focusTracks: ['PM Interviews', 'Leadership'],
    bio: 'PM at a top FAANG company helping students craft product narratives.',
    availability: ['Daily · 7:30 PM IST'],
    channels: ['Async', 'Office Hour'],
    responseTime: '< 3 hrs',
    avatarSeed: 'AM',
  },
  {
    id: 'mentor-tier3-peer',
    name: 'Saanvi Rao',
    role: 'Peer Mentor',
    institution: 'Govt. Engineering College, Hassan',
    tier: 'Tier 3',
    expertise: ['AI/ML', 'Scholarships', 'Portfolio'],
    focusTracks: ['AI Crashpath', 'Research Apprentice'],
    bio: 'Community builder who cracked NVIDIA scholarship while studying in a tier-3 college.',
    availability: ['Mon/Wed/Fri · 10:00 PM IST'],
    channels: ['Async', 'Live Session'],
    responseTime: '< 2 hrs',
    avatarSeed: 'SR',
  },
  {
    id: 'mentor-nit-faculty',
    name: 'Dr. Kabir Jain',
    role: 'Faculty',
    institution: 'NIT Trichy',
    tier: 'Tier 2',
    expertise: ['Robotics', 'Hardware', 'Research Methods'],
    focusTracks: ['Robotics Foundry'],
    bio: 'Runs interdisciplinary robotics studio mentoring deep-tech builders.',
    availability: ['Thu · 8:00 PM IST'],
    channels: ['Office Hour'],
    responseTime: '< 12 hrs',
    avatarSeed: 'KJ',
  },
];

const mentorPrograms: MentorProgram[] = [
  {
    id: 'program-bridge',
    title: 'Bridge Classroom',
    description: 'Tier-3 learners pair with IIT faculty & alumni for 4-week systems design quests.',
    hosts: ['Prof. Mira Desai', 'Arjun Malhotra'],
    seats: 40,
    format: 'Cohort',
  },
  {
    id: 'program-safe-space',
    title: 'Courage Circles',
    description: 'Anonymous peer-facilitated circles for life & identity questions, with mental health coaches on standby.',
    hosts: ['Questify Support Team'],
    seats: 12,
    format: 'Sprint',
  },
  {
    id: 'program-office-hours',
    title: 'Open Office Hours',
    description: 'Drop-in weekly office hours with corporate alumni for resume, interview, and portfolio feedback.',
    hosts: ['Corporate Alumni Guild'],
    seats: 120,
    format: 'Office Hours',
  },
];

const initialState: MentorState = {
  mentors: mentorProfiles,
  programs: mentorPrograms,
  requests: [],
  lastSubmittedRequestId: null,
};

interface RequestSessionPayload {
  mentorId: string;
  topic: string;
  preferredFormat: MentorRequest['preferredFormat'];
  context: string;
}

const mentorSlice = createSlice({
  name: 'mentor',
  initialState,
  reducers: {
    requestSession: (state, action: PayloadAction<RequestSessionPayload>) => {
      const newRequest: MentorRequest = {
        id: `req-${Date.now()}`,
        mentorId: action.payload.mentorId,
        topic: action.payload.topic,
        preferredFormat: action.payload.preferredFormat,
        context: action.payload.context,
        submittedAt: new Date().toISOString(),
        status: 'Pending',
      };
      state.requests.unshift(newRequest);
      state.lastSubmittedRequestId = newRequest.id;
    },
    acknowledgeRequest: (state) => {
      state.lastSubmittedRequestId = null;
    },
    updateRequestStatus: (
      state,
      action: PayloadAction<{ id: string; status: MentorRequest['status'] }>
    ) => {
      const request = state.requests.find((item) => item.id === action.payload.id);
      if (request) {
        request.status = action.payload.status;
      }
    },
  },
});

export const { requestSession, acknowledgeRequest, updateRequestStatus } = mentorSlice.actions;
export default mentorSlice.reducer;


