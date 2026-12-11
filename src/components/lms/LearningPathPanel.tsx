import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LearningPathDefinition, LearningTrack } from '../../types/pythonverse';
import { getCourseStats } from '../../utils/lmsEngine';

interface LearningPathPanelProps {
  paths: LearningPathDefinition[];
  tracks: LearningTrack[];
  completedLessonIds: string[];
  selectedPathSlug: string | null;
  onSelectPath: (slug: string | null) => void;
}

export function LearningPathPanel({
  paths,
  tracks,
  completedLessonIds,
  selectedPathSlug,
  onSelectPath,
}: LearningPathPanelProps) {
  const trackMap = new Map(tracks.map((t) => [t.slug, t]));

  return (
    <section aria-labelledby="learning-paths-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#B45309] dark:text-[#FACC15]">
            Guided Sequences · Prerequisites Mapped
          </p>
          <h2
            id="learning-paths-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-1"
          >
            Structured Learning Paths
          </h2>
        </div>
        {selectedPathSlug && (
          <button
            type="button"
            onClick={() => onSelectPath(null)}
            className="self-start sm:self-auto px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            Show all catalog courses
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {paths.map((path) => {
          const isSelected = selectedPathSlug === path.slug;
          const pathTracks = path.trackSlugs
            .map((slug) => trackMap.get(slug))
            .filter((t): t is LearningTrack => Boolean(t));

          const pathLessonIds = pathTracks.flatMap((t) =>
            t.modules.flatMap((m) => m.lessons.map((l) => l.id))
          );
          const completedSet = new Set(completedLessonIds);
          const doneCount = pathLessonIds.filter((id) => completedSet.has(id)).length;
          const pathPercent =
            pathLessonIds.length === 0
              ? 0
              : Math.round((doneCount / pathLessonIds.length) * 100);

          const nextTrack =
            pathTracks.find((t) => getCourseStats(t, completedLessonIds).percent < 100) ||
            pathTracks[0];

          return (
            <div
              key={path.id}
              className={`p-5 rounded-xl border transition-colors flex flex-col justify-between gap-4 ${
                isSelected
                  ? 'border-[#2563EB] dark:border-[#FACC15] bg-[#EFF6FF]/50 dark:bg-[#131926]'
                  : 'border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                  <span>
                    {pathTracks.length} courses · {path.estimatedHours}h total
                  </span>
                  <span className="font-mono font-semibold text-[#2563EB] dark:text-[#FACC15]">
                    {pathPercent}% complete
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                  {path.title}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{path.audience}</p>
                <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                  {path.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1 text-xs">
                  {pathTracks.map((t, index) => {
                    const stats = getCourseStats(t, completedLessonIds);
                    const done = stats.totalLessons > 0 && stats.percent === 100;
                    return (
                      <span key={t.id} className="inline-flex items-center gap-1.5">
                        {index > 0 && (
                          <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#525A6C]">
                            →
                          </span>
                        )}
                        <Link
                          to={t.route}
                          className={`inline-flex items-center gap-1 hover:underline ${
                            done
                              ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                              : stats.completedCount > 0
                              ? 'text-[#2563EB] dark:text-[#FACC15] font-medium'
                              : 'text-[#334155] dark:text-[#D4D8E1]'
                          }`}
                        >
                          {done && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                          <span>{t.title}</span>
                        </Link>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C]">
                <button
                  type="button"
                  onClick={() => onSelectPath(isSelected ? null : path.slug)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C]'
                      : 'border border-[#E3E7EE] dark:border-[#2E3648] text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
                  }`}
                >
                  {isSelected ? 'Filtering catalog by path' : 'Filter courses in path'}
                </button>
                {nextTrack && (
                  <Link
                    to={nextTrack.route}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                  >
                    <span>Next: {nextTrack.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
