import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LEARNING_PATHS, LEARNING_TRACKS } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import {
  filterCourses,
  getRecommendedNextLessons,
} from '../utils/lmsEngine';
import { CourseCard } from '../components/lms/CourseCard';
import { LearningPathPanel } from '../components/lms/LearningPathPanel';
import { RecommendedLessonsSection } from '../components/lms/RecommendedLessonsSection';

export function LearnCatalogPage() {
  const { user, enrollTrack, toggleBookmark, isBookmarked } = useApp();
  const [category, setCategory] = useState<string>('All');
  const [difficulty, setDifficulty] = useState<string>('All');
  const [onlyReady, setOnlyReady] = useState<boolean>(false);
  const [selectedPathSlug, setSelectedPathSlug] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const categories = ['All', 'Core Language', 'Computer Science', 'Data & AI', 'Scientific', 'Engineering'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const selectedPath = useMemo(
    () => LEARNING_PATHS.find((p) => p.slug === selectedPathSlug) || null,
    [selectedPathSlug]
  );

  const filtered = useMemo(
    () =>
      filterCourses(LEARNING_TRACKS, {
        category,
        difficulty,
        query,
        learningPath: selectedPath,
        onlyReady,
        completedLessonIds: user.completedLessonIds,
      }),
    [category, difficulty, query, selectedPath, onlyReady, user.completedLessonIds]
  );

  const recommendedLessons = useMemo(
    () =>
      getRecommendedNextLessons(LEARNING_TRACKS, user.completedLessonIds, {
        enrolledTrackIds: user.enrolledTrackIds,
        limit: 3,
      }),
    [user.completedLessonIds, user.enrolledTrackIds]
  );

  const totalCatalogLessons = LEARNING_TRACKS.reduce(
    (acc, t) => acc + t.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            Structured Learning Management System · Tracks A–P
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
            PythonVerse Learning Catalog
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
            Browse 16 structured courses across core language, computer science, data & AI, scientific computing, and systems engineering—each with explicit prerequisites, modules, interactive lessons, and capstone projects.
          </p>
        </div>

        <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] grid grid-cols-3 divide-x divide-[#E3E7EE] dark:divide-[#1F2430] tabular-nums shrink-0">
          <div className="px-4 py-3">
            <div className="text-[11px] text-[#64748B] dark:text-[#A1A8B8]">Courses</div>
            <div className="font-mono text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {LEARNING_TRACKS.length}
            </div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-[#64748B] dark:text-[#A1A8B8]">Lessons</div>
            <div className="font-mono text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {totalCatalogLessons}
            </div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-[#64748B] dark:text-[#A1A8B8]">Completed</div>
            <div className="font-mono text-lg font-bold text-[#2563EB] dark:text-[#FACC15]">
              {user.completedLessonIds.length}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Next Lessons */}
      <RecommendedLessonsSection items={recommendedLessons} />

      {/* Structured Learning Paths */}
      <LearningPathPanel
        paths={LEARNING_PATHS}
        tracks={LEARNING_TRACKS}
        completedLessonIds={user.completedLessonIds}
        selectedPathSlug={selectedPathSlug}
        onSelectPath={setSelectedPathSlug}
      />

      {/* Catalog Filter & Search Bar */}
      <section aria-labelledby="catalog-courses-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="catalog-courses-heading"
              className="font-display text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7]"
            >
              {selectedPath ? `${selectedPath.title} Courses` : 'All PythonVerse Courses'}
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-1 tabular-nums">
              Showing {filtered.length} of {LEARNING_TRACKS.length} courses
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#0B0E14] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    category === c
                      ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                      : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#0B0E14] border border-[#E3E7EE] dark:border-[#1F2430]">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      difficulty === d
                        ? 'bg-white dark:bg-[#1C212D] text-[#2563EB] dark:text-[#FACC15] shadow-xs'
                        : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setOnlyReady((prev) => !prev)}
                aria-pressed={onlyReady}
                className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                  onlyReady
                    ? 'border-[#2563EB] dark:border-[#FACC15] bg-[#EFF6FF] dark:bg-[#161E2E] text-[#2563EB] dark:text-[#FACC15]'
                    : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                }`}
              >
                {onlyReady ? 'Prerequisites met only' : 'All prerequisites'}
              </button>

              <div className="relative flex-1 sm:w-60">
                <Search className="w-3.5 h-3.5 text-[#64748B] dark:text-[#737B8C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tracks, modules, lessons..."
                  aria-label="Filter learning tracks"
                  className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#FACC15]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filtered.length === 0 ? (
          <div className="p-12 text-center rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218]">
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
              No courses match your active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setDifficulty('All');
                setOnlyReady(false);
                setSelectedPathSlug(null);
                setQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((track) => (
              <CourseCard
                key={track.id}
                track={track}
                allTracks={LEARNING_TRACKS}
                completedLessonIds={user.completedLessonIds}
                enrolled={user.enrolledTrackIds.includes(track.id)}
                bookmarked={isBookmarked(track.route)}
                onEnroll={enrollTrack}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
