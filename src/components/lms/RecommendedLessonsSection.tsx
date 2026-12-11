import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RecommendedLessonItem } from '../../utils/lmsEngine';

interface RecommendedLessonsSectionProps {
  title?: string;
  subtitle?: string;
  items: RecommendedLessonItem[];
}

export function RecommendedLessonsSection({
  title = 'Recommended next lessons',
  subtitle = 'Sequenced from your completed lessons, enrolled courses, and satisfied prerequisites.',
  items,
}: RecommendedLessonsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recommended-lessons-heading" className="space-y-4">
      <div>
        <p className="text-xs font-medium text-[#B45309] dark:text-[#FACC15]">
          Adaptive Study Queue
        </p>
        <h2
          id="recommended-lessons-heading"
          className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-1"
        >
          {title}
        </h2>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <Link
            key={item.lesson.id}
            to={`${item.track.route}/${item.lesson.slug}`}
            className="pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="text-xs text-[#B45309] dark:text-[#FACC15] font-medium">
                {item.reason}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                Track {item.track.code} · {item.track.title} · {item.lesson.durationMinutes} min
              </div>
              <h3 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                {item.lesson.title}
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#A1A8B8] leading-relaxed line-clamp-2">
                {item.lesson.summary}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <span>Start lesson</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
