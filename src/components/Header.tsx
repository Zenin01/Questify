import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { logout } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../hooks';

const NAV_LINKS = [
  { to: '/home', label: 'Home' },
  { to: '/mentors', label: 'Mentor Mesh' },
  { to: '/safe-voice', label: 'SafeVoice' },
  { to: '/questions', label: 'Questions' },
  { to: '/communities', label: 'Communities' },
  { to: '/chat', label: 'Chat' },
  { to: '/profile', label: 'Profile' },
];

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const renderLinks = (onClick?: () => void) =>
    NAV_LINKS.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        onClick={onClick}
        className={({ isActive }) =>
          [
            'rounded-full px-4 py-2 text-sm font-medium transition',
            isActive ? 'bg-white/10 text-white shadow-glow' : 'text-white/70 hover:text-white',
          ].join(' ')
        }
      >
        {link.label}
      </NavLink>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-2 shadow-glow">
            <span className="text-lg font-black uppercase tracking-widest">QF</span>
          </div>
          <div>
            <p className="text-lg font-semibold text-white">Questify</p>
            <p className="text-xs text-white/50">Community Intelligence Hub</p>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">{renderLinks()}</nav>

        <div className="flex items-center gap-4">
          <div className="hidden text-right text-xs md:block">
            <p className="font-semibold text-white">{user?.name ?? 'Questify Member'}</p>
            <p className="text-white/50">{user?.reputation ?? 0} reputation</p>
          </div>
          <div className="hidden h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold uppercase text-white md:flex">
            {user?.name?.[0] ?? 'Q'}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="hidden rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:translate-y-[-1px] md:inline-flex"
          >
            Logout
          </button>
          <button
            type="button"
            className="inline-flex rounded-full border border-white/10 p-2 text-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/5 bg-slate-900/90 px-4 py-4 backdrop-blur">
          <div className="flex flex-col gap-2 text-sm">{renderLinks(() => setMenuOpen(false))}</div>
          <button
            type="button"
            className="mt-4 w-full rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-3 text-sm font-semibold text-white"
            onClick={() => {
              setMenuOpen(false);
              handleLogout();
            }}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;

