import React from 'react';
import { AuthMethod } from '../store/authSlice';

interface ProviderConfig {
  id: AuthMethod;
  label: string;
  gradient: string;
  accent: string;
  icon: string;
}

interface SocialAuthButtonsProps {
  onProvider: (provider: AuthMethod) => void;
  disabled?: boolean;
}

const PROVIDERS: ProviderConfig[] = [
  { id: 'google', label: 'Continue with Google', gradient: 'from-rose-500 to-orange-400', accent: 'border-rose-400/60', icon: 'G' },
  { id: 'apple', label: 'Continue with Apple', gradient: 'from-gray-900 to-gray-700', accent: 'border-gray-500/60', icon: '' },
  { id: 'facebook', label: 'Continue with Facebook', gradient: 'from-blue-600 to-indigo-500', accent: 'border-blue-400/60', icon: 'f' },
  { id: 'x', label: 'Continue with X', gradient: 'from-slate-950 to-slate-800', accent: 'border-slate-500/60', icon: '×' },
];

const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({ onProvider, disabled }) => {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {PROVIDERS.map((provider) => (
        <button
          key={provider.id}
          type="button"
          disabled={disabled}
          onClick={() => onProvider(provider.id)}
          className={`group flex items-center gap-3 rounded-2xl border ${provider.accent} bg-slate-900/40 px-4 py-3 text-left text-sm font-medium transition hover:translate-y-[-2px] hover:shadow-glow disabled:opacity-60`}
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${provider.gradient} text-lg font-semibold text-white`}
          >
            {provider.icon}
          </span>
          <div>
            <p className="text-white/90">{provider.label}</p>
            <p className="text-xs text-white/50">Secure OAuth via {provider.id}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default SocialAuthButtons;

