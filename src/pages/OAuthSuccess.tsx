import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import { AuthMethod, loginWithToken } from '../store/authSlice';

const OAuthSuccess: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const provider = (params.get('provider') || 'google') as AuthMethod;

    if (!token) {
      setError('Missing token from OAuth provider. Please try logging in again.');
      return;
    }

    dispatch(loginWithToken({ token, method: provider }))
      .unwrap()
      .then(() => {
        navigate('/home', { replace: true });
      })
      .catch((err: Error) => {
        setError(err.message || 'Unable to complete login.');
      });
  }, [dispatch, location.search, navigate]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center text-white">
      <h1 className="text-2xl font-semibold">Finishing sign in…</h1>
      {!error && <p className="text-sm text-white/70">Connecting your account and preparing your dashboard.</p>}
      {error && (
        <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      )}
    </div>
  );
};

export default OAuthSuccess;
