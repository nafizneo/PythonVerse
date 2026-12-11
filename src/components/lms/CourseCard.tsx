import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Check } from 'lucide-react';
import { LearningTrack } from '../../types/pythonverse';
import { getCourseStats, getPrerequisiteStatuses } from '../../utils/lmsEngine';

interface CourseCardProps {
  track: LearningTrack;
  allTracks: LearningTrack[];
  completedLessonIds: string[];
  enrolled: boolean;
  bookmarked: boolean;
  onEnroll: (trackId: string) => void;
  onToggleBookmark: (route: string, title: string, category: string) => void;
}

export function CourseCard({
  track,
  allTracks,
  completedLessonIds,
  enrolled,
  bookmarked,
  onEnroll,
  onToggleBookmark,
}: CourseCardProps) {
  const stats = getCourseStats(track, completedLessonIds);
  const prereqs = getPrerequisiteStatuses(track, allTracks, completedLessonIds);
  const continueHref =
    stats.nextLesson && stats.completedCount > 0
      ? `${track.route}/${stats.nextLesson.slug}`
      : track.route;

  return (
    <article className="pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between gap-5">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
              <span className="font-mono font-semibold text-[#2563EB] dark:text-[#FACC15]">
                Track {track.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{track.category}</span>
              <span aria-hidden="true">·</span>
              <span>{track.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>
                {track.durationHours}h · {track.modules.length} modules · {stats.totalLessons} lessons
              </span>
            </div>
            <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
              <Link
                to={track.route}
                className="hover:text-[#2563EB] dark:hover:text-[#FACC15] transition-colors"
              >
                {track.title}
              </Link>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(track.route, track.title, 'Course')}
            aria-label={bookmarked ? `Remove bookmark for ${track.title}` : `Bookmark ${track.title}`}
            className={`p-2 rounded-md border transition-colors shrink-0 ${
              bookmarked
                ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15] bg-[#EFF6FF] dark:bg-[#161E2E]'
                : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#64748B] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
            }`}
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
          {track.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] dark:text-[#A1A8B8]">
          <span className="font-medium text-[#0B1120] dark:text-[#E5E7EB]">Prerequisites:</span>
          {prereqs.map((prereq, idx) => (
            <span key={prereq.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span aria-hidden="true">·</span>}
              {prereq.matchedTrack ? (
                <Link
                  to={prereq.matchedTrack.route}
                  className="underline decoration-[#CBD5E1] dark:decoration-[#334155] underline-offset-2 text-[#2563EB] dark:text-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#FACC15]"
                >
                  {prereq.label}
                </Link>
              ) : (
                <span>{prereq.label}</span>
              )}
              {prereq.matchedTrack && (
                <span className="font-mono text-[11px] text-[#64748B] dark:text-[#737B8C] tabular-nums">
                  ({prereq.satisfied ? 'Ready' : `${prereq.progressPercent}%`})
                </span>
              )}
            </span>
          ))}
        </div>

        <ul className="space-y-1.5 pt-1">
          {track.objectives.slice(0, 3).map((obj) => (
            <li
              key={obj}
              className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#D4D8E1]"
            >
              <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 pt-4 border-t border-[#E3E7EE] dark:border-[#1B202C]">
        <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
          <span>
            {stats.completedCount} of {stats.totalLessons} lessons complete
          </span>
          <span className="font-mono font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
            {stats.percent}%
          </span>
        </div>
        <div className="h-1 w-full rounded-full bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden">
          <div
            className="h-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-300"
            style={{ width: `${stats.percent}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2.5">
            <Link
              to={continueHref}
              onClick={() => onEnroll(track.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>{stats.completedCount > 0 ? 'Resume course' : 'Start course'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={track.route}
              onClick={() => onEnroll(track.id)}
              className="inline-flex items-center px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#334155] dark:text-[#D4D8E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              Course overview
            </Link>
          </div>
          <span className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
            {enrolled ? 'Enrolled' : 'Open track'}
          </span>
        </div>
      </div>
    </article>
  );
}
