import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Wallet = { balance: number };

type MonetizationState = { wallet: Wallet; badges: string[] };

const initialState: MonetizationState = { wallet: { balance: 0 }, badges: [] };

const slice = createSlice({
  name: 'monetization',
  initialState,
  reducers: {
    addCoins(state, action: PayloadAction<number>) {
      state.wallet.balance += action.payload;
    },
    spendCoins(state, action: PayloadAction<number>) {
      state.wallet.balance = Math.max(0, state.wallet.balance - action.payload);
    },
    awardBadge(state, action: PayloadAction<string>) {
      if (!state.badges.includes(action.payload)) state.badges.push(action.payload);
    },
  },
});

export const { addCoins, spendCoins, awardBadge } = slice.actions;
export default slice.reducer;
