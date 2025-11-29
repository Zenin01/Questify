import React from 'react';
import { useAppSelector, useAppDispatch } from '../hooks';
import { addCoins, spendCoins } from '../store/monetizationSlice';

const Wallet: React.FC = () => {
  const wallet = useAppSelector((s) => s.monetization.wallet);
  const dispatch = useAppDispatch();

  return (
    <div className="mx-auto max-w-md text-white">
      <h2 className="text-2xl font-semibold">Wallet</h2>
      <div className="mt-4 rounded-2xl border p-4 bg-white/5">
        <p className="text-sm">Balance</p>
        <h3 className="mt-2 text-3xl font-semibold">{wallet.balance} Coins</h3>
        <div className="mt-4 flex gap-3">
          <button onClick={() => dispatch(addCoins(100))} className="rounded-2xl bg-indigo-500 px-3 py-2">+100</button>
          <button onClick={() => dispatch(spendCoins(50))} className="rounded-2xl border px-3 py-2">-50</button>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
