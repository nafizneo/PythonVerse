import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, ChevronDown, ChevronRight, Circle, ListTree } from 'lucide-react';
import { LearningTrack, Lesson } from '../../types/pythonverse';
import { getCourseStats } from '../../utils/lmsEngine';

interface CourseSyllabusSidebarProps {
  track: LearningTrack;
  currentLesson: Lesson;
  completedLessonIds: string[];
  isBookmarked: (route: string) => boolean;
}

export function CourseSyllabusSidebar({
  track,
  currentLesson,
  completedLessonIds,
  isBookmarked,
}: CourseSyllabusSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsedModules, setCollapsedModules] = useState<Record<string, boolean>>({});
  const stats = getCourseStats(track, completedLessonIds);

  const toggleModule = (modId: string) => {
    setCollapsedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const syllabusContent = (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
          <span className="font-mono font-semibold text-[#2563EB] dark:text-[#FACC15]">
            Track {track.code} · {stats.completedCount}/{stats.totalLessons}
          </span>
          <span>{stats.percent}% complete</span>
        </div>
        <Link
          to={track.route}
          className="block font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7] hover:text-[#2563EB] dark:hover:text-[#FACC15] transition-colors mt-1"
        >
          {track.title}
        </Link>
        <div className="h-1 w-full rounded-full bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden mt-3">
          <div
            className="h-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-300"
            style={{ width: `${stats.percent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#A1A8B8] mt-2 tabular-nums">
          <span>{stats.remainingMinutes} min remaining</span>
          <Link
            to={track.route}
            className="text-[#2563EB] dark:text-[#60A5FA] hover:underline font-medium"
          >
            Course overview →
          </Link>
        </div>
      </div>

      <nav aria-label={`${track.title} syllabus`} className="space-y-3">
        {track.modules.map((mod, mIdx) => {
          const modStat = stats.moduleStats[mIdx];
          const isCollapsed = Boolean(collapsedModules[mod.id]);
          return (
            <div key={mod.id} className="space-y-1.5 border-t border-[#E3E7EE] dark:border-[#1B202C] pt-3">
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                aria-expanded={!isCollapsed}
                className="w-full flex items-start justify-between gap-2 text-left group"
              >
                <span className="text-xs font-semibold text-[#334155] dark:text-[#D4D8E1] group-hover:text-[#0B1120] dark:group-hover:text-white leading-snug">
                  {mod.title}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#64748B] dark:text-[#A1A8B8] tabular-nums shrink-0 mt-0.5">
                  <span>
                    {modStat?.completedCount ?? 0}/{modStat?.totalLessons ?? mod.lessons.length}
                  </span>
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {!isCollapsed && (
                <ul className="space-y-1 pt-0.5">
                  {mod.lessons.map((les) => {
                    const active = les.id === currentLesson.id;
                    const done = completedLessonIds.includes(les.id);
                    const lessonPath = `${track.route}/${les.slug}`;
                    const bookmarked = isBookmarked(lessonPath);
                    return (
                      <li key={les.id}>
                        <Link
                          to={lessonPath}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-start gap-2 px-2.5 py-2 rounded-md text-xs transition-colors ${
                            active
                              ? 'bg-[#EFF6FF] dark:bg-[#161E2E] text-[#2563EB] dark:text-[#FACC15] font-semibold'
                              : 'text-[#334155] dark:text-[#D4D8E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#94A3B8] dark:text-[#525A6C] shrink-0 mt-0.5" />
                          )}
                          <span className="flex-1 leading-snug">{les.title}</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B] dark:text-[#737B8C] tabular-nums shrink-0 mt-0.5">
                            {bookmarked && (
                              <Bookmark
                                className="w-3 h-3 text-[#2563EB] dark:text-[#FACC15]"
                                aria-label="Bookmarked"
                              />
                            )}
                            <span>{les.durationMinutes}m</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="pt-3 border-t border-[#E3E7EE] dark:border-[#1F2430] text-xs space-y-2">
        <div className="font-semibold text-[#0B1120] dark:text-[#F4F5F7]">Track Resources</div>
        <p className="text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
          Prerequisites: {track.prerequisites.join(', ')}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/practice/challenges" className="text-[#2563EB] dark:text-[#60A5FA] hover:underline">
            Practice challenges →
          </Link>
          <Link to="/projects" className="text-[#2563EB] dark:text-[#60A5FA] hover:underline">
            Related projects →
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20">
      {/* Mobile / Tablet Collapsible Syllabus Toggle */}
      <div className="lg:hidden rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] p-4">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          className="w-full flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ListTree className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7] truncate">
                Course Syllabus · {track.title}
              </div>
              <div className="text-[11px] text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                {stats.completedCount}/{stats.totalLessons} lessons complete ({stats.percent}%)
              </div>
            </div>
          </div>
          {mobileOpen ? (
            <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          )}
        </button>

        {mobileOpen && (
          <div className="pt-4 mt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
            {syllabusContent}
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] p-5">
        {syllabusContent}
      </div>
    </aside>
  );
}
