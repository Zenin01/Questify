import React, { useEffect, useMemo, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import PageTransitionOverlay from './components/PageTransitionOverlay';
import QuickNavigator, { QuickNavItem } from './components/QuickNavigator';
import ExperienceDock from './components/ExperienceDock';
import JourneyPulse from './components/JourneyPulse';
import FocusModeToggle from './components/FocusModeToggle';
import PageProgressBar from './components/PageProgressBar';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Communities from './pages/Communities';
import Profile from './pages/Profile';
import Questions from './pages/Questions';
import MentorMesh from './pages/MentorMesh';
import SafeVoice from './pages/SafeVoice';
import QuestBoard from './pages/QuestBoard';
import BattlePass from './pages/BattlePass';
import VoiceLounge from './pages/VoiceLounge';
import Wallet from './pages/Wallet';
import OAuthSuccess from './pages/OAuthSuccess';
import { useAppSelector } from './hooks';
import useRouteVelocity from './hooks/useRouteVelocity';

const PageContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    className="h-full w-full"
    style={{ willChange: 'opacity, transform', transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const App: React.FC = () => {
  const location = useLocation();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const chromeHiddenPaths = new Set(['/login', '/signup', '/forgot-password']);
  const showChrome = isAuthenticated && !chromeHiddenPaths.has(location.pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showQuickNav, setShowQuickNav] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const routeProgress = useRouteVelocity();

  useEffect(() => {
    setIsTransitioning(true);
    const timeout = window.setTimeout(() => setIsTransitioning(false), 250);
    return () => window.clearTimeout(timeout);
  }, [location]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const isMetaK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (isMetaK) {
        event.preventDefault();
        setShowQuickNav((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setShowQuickNav(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const quickNavItems: QuickNavItem[] = useMemo(
    () => [
      { label: 'Home', description: 'Personalized dashboard & highlights', href: '/home' },
      { label: 'Mentor Mesh', description: 'Connect with faculty, alumni, peer mentors', href: '/mentors', badge: 'Mentor' },
      { label: 'SafeVoice', description: 'Share anonymously & reach courage circles', href: '/safe-voice', badge: 'Support' },
      { label: 'Questions', description: 'Deep Q&A threads & search', href: '/questions' },
      { label: 'Communities', description: 'Discover clubs & join trending cohorts', href: '/communities' },
      { label: 'Chat', description: 'Discord-style live rooms', href: '/chat' },
      { label: 'Profile', description: 'Achievements, activity, and stats', href: '/profile' },
    ],
    []
  );

  const shouldShowChrome = showChrome && !focusMode;

  return (
    <div
      className={`relative min-h-screen overflow-hidden bg-slate-950 text-white ${
        focusMode ? 'focus-mode' : ''
      }`}
    >
      <PageProgressBar progress={routeProgress} />
      <PageTransitionOverlay active={isTransitioning} />
      <QuickNavigator open={showQuickNav} onClose={() => setShowQuickNav(false)} items={quickNavItems} />
      <div className="background-orb background-orb--primary" />
      <div className="background-orb background-orb--secondary" />

      <div className="relative z-10 flex min-h-screen flex-col">
        {shouldShowChrome && <Header />}
        <main className="flex-1 px-4 py-6 md:px-8 md:py-10">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={<Navigate to={isAuthenticated ? '/home' : '/login'} replace />}
              />
              <Route
                path="/login"
                element={
                  <PageContainer>
                    <Login />
                  </PageContainer>
                }
              />
              <Route
                path="/signup"
                element={
                  <PageContainer>
                    <SignUp />
                  </PageContainer>
                }
              />
              <Route
                path="/oauth-success"
                element={
                  <PageContainer>
                    <OAuthSuccess />
                  </PageContainer>
                }
              />

              <Route
                element={
                  <PageContainer>
                    <SignUp />
                  </PageContainer>
                }
              />
              <Route
                path="/forgot-password"
                element={
                  <PageContainer>
                    <ForgotPassword />
                  </PageContainer>
                }
              />

              <Route element={<ProtectedRoute />}>
                <Route
                  path="/home"
                  element={
                    <PageContainer>
                      <Home />
                    </PageContainer>
                  }
                />
                <Route
                  path="/chat"
                  element={
                    <PageContainer>
                      <Chat />
                    </PageContainer>
                  }
                />
                <Route
                  path="/communities"
                  element={
                    <PageContainer>
                      <Communities />
                    </PageContainer>
                  }
                />
                <Route
                  path="/quests"
                  element={
                    <PageContainer>
                      <QuestBoard />
                    </PageContainer>
                  }
                />
                <Route
                  path="/battle-pass"
                  element={
                    <PageContainer>
                      <BattlePass />
                    </PageContainer>
                  }
                />
                <Route
                  path="/voice"
                  element={
                    <PageContainer>
                      <VoiceLounge />
                    </PageContainer>
                  }
                />
                <Route
                  path="/wallet"
                  element={
                    <PageContainer>
                      <Wallet />
                    </PageContainer>
                  }
                />
                <Route
                  path="/questions"
                  element={
                    <PageContainer>
                      <Questions />
                    </PageContainer>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <PageContainer>
                      <Profile />
                    </PageContainer>
                  }
                />
                <Route
                  path="/mentors"
                  element={
                    <PageContainer>
                      <MentorMesh />
                    </PageContainer>
                  }
                />
                <Route
                  path="/safe-voice"
                  element={
                    <PageContainer>
                      <SafeVoice />
                    </PageContainer>
                  }
                />
              </Route>

              <Route
                path="*"
                element={<Navigate to={isAuthenticated ? '/home' : '/login'} replace />}
              />
            </Routes>
          </AnimatePresence>
        </main>
        {shouldShowChrome && <JourneyPulse />}
        {shouldShowChrome && <ExperienceDock />}
        {shouldShowChrome && <Footer />}
        {showChrome && (
          <div className="fixed bottom-6 right-6 z-40">
            <FocusModeToggle enabled={focusMode} onToggle={() => setFocusMode((prev) => !prev)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
