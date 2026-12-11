import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_TRACKS } from '../data/curriculum';
import { CMS_DRAFT_RECORDS, PROJECTS } from '../data/ecosystem';
import {
  getCourseStats,
  getRecommendedNextLessons,
} from '../utils/lmsEngine';
import { RecommendedLessonsSection } from '../components/lms/RecommendedLessonsSection';
import { CMSDraftRecord } from '../types/pythonverse';

function AccountSubNav({ active }: { active: 'dashboard' | 'profile' | 'bookmarks' | 'settings' | 'admin' }) {
  const links = [
    { id: 'dashboard', label: 'Dashboard', to: '/dashboard' },
    { id: 'profile', label: 'Profile', to: '/profile' },
    { id: 'bookmarks', label: 'Bookmarks', to: '/bookmarks' },
    { id: 'settings', label: 'Settings', to: '/settings' },
    { id: 'admin', label: 'CMS Architecture', to: '/admin' },
  ];
  return (
    <nav
      aria-label="Account navigation"
      className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto w-fit"
    >
      {links.map((item) => (
        <Link
          key={item.id}
          to={item.to}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            active === item.id
              ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
              : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function DashboardPage() {
  const { user } = useApp();
  const enrolledTracks = LEARNING_TRACKS.filter((t) => user.enrolledTrackIds.includes(t.id));
  const recommendedNext = getRecommendedNextLessons(
    LEARNING_TRACKS,
    user.completedLessonIds,
    {
      enrolledTrackIds: user.enrolledTrackIds,
      limit: 3,
    }
  );
  const topRecommendation = recommendedNext[0];
  const continueHref = topRecommendation
    ? `${topRecommendation.track.route}/${topRecommendation.lesson.slug}`
    : '/learn/python-fundamentals';
  const continueTitle = topRecommendation
    ? topRecommendation.lesson.title
    : 'Python Fundamentals';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <AccountSubNav active="dashboard" />
          <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-4">
            Welcome back, {user.name}
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
            {user.role} · Local browser persistence active
          </p>
        </div>
        <Link
          to={continueHref}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold self-start transition-colors"
        >
          <span>Continue: {continueTitle}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Study Ledger Strip */}
      <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E3E7EE] dark:divide-[#1F2430] overflow-hidden tabular-nums">
        {[
          { label: 'Enrolled Courses', value: enrolledTracks.length },
          { label: 'Completed Lessons', value: user.completedLessonIds.length },
          { label: 'Solved Challenges', value: user.solvedChallengeIds.length },
          { label: 'Saved Resources', value: user.bookmarkedRoutes.length, accent: true },
        ].map((stat) => (
          <div key={stat.label} className="p-5">
            <div className="text-xs text-[#64748B] dark:text-[#A1A8B8]">{stat.label}</div>
            <div
              className={`font-mono text-2xl font-bold mt-1 ${
                stat.accent
                  ? 'text-[#2563EB] dark:text-[#FACC15]'
                  : 'text-[#0B1120] dark:text-[#F4F5F7]'
              }`}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Enrolled Courses */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Enrolled Courses & Progress
          </h2>
          <div className="space-y-3">
            {enrolledTracks.map((track) => {
              const stats = getCourseStats(track, user.completedLessonIds);
              return (
                <div
                  key={track.id}
                  className="pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/50 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                    <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
                      Track {track.code} · {track.difficulty} · {stats.completedCount}/{stats.totalLessons} lessons
                    </span>
                    <span>{stats.percent}%</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <Link
                      to={track.route}
                      className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:text-[#2563EB] dark:hover:text-[#FACC15]"
                    >
                      {track.title}
                    </Link>
                    <Link
                      to={
                        stats.nextLesson && stats.completedCount > 0
                          ? `${track.route}/${stats.nextLesson.slug}`
                          : track.route
                      }
                      className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                    >
                      {stats.completedCount > 0 ? 'Resume →' : 'Course overview →'}
                    </Link>
                  </div>
                  <div className="h-1 w-full rounded-full bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden">
                    <div className="h-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-300" style={{ width: `${stats.percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity & Saved */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              Recent Activity
            </h2>
            {user.recentActivity.length === 0 ? (
              <p className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
                No recent study activity recorded yet. Complete a lesson or challenge to see it here.
              </p>
            ) : (
              <ul className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
                {user.recentActivity.slice(0, 5).map((act) => (
                  <li key={act.id} className="py-2.5 flex items-center justify-between gap-3">
                    <Link to={act.route} className="text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] hover:text-[#2563EB] dark:hover:text-[#FACC15] truncate">
                      {act.title}
                    </Link>
                    <span className="text-[11px] text-[#64748B] dark:text-[#A1A8B8] shrink-0">
                      {act.timestamp}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                Featured Projects
              </h2>
              <Link to="/projects" className="text-xs text-[#2563EB] dark:text-[#60A5FA] hover:underline">
                All projects
              </Link>
            </div>
            <ul className="space-y-2">
              {PROJECTS.slice(0, 3).map((proj) => (
                <li key={proj.id}>
                  <Link
                    to={`/projects/${proj.tier}?project=${proj.slug}`}
                    className="flex items-center justify-between text-xs text-[#334155] dark:text-[#D4D8E1] hover:text-[#2563EB] dark:hover:text-[#FACC15]"
                  >
                    <span>{proj.title}</span>
                    <span className="text-[#64748B] dark:text-[#A1A8B8]">{proj.difficulty}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {recommendedNext.length > 0 && (
        <RecommendedLessonsSection
          items={recommendedNext}
          title="Recommended next lessons"
          subtitle="Prioritized from your active track progress and unlocked prerequisites."
        />
      )}
    </div>
  );
}

export function ProfilePage() {
  const { user, updateProfile } = useApp();
  const [name, setName] = useState(user.name);
  const [handle, setHandle] = useState(user.handle);
  const [role, setRole] = useState(user.role);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, handle, role });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <AccountSubNav active="profile" />
      <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
        Learner Profile
      </h1>

      <form
        onSubmit={handleSave}
        className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
              Display Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-sm text-[#0B1120] dark:text-[#F4F5F7]"
            />
          </div>
          <div>
            <label htmlFor="prof-handle" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
              Handle
            </label>
            <input
              id="prof-handle"
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-sm text-[#0B1120] dark:text-[#F4F5F7]"
            />
          </div>
        </div>
        <div>
          <label htmlFor="prof-role" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
            Focus Role / Goal
          </label>
          <input
            id="prof-role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-sm text-[#0B1120] dark:text-[#F4F5F7]"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
          >
            Save profile
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Saved locally
            </span>
          )}
        </div>
      </form>
    </div>
  );
}

export function BookmarksPage() {
  const { user, toggleBookmark } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <AccountSubNav active="bookmarks" />
      <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
        Saved Bookmarks
      </h1>

      {user.bookmarkedRoutes.length === 0 ? (
        <div className="p-10 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] text-center space-y-3">
          <Bookmark className="w-6 h-6 text-[#64748B] dark:text-[#737B8C] mx-auto" />
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
            No bookmarks saved yet. Save lessons, documentation pages, or projects while studying.
          </p>
          <Link to="/learn" className="inline-block px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors">
            Browse learning tracks
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-[#E3E7EE] dark:divide-[#1F2430] rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
          {user.bookmarkedRoutes.map((b) => (
            <div key={b.route} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#64748B] dark:text-[#A1A8B8]">{b.category}</div>
                <Link to={b.route} className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:text-[#2563EB] dark:hover:text-[#FACC15]">
                  {b.title}
                </Link>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(b.route, b.title, b.category)}
                aria-label={`Remove bookmark ${b.title}`}
                className="p-2 text-[#64748B] hover:text-rose-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function SettingsPage() {
  const { theme, setTheme, resetProgress } = useApp();
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <AccountSubNav active="settings" />
      <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
        Platform Settings
      </h1>

      <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">Color Theme</h2>
            <p className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
              Dark-first developer interface with optional high-contrast light theme.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#0B0E14] border border-[#E3E7EE] dark:border-[#1F2430]">
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'dark' ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs' : 'text-[#64748B] dark:text-[#A1A8B8]'
              }`}
            >
              Dark
            </button>
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                theme === 'light' ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs' : 'text-[#64748B] dark:text-[#A1A8B8]'
              }`}
            >
              Light
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">Reset Local Study Progress</h2>
            <p className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
              Clears completed lesson markers and solved challenge records in browser storage.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetProgress();
              setResetDone(true);
            }}
            className="px-4 py-2 rounded-md border border-rose-500/40 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-500/10 transition-colors"
          >
            {resetDone ? 'Progress Reset' : 'Reset progress'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminCMSPage() {
  const [drafts, setDrafts] = useState<CMSDraftRecord[]>(CMS_DRAFT_RECORDS);
  const [title, setTitle] = useState('');
  const [entityType, setEntityType] = useState<CMSDraftRecord['entityType']>('lesson');

  const createDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item: CMSDraftRecord = {
      id: `cms-${Date.now()}`,
      entityType,
      title: title.trim(),
      author: 'Content Editor',
      status: 'Draft',
      updatedAt: '2026-12-11',
    };
    setDrafts((prev) => [item, ...prev]);
    setTitle('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <AccountSubNav active="admin" />
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
          Content Management Architecture
        </p>
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
          Curriculum CMS & Publishing Workflow
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
          Data-driven schema preview modeling future FastAPI + PostgreSQL + MDX authoring for courses, modules, lessons, exercises, docs, and projects.
        </p>
      </div>

      <form
        onSubmit={createDraft}
        className="p-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] flex flex-col sm:flex-row gap-3"
      >
        <select
          aria-label="Content entity type"
          value={entityType}
          onChange={(e) => setEntityType(e.target.value as CMSDraftRecord['entityType'])}
          className="px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7]"
        >
          <option value="course">Course</option>
          <option value="module">Module</option>
          <option value="lesson">Lesson</option>
          <option value="exercise">Exercise</option>
          <option value="doc">Documentation</option>
          <option value="project">Project</option>
        </select>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Draft content title..."
          aria-label="Draft content title"
          className="flex-1 px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold whitespace-nowrap transition-colors"
        >
          Add CMS Draft
        </button>
      </form>

      <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#E3E7EE] dark:border-[#1F2430] text-[#64748B] dark:text-[#A1A8B8]">
            <tr>
              <th className="py-3 px-4 font-semibold">Entity</th>
              <th className="py-3 px-4 font-semibold">Title</th>
              <th className="py-3 px-4 font-semibold">Author</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-4 font-semibold text-right">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C] tabular-nums">
            {drafts.map((d) => (
              <tr key={d.id} className="hover:bg-[#F3F5F8]/70 dark:hover:bg-[#151822]">
                <td className="py-3 px-4 font-mono text-[#2563EB] dark:text-[#FACC15]">{d.entityType}</td>
                <td className="py-3 px-4 font-medium text-[#0B1120] dark:text-[#F4F5F7]">{d.title}</td>
                <td className="py-3 px-4 text-[#475569] dark:text-[#A1A8B8]">{d.author}</td>
                <td className="py-3 px-4 text-[#0B1120] dark:text-[#D4D8E1]">{d.status}</td>
                <td className="py-3 px-4 text-right text-[#64748B] dark:text-[#A1A8B8]">{d.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
