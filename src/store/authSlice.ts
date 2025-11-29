import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthMethod = 'email' | 'google' | 'apple' | 'facebook' | 'x';
export type UserRole = 'student' | 'professor' | 'alumni' | 'industry' | 'recruiter';

export type VerificationStatus = 'unverified' | 'pending' | 'verified';

export interface SignupProfileDetails {
  institution?: string;
  department?: string;
  program?: string;
  currentYear?: string;
  graduationYear?: string;
  company?: string;
  jobTitle?: string;
  experienceYears?: string;
  interests: string[];
  skills: string[];
  mentorAvailability: boolean;
  verificationLink?: string;
  institutionalEmail?: string;
  linkedin?: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  followers: number;
  following: number;
  reputation: number;
  joinedDate: string;
  avatarColor: string;
  institution?: string;
  department?: string;
  program?: string;
  currentYear?: string;
  graduationYear?: string;
  company?: string;
  jobTitle?: string;
  experienceYears?: string;
  interests: string[];
  skills: string[];
  mentorAvailability: boolean;
  verificationLink?: string;
  institutionalEmail?: string;
  linkedin?: string;
  verificationStatus: VerificationStatus;
  profileCompletion: number;
}

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  authMethod: AuthMethod | null;
}

interface LoginPayload {
  email?: string;
  password?: string;
  name?: string;
  method?: AuthMethod;
  role?: UserRole;
}

interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  profile: SignupProfileDetails;
}

const generateId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const colorPalette = ['#6366f1', '#8b5cf6', '#ec4899', '#fbbf24', '#34d399'];

const pickColor = (seed: string) => {
  const hash = Array.from(seed).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colorPalette[hash % colorPalette.length];
};

const calculateProfileCompletion = (profile: SignupProfileDetails) => {
  const trackedFields: (keyof SignupProfileDetails)[] = [
    'institution',
    'department',
    'program',
    'currentYear',
    'graduationYear',
    'company',
    'jobTitle',
    'experienceYears',
    'verificationLink',
    'institutionalEmail',
    'linkedin',
  ];

  const filled = trackedFields.reduce((count, field) => {
    const value = profile[field];
    if (Array.isArray(value)) {
      return value.length ? count + 1 : count;
    }
    return value && value.toString().trim() ? count + 1 : count;
  }, 0);

  const interestScore = profile.interests && profile.interests.length ? 1 : 0;
  const skillScore = profile.skills && profile.skills.length ? 1 : 0;

  const totalFields = trackedFields.length + 2; // interests + skills
  return Math.round(((filled + interestScore + skillScore) / totalFields) * 100);
};

const createUserProfile = (overrides: Partial<AuthUser> = {}): AuthUser => ({
  id: overrides.id ?? generateId(),
  name: overrides.name ?? 'Questify Member',
  email: overrides.email ?? 'member@questify.dev',
  role: overrides.role ?? 'student',
  followers: overrides.followers ?? 1280,
  following: overrides.following ?? 320,
  reputation: overrides.reputation ?? 4820,
  joinedDate: overrides.joinedDate ?? '2021',
  avatarColor: overrides.avatarColor ?? pickColor(overrides.email ?? 'member@questify.dev'),
  institution: overrides.institution,
  department: overrides.department,
  program: overrides.program,
  currentYear: overrides.currentYear,
  graduationYear: overrides.graduationYear,
  company: overrides.company,
  jobTitle: overrides.jobTitle,
  experienceYears: overrides.experienceYears,
  interests: overrides.interests ?? [],
  skills: overrides.skills ?? [],
  mentorAvailability: overrides.mentorAvailability ?? false,
  verificationLink: overrides.verificationLink,
  institutionalEmail: overrides.institutionalEmail,
  linkedin: overrides.linkedin,
  verificationStatus: overrides.verificationStatus ?? 'unverified',
  profileCompletion: overrides.profileCompletion ?? 35,
});

