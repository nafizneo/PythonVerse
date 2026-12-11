import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getTrackBySlug, LEARNING_TRACKS } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import {
  getAdjacentLessons,
  getRecommendedNextLessons,
} from '../utils/lmsEngine';
import { CourseSyllabusSidebar } from '../components/lms/CourseSyllabusSidebar';
import { LessonRenderer } from '../components/lms/LessonRenderer';
import { RecommendedLessonsSection } from '../components/lms/RecommendedLessonsSection';

export function LessonWorkspacePage() {
  const { trackSlug, lessonSlug } = useParams();
  const navigate = useNavigate();
  const {
    user,
    toggleLessonComplete,
    markLessonCheckpoint,
    toggleBookmark,
    isBookmarked,
    enrollTrack,
  } = useApp();

  const track = getTrackBySlug(trackSlug || 'python-fundamentals') || LEARNING_TRACKS[0];
  const {
    currentLesson,
    currentModule,
    currentIndex,
    totalLessons,
    prevLesson,
    nextLesson,
  } = getAdjacentLessons(track, lessonSlug);

  useEffect(() => {
    enrollTrack(track.id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentLesson.id, track.id]);

  const isCompleted = user.completedLessonIds.includes(currentLesson.id);
  const completedCheckpoints =
    user.completedCheckpointsByLesson?.[currentLesson.id] || [];
  const lessonRoute = `${track.route}/${currentLesson.slug}`;
  const bookmarked = isBookmarked(lessonRoute);

  const recommendedNext = getRecommendedNextLessons(
    LEARNING_TRACKS,
    user.completedLessonIds,
    {
      currentTrackId: track.id,
      currentLessonId: currentLesson.id,
      enrolledTrackIds: user.enrolledTrackIds,
      limit: 3,
    }
  );

  const handleCompleteAndContinue = () => {
    if (!isCompleted) {
      toggleLessonComplete(currentLesson.id, currentLesson.title, lessonRoute);
    }
    if (nextLesson) {
      navigate(`${track.route}/${nextLesson.slug}`);
    } else if (recommendedNext[0]) {
      navigate(`${recommendedNext[0].track.route}/${recommendedNext[0].lesson.slug}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#A1A8B8]"
      >
        <Link to="/learn" className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7]">
          Learn
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={track.route} className="hover:text-[#0B1120] dark:hover:text-[#F4F5F7]">
          {track.title}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#64748B] dark:text-[#737B8C] hidden sm:inline">
          {currentModule.title}
        </span>
        <ChevronRight className="w-3.5 h-3.5 hidden sm:inline" />
        <span className="text-[#0B1120] dark:text-[#F4F5F7] font-medium">
          {currentLesson.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <CourseSyllabusSidebar
          track={track}
          currentLesson={currentLesson}
          completedLessonIds={user.completedLessonIds}
          isBookmarked={isBookmarked}
        />

        <article className="lg:col-span-8 xl:col-span-9 space-y-8 min-w-0">
          <LessonRenderer
            track={track}
            lesson={currentLesson}
            lessonIndex={currentIndex}
            totalLessons={totalLessons}
            moduleTitle={currentModule.title}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            isCompleted={isCompleted}
            completedCheckpoints={completedCheckpoints}
            isBookmarked={bookmarked}
            hasContinueTarget={Boolean(nextLesson || recommendedNext[0])}
            onToggleBookmark={() => toggleBookmark(lessonRoute, currentLesson.title, 'Lesson')}
            onToggleComplete={() =>
              toggleLessonComplete(currentLesson.id, currentLesson.title, lessonRoute)
            }
            onCompleteAndContinue={handleCompleteAndContinue}
            onMarkCheckpoint={(checkpointId) =>
              markLessonCheckpoint(currentLesson.id, checkpointId)
            }
            onNavigateLesson={(slug) => navigate(`${track.route}/${slug}`)}
          />

          <RecommendedLessonsSection
            items={recommendedNext}
            title="Recommended next lessons"
            subtitle="Keep momentum with your next lesson in this course or unlock a follow-up track."
          />
        </article>
      </div>
    </div>
  );
}
