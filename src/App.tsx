import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomePage } from './pages/HomePage';
import { LearnCatalogPage } from './pages/LearnCatalogPage';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { LessonWorkspacePage } from './pages/LessonWorkspacePage';
import { PracticePage } from './pages/PracticePage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { DocsPage } from './pages/DocsPage';
import { DomainFocusPage, ExplorePage, ScienceCenterPage } from './pages/ExploreSciencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import {
  CareerPage,
  CommunityPage,
  GlossaryPage,
  PeoplePage,
  RoadmapsPage,
} from './pages/ResourcesPage';
import {
  AdminCMSPage,
  BookmarksPage,
  DashboardPage,
  ProfilePage,
  SettingsPage,
} from './pages/UserPortalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
      <p className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15]">404 · Route not found</p>
      <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
        Page not found in PythonVerse
      </h1>
      <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
        Return to the home ecosystem or browse the structured learning catalog.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
        >
          Go home
        </Link>
        <Link
          to="/learn"
          className="px-4 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors"
        >
          Browse courses
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAFAFB] text-[#0B1120] dark:bg-[#08090C] dark:text-[#F4F5F7] transition-colors">
          <Navbar />
          <GlobalSearchModal />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* Learning */}
              <Route path="/learn" element={<LearnCatalogPage />} />
              <Route path="/learn/:trackSlug" element={<CourseOverviewPage />} />
              <Route path="/learn/:trackSlug/:lessonSlug" element={<LessonWorkspacePage />} />

              {/* Practice & Playground */}
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/practice/challenges" element={<PracticePage />} />
              <Route path="/practice/quizzes" element={<PracticePage />} />
              <Route path="/practice/assessments" element={<PracticePage />} />
              <Route path="/playground" element={<PlaygroundPage />} />

              {/* Documentation / Encyclopedia */}
              <Route path="/docs" element={<DocsPage />} />
              <Route path="/docs/:docSlug" element={<DocsPage />} />

              {/* Exploration & Scientific Python */}
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/science" element={<ScienceCenterPage />} />
              <Route path="/science/:topicSlug" element={<ScienceCenterPage />} />
              <Route path="/ai" element={<DomainFocusPage domain="ai" />} />
              <Route path="/data-science" element={<DomainFocusPage domain="data-science" />} />
              <Route path="/web-development" element={<DomainFocusPage domain="web-development" />} />
              <Route path="/automation" element={<DomainFocusPage domain="automation" />} />

              {/* Projects */}
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:tier" element={<ProjectsPage />} />

              {/* Resources */}
              <Route path="/glossary" element={<GlossaryPage />} />
              <Route path="/people" element={<PeoplePage />} />
              <Route path="/roadmaps" element={<RoadmapsPage />} />
              <Route path="/career" element={<CareerPage />} />
              <Route path="/community" element={<CommunityPage />} />

              {/* User & CMS */}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/admin" element={<AdminCMSPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
