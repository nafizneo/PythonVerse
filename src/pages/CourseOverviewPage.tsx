import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
} from 'lucide-react';
import { getTrackBySlug, LEARNING_TRACKS } from '../data/curriculum';
import { CODING_CHALLENGES } from '../data/practice';
import { PROJECTS } from '../data/ecosystem';
import { useApp } from '../context/AppContext';
import {
  getCourseStats,
  getPrerequisiteStatuses,
  getRecommendedNextLessons,
} from '../utils/lmsEngine';
import { RecommendedLessonsSection } from '../components/lms/RecommendedLessonsSection';

export function CourseOverviewPage() {
  const { trackSlug } = useParams();
  const { user, enrollTrack, toggleBookmark, isBookmarked } = useApp();

  const track = getTrackBySlug(trackSlug || 'python-fundamentals') || LEARNING_TRACKS[0];
  const stats = getCourseStats(track, user.completedLessonIds);
  const prereqs = getPrerequisiteStatuses(track, LEARNING_TRACKS, user.completedLessonIds);
  const courseBookmarked = isBookmarked(track.route);

  const relatedChallenges = CODING_CHALLENGES.filter((c) =>
    track.practiceChallengeIds.includes(c.id)
  );
  const relatedProjects = PROJECTS.filter((p) => track.projectIds.includes(p.id));

  const recommendedNext = getRecommendedNextLessons(
    LEARNING_TRACKS,
    user.completedLessonIds,
    {
      currentTrackId: track.id,
      enrolledTrackIds: user.enrolledTrackIds,
      limit: 3,
    }
  );

  const primaryLessonRoute = stats.nextLesson
    ? `${track.route}/${stats.nextLesson.slug}`
    : track.route;

  let lessonCounter = 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#A1A8B8]"
      >
        <Link to="/learn" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7]">
          Learning Catalog
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#0B1120] dark:text-[#F4F5F7] font-medium">
          {track.title}
        </span>
      </nav>

      {/* Course Overview Hero Header */}
      <section className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
              <span className="font-mono font-semibold text-[#2563EB] dark:text-[#FACC15]">
                Track {track.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{track.category}</span>
              <span aria-hidden="true">·</span>
              <span>{track.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{track.durationHours}h curriculum</span>
              <span aria-hidden="true">·</span>
              <span>
                {track.modules.length} modules · {stats.totalLessons} lessons
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              {track.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
              {track.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => toggleBookmark(track.route, track.title, 'Course')}
              aria-label={courseBookmarked ? 'Remove course bookmark' : 'Bookmark this course'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                courseBookmarked
                  ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15] bg-[#EFF6FF] dark:bg-[#161E2E]'
                  : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{courseBookmarked ? 'Bookmarked' : 'Bookmark course'}</span>
            </button>

            <Link
              to={primaryLessonRoute}
              onClick={() => enrollTrack(track.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>
                {stats.completedCount > 0 && stats.nextLesson
                  ? stats.percent === 100
                    ? `Review: ${stats.nextLesson.title}`
                    : `Continue: ${stats.nextLesson.title}`
                  : 'Start course'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Course Progress Strip */}
        <div className="pt-5 border-t border-[#E3E7EE] dark:border-[#1F2430] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
            <span>
              Course progress: <strong className="text-[#0B1120] dark:text-[#F4F5F7]">{stats.completedCount} / {stats.totalLessons} lessons completed</strong>
            </span>
            <span>
              {stats.completedMinutes} min studied · {stats.remainingMinutes} min remaining ({stats.percent}%)
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden">
            <div
              className="h-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-300"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Learning Objectives & Prerequisites */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Learning Objectives
          </h2>
          <ul className="space-y-2.5">
            {track.objectives.map((objective) => (
              <li
                key={objective}
                className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#D4D8E1] leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-1" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Prerequisites & Readiness
          </h2>
          <div className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
            {prereqs.map((prereq) => (
              <div
                key={prereq.label}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  {prereq.matchedTrack ? (
                    <Link
                      to={prereq.matchedTrack.route}
                      className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                    >
                      {prereq.label}
                    </Link>
                  ) : (
                    <div className="text-sm font-medium text-[#0B1120] dark:text-[#F4F5F7]">
                      {prereq.label}
                    </div>
                  )}
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-0.5 tabular-nums">
                    {prereq.matchedTrack
                      ? `${prereq.progressPercent}% completed`
                      : prereq.satisfied
                      ? 'Open entry for all learners'
                      : 'Recommended conceptual background'}
                  </div>
                </div>
                <span
                  className={`text-xs font-medium shrink-0 ${
                    prereq.satisfied
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-[#B45309] dark:text-[#FACC15]'
                  }`}
                >
                  {prereq.satisfied ? 'Ready' : 'Recommended'}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Course Modules & Lessons Syllabus */}
      <section aria-labelledby="course-syllabus-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#B45309] dark:text-[#FACC15]">
              Structured Curriculum Syllabus
            </p>
            <h2
              id="course-syllabus-heading"
              className="font-display text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-1"
            >
              Course Modules & Lessons
            </h2>
          </div>
          <p className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
            {track.modules.length} modules · {stats.totalLessons} lessons · {stats.totalMinutes} min total
          </p>
        </div>

        <div className="space-y-5">
          {track.modules.map((mod, mIdx) => {
            const modStat = stats.moduleStats[mIdx];
            return (
              <div
                key={mod.id}
                className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden"
              >
                <div className="p-5 sm:p-6 border-b border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAFBFD] dark:bg-[#0D1017]">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A1A8B8]">
                      {mod.summary}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-[#64748B] dark:text-[#A1A8B8] tabular-nums shrink-0">
                    {modStat?.completedCount ?? 0}/{modStat?.totalLessons ?? mod.lessons.length} done ·{' '}
                    {modStat?.totalMinutes ?? 0} min
                  </div>
                </div>

                <ul className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
                  {mod.lessons.map((lesson) => {
                    lessonCounter += 1;
                    const done = user.completedLessonIds.includes(lesson.id);
                    const lessonPath = `${track.route}/${lesson.slug}`;
                    const bookmarked = isBookmarked(lessonPath);
                    return (
                      <li
                        key={lesson.id}
                        className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFBFD] dark:hover:bg-[#131722] transition-colors"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#94A3B8] dark:text-[#525A6C] shrink-0 mt-1" />
                          )}
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                              <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
                                Lesson {String(lessonCounter).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.durationMinutes} min</span>
                              {done && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                    Completed
                                  </span>
                                </>
                              )}
                            </div>
                            <Link
                              to={lessonPath}
                              onClick={() => enrollTrack(track.id)}
                              className="block font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:text-[#2563EB] dark:hover:text-[#FACC15] transition-colors"
                            >
                              {lesson.title}
                            </Link>
                            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                              {lesson.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0 sm:pl-4">
                          <button
                            type="button"
                            onClick={() => toggleBookmark(lessonPath, lesson.title, 'Lesson')}
                            aria-label={
                              bookmarked
                                ? `Remove bookmark for ${lesson.title}`
                                : `Bookmark ${lesson.title}`
                            }
                            className={`p-2 rounded-md border transition-colors ${
                              bookmarked
                                ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15]'
                                : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#64748B] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>

                          <Link
                            to={lessonPath}
                            onClick={() => enrollTrack(track.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:border-[#2563EB] dark:hover:border-[#FACC15] text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7] transition-colors whitespace-nowrap"
                          >
                            <span>{done ? 'Review' : 'Open lesson'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Practice & Projects */}
      {(relatedChallenges.length > 0 || relatedProjects.length > 0) && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {relatedChallenges.length > 0 && (
            <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  Paired Coding Challenges
                </h2>
                <Link
                  to="/practice/challenges"
                  className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                >
                  All challenges →
                </Link>
              </div>
              <ul className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
                {relatedChallenges.map((ch) => (
                  <li key={ch.id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={`/practice/challenges?selected=${ch.slug}`}
                      className="flex items-center justify-between gap-3 group"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15]">
                          {ch.title}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                          {ch.difficulty} · {ch.topic} · {ch.acceptanceRate}% acceptance
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedProjects.length > 0 && (
            <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  Applied Capstone Projects
                </h2>
                <Link
                  to="/projects"
                  className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                >
                  All projects →
                </Link>
              </div>
              <ul className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C]">
                {relatedProjects.map((proj) => (
                  <li key={proj.id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      to={`/projects/${proj.tier}?project=${proj.slug}`}
                      className="flex items-center justify-between gap-3 group"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15]">
                          {proj.title}
                        </div>
                        <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                          {proj.difficulty} · {proj.estimatedHours}h · {proj.technologies.join(' · ')}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Recommended Next Lessons */}
      <RecommendedLessonsSection
        items={recommendedNext}
        title="Recommended next lessons"
        subtitle={`Up next in ${track.title} and follow-up tracks unlocked by your progress.`}
      />
    </div>
  );
}
