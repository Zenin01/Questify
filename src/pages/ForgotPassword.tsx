import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      setError('Please enter a valid email address');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <motion.div
      className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-white shadow-2xl md:p-10"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="text-sm uppercase tracking-[0.3em] text-white/50">Reset password</p>
      <h1 className="mt-2 text-3xl font-semibold text-white">Need a new password?</h1>
      <p className="mt-4 text-sm text-white/60">
        Enter the email associated with your Questify account. We’ll send you a secure reset link.
      </p>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm text-white/70" htmlFor="resetEmail">
            Email address
          </label>
          <input
            id="resetEmail"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-400 focus:outline-none"
            placeholder="you@example.com"
          />
        </div>

        {error && <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}

        {submitted && !error && (
          <p className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            We’ve sent a reset link to {email}. Please check your inbox.
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-glow transition hover:translate-y-[-2px]"
        >
          Send reset link
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-white/50">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-white">
          Back to login
        </Link>
      </p>
    </motion.div>
  );
};

export default ForgotPassword;

