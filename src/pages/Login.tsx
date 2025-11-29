import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { loginUser, AuthMethod } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../hooks';

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validate = () => {
    if (!email.trim()) {
      setLocalError('Please enter your email');
      return false;
    }
    if (!password.trim()) {
      setLocalError('Please enter your password');
      return false;
    }
    setLocalError(null);
    return true;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    dispatch(loginUser({ email, password }));
  };

  const handleSocialLogin = (provider: AuthMethod) => {
    const baseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4001/api';
    window.location.href = `${baseUrl}/auth/${provider}`;
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 md:flex-row">
      <motion.section
        className="glass-panel flex-1 rounded-3xl border border-white/10 p-6 text-white shadow-2xl md:p-10"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Welcome back</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Sign in to Questify</h1>
        <p className="mt-4 text-sm text-white/60">
          Your personalized hub for communities, questions, and real-time chat.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm text-white/70" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
              placeholder="name@example.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label className="text-sm text-white/70" htmlFor="password">
              Password
            </label>
            <div className="mt-2 flex items-center rounded-2xl border border-white/10 bg-white/5 pr-2 focus-within:border-purple-400">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-transparent px-4 py-3 text-white focus:outline-none"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-xs font-semibold uppercase tracking-wide text-white/70"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-white/60">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded border-white/30 bg-transparent accent-purple-500"
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="font-semibold text-purple-300 transition hover:text-purple-200"
            >
              Forgot password?
            </Link>
          </div>

          {(localError || error) && (
            <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {localError || error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:translate-y-[-2px] disabled:opacity-60"
          >
            {loading ? 'Signing you in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/50">
          New to Questify?{' '}
          <Link to="/signup" className="font-semibold text-white">
            Create an account
          </Link>
        </p>
      </motion.section>

      <motion.section
        className="glass-panel flex-1 rounded-3xl border border-white/10 p-6 text-white shadow-2xl md:p-10"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">Social login</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">One-click sign in</h2>
          </div>
          <SocialAuthButtons onProvider={handleSocialLogin} disabled={loading} />

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5 text-sm text-white/60">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Why Questify?</p>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>• Protected routes & personalized dashboard</li>
              <li>• Real-time chat with emoji reactions</li>
              <li>• Communities, questions, and achievements</li>
            </ul>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Login;

