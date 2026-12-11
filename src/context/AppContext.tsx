import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserState } from '../types/pythonverse';

const STORAGE_KEY = 'pythonverse_user_state_v1';

const DEFAULT_USER_STATE: UserState = {
  name: 'Alex Rivera',
  handle: '@arivera',
  role: 'Python Developer & Researcher',
  theme: 'dark',
  completedLessonIds: ['les-f1-1', 'les-f1-2'],
  completedCheckpointsByLesson: {},
  solvedChallengeIds: ['ch-two-sum-pairs'],
  bookmarkedRoutes: [
    { route: '/docs/python-internals', title: 'Python Internals & Interpreters', category: 'Documentation' },
    { route: '/science/numpy', title: 'NumPy Array Computing', category: 'Scientific Python' },
    { route: '/projects/research?project=symplectic-nbody-physics-sim', title: 'Symplectic N-Body Orbital Simulation', category: 'Project' },
  ],
  enrolledTrackIds: ['track-fundamentals', 'track-intermediate', 'track-scientific', 'track-cs'],
  recentActivity: [
    { id: 'act-1', title: 'Completed: Strings, Slicing & Formatted Output', type: 'Lesson', timestamp: 'Today', route: '/learn/python-fundamentals/strings-fstrings-slicing' },
    { id: 'act-2', title: 'Solved: Two-Sum Index Pair', type: 'Challenge', timestamp: 'Yesterday', route: '/practice/challenges?selected=two-sum-pairs' },
    { id: 'act-3', title: 'Saved: Python Internals Reference', type: 'Bookmark', timestamp: '2 days ago', route: '/docs/python-internals' },
  ],
  achievements: [
    { id: 'ach-1', title: 'First Object Binding', description: 'Completed your first Python Fundamentals lesson.', earned: true },
    { id: 'ach-2', title: 'Algorithmic Initiate', description: 'Solved your first coding challenge.', earned: true },
    { id: 'ach-3', title: 'Vectorized Thinker', description: 'Complete a Scientific Computing lesson.', earned: false },
    { id: 'ach-4', title: 'Systems Architect', description: 'Complete 5 lessons across core and advanced tracks.', earned: false },
  ],
};

interface AppContextValue {
  user: UserState;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (t: 'dark' | 'light') => void;
  toggleLessonComplete: (lessonId: string, lessonTitle: string, route: string) => void;
  markLessonCheckpoint: (lessonId: string, checkpointId: string) => void;
  markChallengeSolved: (challengeId: string, challengeTitle: string, route: string) => void;
  toggleBookmark: (route: string, title: string, category: string) => void;
  isBookmarked: (route: string) => boolean;
  enrollTrack: (trackId: string) => void;
  updateProfile: (updates: Partial<Pick<UserState, 'name' | 'handle' | 'role'>>) => void;
  resetProgress: () => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserState>;
        return { ...DEFAULT_USER_STATE, ...parsed };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_USER_STATE;
  });

  const [isSearchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (user.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    setUser((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const setTheme = (theme: 'dark' | 'light') => {
    setUser((prev) => ({ ...prev, theme }));
  };

  const toggleLessonComplete = (lessonId: string, lessonTitle: string, route: string) => {
    setUser((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      const recentActivity = exists
        ? prev.recentActivity
        : [
            { id: `act-${Date.now()}`, title: `Completed: ${lessonTitle}`, type: 'Lesson', timestamp: 'Just now', route },
            ...prev.recentActivity.slice(0, 9),
          ];
      const achievements = prev.achievements.map((ach) => {
        if (ach.id === 'ach-4' && completedLessonIds.length >= 5) return { ...ach, earned: true };
        if (ach.id === 'ach-3' && lessonId.startsWith('les-sci')) return { ...ach, earned: true };
        return ach;
      });
      return { ...prev, completedLessonIds, recentActivity, achievements };
    });
  };

  const markLessonCheckpoint = (lessonId: string, checkpointId: string) => {
    setUser((prev) => {
      const currentMap = prev.completedCheckpointsByLesson || {};
      const existing = currentMap[lessonId] || [];
      if (existing.includes(checkpointId)) return prev;
      return {
        ...prev,
        completedCheckpointsByLesson: {
          ...currentMap,
          [lessonId]: [...existing, checkpointId],
        },
      };
    });
  };

  const markChallengeSolved = (challengeId: string, challengeTitle: string, route: string) => {
    setUser((prev) => {
      if (prev.solvedChallengeIds.includes(challengeId)) return prev;
      return {
        ...prev,
        solvedChallengeIds: [...prev.solvedChallengeIds, challengeId],
        recentActivity: [
          { id: `act-${Date.now()}`, title: `Solved: ${challengeTitle}`, type: 'Challenge', timestamp: 'Just now', route },
          ...prev.recentActivity.slice(0, 9),
        ],
      };
    });
  };

  const toggleBookmark = (route: string, title: string, category: string) => {
    setUser((prev) => {
      const exists = prev.bookmarkedRoutes.some((b) => b.route === route);
      const bookmarkedRoutes = exists
        ? prev.bookmarkedRoutes.filter((b) => b.route !== route)
        : [{ route, title, category }, ...prev.bookmarkedRoutes];
      return { ...prev, bookmarkedRoutes };
    });
  };

  const isBookmarked = (route: string) => user.bookmarkedRoutes.some((b) => b.route === route);

  const enrollTrack = (trackId: string) => {
    setUser((prev) =>
      prev.enrolledTrackIds.includes(trackId)
        ? prev
        : { ...prev, enrolledTrackIds: [...prev.enrolledTrackIds, trackId] }
    );
  };

  const updateProfile = (updates: Partial<Pick<UserState, 'name' | 'handle' | 'role'>>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const resetProgress = () => {
    setUser((prev) => ({
      ...DEFAULT_USER_STATE,
      theme: prev.theme,
      completedLessonIds: [],
      completedCheckpointsByLesson: {},
      solvedChallengeIds: [],
      recentActivity: [],
    }));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        theme: user.theme,
        toggleTheme,
        setTheme,
        toggleLessonComplete,
        markLessonCheckpoint,
        markChallengeSolved,
        toggleBookmark,
        isBookmarked,
        enrollTrack,
        updateProfile,
        resetProgress,
        isSearchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
