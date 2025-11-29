import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Pod = { id: string; title: string; listeners?: number; medium?: string; vibe?: string };

type PodState = { pods: Pod[]; activePodId?: string };

const initialState: PodState = { pods: [], activePodId: undefined };

const slice = createSlice({
  name: 'pods',
  initialState,
  reducers: {
    setPods(state, action: PayloadAction<Pod[]>) {
      state.pods = action.payload;
    },
    setActivePod(state, action: PayloadAction<string>) {
      state.activePodId = action.payload;
    },
  },
});

export const { setPods, setActivePod } = slice.actions;
export default slice.reducer;