const simulateDelay = async <T>(result: T, delay = 1200): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(result), delay));

const validateEmail = (email?: string) => {
  if (!email) throw new Error('Email is required');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) throw new Error('Please enter a valid email');
};

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4001/api';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password, name, method = 'email', role }: LoginPayload) => {
    if (method !== 'email') {
      throw new Error('Social login is handled via OAuth redirects');
    }

    validateEmail(email);
    if (!password) {
      throw new Error('Password is required');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || 'Unable to log in');
    }

    const data = await response.json(); // { token, user: { id, name, email } }

    try {
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }
    } catch (e) {
      // ignore storage errors (e.g. private mode)
    }

    const backendUser = data.user || {};

    const derivedName = name || backendUser.name || 'Questify Member';
    const derivedRole: UserRole = role ?? 'student';

    const profile = createUserProfile({
      id: backendUser.id,
      name: derivedName,
      email: backendUser.email || email!,
      role: derivedRole,
    });

    return { user: profile, method };
  }
);

// Login using an already-issued backend JWT (e.g., from OAuth redirect)
export const loginWithToken = createAsyncThunk(
  'auth/loginWithToken',
  async ({ token, method }: { token: string; method: AuthMethod }) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || 'Unable to fetch user profile');
    }

    const data = await response.json(); // { id, name, email }

    try {
      localStorage.setItem('authToken', token);
    } catch {
      // ignore storage errors
    }

    const profile = createUserProfile({
      id: data.id,
      name: data.name,
      email: data.email,
      role: 'student',
    });

    return { user: profile, method };
  }
);

export const signupUser = createAsyncThunk(
  'auth/signupUser',
  async ({ fullName, email, password, role, profile }: SignupPayload) => {
    validateEmail(email);
    if (!fullName.trim()) {
      throw new Error('Full name is required');
    }
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    const uppercase = /[A-Z]/.test(password);
    const numeric = /\d/.test(password);
    if (!uppercase || !numeric) {
      throw new Error('Password must include an uppercase letter and a number');
    }

    if (!role) {
      throw new Error('Please choose a role to continue');
    }

    // Call backend to actually create the user in the database
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fullName.trim(),
        email,
        password,
      }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.error || 'Unable to sign up');
    }

    const data = await response.json(); // { token, user: { id, name, email } }

    try {
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }
    } catch {
      // ignore storage errors (e.g. private mode)
    }

    const backendUser = data.user || {};

    const computedProfile = createUserProfile({
      id: backendUser.id,
      name: backendUser.name || fullName.trim(),
      email: backendUser.email || email,
      role,
      // you can still keep extended profile fields in Redux if you want
      institution: profile.institution,
      department: profile.department,
      program: profile.program,
      currentYear: profile.currentYear,
      graduationYear: profile.graduationYear,
      company: profile.company,
      jobTitle: profile.jobTitle,
      experienceYears: profile.experienceYears,
      interests: profile.interests ?? [],
      skills: profile.skills ?? [],
      mentorAvailability: profile.mentorAvailability ?? false,
      verificationLink: profile.verificationLink,
      institutionalEmail: profile.institutionalEmail,
      linkedin: profile.linkedin,
      verificationStatus:
        profile.verificationLink || profile.institutionalEmail ? 'pending' : 'unverified',
      profileCompletion: calculateProfileCompletion(profile),
    });

    return {
      user: computedProfile,
      method: 'email' as AuthMethod,
    };
  }
);

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
  authMethod: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.authMethod = null;
      state.error = null;
    },
    updateUser(state, action: PayloadAction<Partial<AuthUser>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.authMethod = action.payload.method;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unable to log in';
      })
      .addCase(loginWithToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithToken.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.authMethod = action.payload.method;
      })
      .addCase(loginWithToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unable to complete OAuth login';
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.authMethod = action.payload.method;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unable to sign up';
      });
  },
});

export const { logout, updateUser } = authSlice.actions;
export default authSlice.reducer;

