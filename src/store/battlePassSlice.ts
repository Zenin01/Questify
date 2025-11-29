import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Tier = { tier: string; reward: string; status: string };

type BattlePassState = {
  seasonId?: string;
  xp: number;
  tiers: Tier[];
};

const initialState: BattlePassState = {
  seasonId: undefined,
  xp: 0,
  tiers: [],
};

const slice = createSlice({
  name: 'battlePass',
  initialState,
  reducers: {
    setSeason(state, action: PayloadAction<{ id: string; tiers: Tier[] }>) {
      state.seasonId = action.payload.id;
      state.tiers = action.payload.tiers;
    },
    addXP(state, action: PayloadAction<number>) {
      state.xp += action.payload;
    },
    claimTier(state, action: PayloadAction<string>) {
      const t = state.tiers.find((x) => x.tier === action.payload);
      if (t) t.status = 'Claimed';
    },
  },
});

export const { setSeason, addXP, claimTier } = slice.actions;
export default slice.reducer;
