import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { apiFetch } from '../utils/apiClient';

export type Quest = {
  id: string;
  title: string;
  difficulty?: string;
  rewards?: string;
  checkpoints?: string[];
  progress?: number; // 0-100
};

type QuestState = {
  available: Quest[];
  active: Quest[];
  completed: Quest[];
  loading: boolean;
  error: string | null;
};

const initialState: QuestState = {
  available: [],
  active: [],
  completed: [],
  loading: false,
  error: null,
};

// Load quest definitions from backend /api/quests
export const fetchQuests = createAsyncThunk('quests/fetchQuests', async () => {
  const data = await apiFetch<Quest[]>('/quests');
  return data;
});

const questSlice = createSlice({
  name: 'quests',
  initialState,
  reducers: {
    setAvailable(state, action: PayloadAction<Quest[]>) {
      state.available = action.payload;
    },
    acceptQuest(state, action: PayloadAction<string>) {
      const quest = state.available.find((q) => q.id === action.payload);
      if (quest) {
        state.active.push({ ...quest, progress: 0 });
      }
    },
    updateProgress(state, action: PayloadAction<{ id: string; progress: number }>) {
      const q = state.active.find((x) => x.id === action.payload.id);
      if (q) q.progress = action.payload.progress;
    },
    completeQuest(state, action: PayloadAction<string>) {
      const idx = state.active.findIndex((x) => x.id === action.payload);
      if (idx >= 0) {
        const [finished] = state.active.splice(idx, 1);
        state.completed.push({ ...finished, progress: 100 });
      }
    },
    abandonQuest(state, action: PayloadAction<string>) {
      state.active = state.active.filter((x) => x.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuests.fulfilled, (state, action) => {
        state.loading = false;
        state.available = action.payload;
      })
      .addCase(fetchQuests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unable to load quests';
      });
  },
});

export const { setAvailable, acceptQuest, updateProgress, completeQuest, abandonQuest } = questSlice.actions;
export default questSlice.reducer;
