import { CourseModule, LearningPathDefinition, LearningTrack, Lesson } from '../types/pythonverse';

export interface ModuleProgress {
  moduleId: string;
  title: string;
  totalLessons: number;
  completedCount: number;
  percent: number;
  totalMinutes: number;
}

export interface CourseStats {
  totalLessons: number;
  completedCount: number;
  percent: number;
  totalMinutes: number;
  completedMinutes: number;
  remainingMinutes: number;
  nextLesson: Lesson | null;
  moduleStats: ModuleProgress[];
}

export interface PrerequisiteStatus {
  label: string;
  matchedTrack: LearningTrack | null;
  progressPercent: number;
  satisfied: boolean;
}

export interface AdjacentLessonsResult {
  currentLesson: Lesson;
  currentModule: CourseModule;
  currentIndex: number;
  totalLessons: number;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
}

export interface RecommendedLessonItem {
  track: LearningTrack;
  module: CourseModule;
  lesson: Lesson;
  reason: string;
}

export interface CourseFilterOptions {
  category?: string;
  difficulty?: string;
  query?: string;
  learningPath?: LearningPathDefinition | null;
  onlyReady?: boolean;
  completedLessonIds?: string[];
  allTracks?: LearningTrack[];
}

/**
 * Computes track-level and module-level completion statistics and identifies the next uncompleted lesson.
 */
export function getCourseStats(
  track: LearningTrack,
  completedLessonIds: string[]
): CourseStats {
  const completedSet = new Set(completedLessonIds);
  const allLessons = track.modules.flatMap((m) => m.lessons);
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter((l) => completedSet.has(l.id)).length;
  const percent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  const totalMinutes = allLessons.reduce((acc, l) => acc + l.durationMinutes, 0);
  const completedMinutes = allLessons
    .filter((l) => completedSet.has(l.id))
    .reduce((acc, l) => acc + l.durationMinutes, 0);
  const remainingMinutes = Math.max(0, totalMinutes - completedMinutes);
  const nextLesson = allLessons.find((l) => !completedSet.has(l.id)) ?? allLessons[0] ?? null;

  const moduleStats: ModuleProgress[] = track.modules.map((mod) => {
    const modTotal = mod.lessons.length;
    const modDone = mod.lessons.filter((l) => completedSet.has(l.id)).length;
    return {
      moduleId: mod.id,
      title: mod.title,
      totalLessons: modTotal,
      completedCount: modDone,
      percent: modTotal === 0 ? 0 : Math.round((modDone / modTotal) * 100),
      totalMinutes: mod.lessons.reduce((acc, l) => acc + l.durationMinutes, 0),
    };
  });

  return {
    totalLessons,
    completedCount,
    percent,
    totalMinutes,
    completedMinutes,
    remainingMinutes,
    nextLesson,
    moduleStats,
  };
}

/**
 * Resolves track prerequisites to existing tracks where possible and evaluates completion status.
 */
export function getPrerequisiteStatuses(
  track: LearningTrack,
  allTracks: LearningTrack[],
  completedLessonIds: string[]
): PrerequisiteStatus[] {
  return track.prerequisites.map((label) => {
    const normalized = label.trim().toLowerCase();
    const isOpenEntry =
      normalized.includes('no prior') || normalized.includes('none');

    if (isOpenEntry) {
      return {
        label,
        matchedTrack: null,
        progressPercent: 100,
        satisfied: true,
      };
    }

    const matchedTrack =
      allTracks.find(
        (candidate) =>
          candidate.title.toLowerCase() === normalized ||
          candidate.slug.toLowerCase() === normalized
      ) || null;

    if (!matchedTrack) {
      return {
        label,
        matchedTrack: null,
        progressPercent: 0,
        satisfied: false,
      };
    }

    const stats = getCourseStats(matchedTrack, completedLessonIds);
    return {
      label,
      matchedTrack,
      progressPercent: stats.percent,
      satisfied: stats.completedCount > 0 && stats.percent >= 50,
    };
  });
}

/**
 * Checks whether all track-matched prerequisites have been sufficiently progressed.
 */
export function areTrackPrerequisitesReady(
  track: LearningTrack,
  allTracks: LearningTrack[],
  completedLessonIds: string[]
): boolean {
  const statuses = getPrerequisiteStatuses(track, allTracks, completedLessonIds);
  const trackPrereqs = statuses.filter((s) => s.matchedTrack !== null);
  if (trackPrereqs.length === 0) return true;
  return trackPrereqs.every((s) => s.satisfied);
}

/**
 * Filters tracks by category, difficulty, search query (across courses, modules, lessons, objectives),
 * selected learning path, and prerequisite readiness.
 */
export function filterCourses(
  tracks: LearningTrack[],
  options: CourseFilterOptions
): LearningTrack[] {
  const {
    category = 'All',
    difficulty = 'All',
    query = '',
    learningPath = null,
    onlyReady = false,
    completedLessonIds = [],
    allTracks = tracks,
  } = options;

  const q = query.trim().toLowerCase();
  const pathSlugs = learningPath ? new Set(learningPath.trackSlugs) : null;

  const filtered = tracks.filter((track) => {
    if (category !== 'All' && track.category !== category) return false;
    if (difficulty !== 'All' && track.difficulty !== difficulty) return false;
    if (pathSlugs && !pathSlugs.has(track.slug)) return false;
    if (onlyReady && !areTrackPrerequisitesReady(track, allTracks, completedLessonIds)) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      track.title,
      track.description,
      track.category,
      track.difficulty,
      ...track.prerequisites,
      ...track.objectives,
      ...track.modules.map((m) => `${m.title} ${m.summary}`),
      ...track.modules.flatMap((m) =>
        m.lessons.map((l) => `${l.title} ${l.summary} ${l.objectives.join(' ')}`)
      ),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });

  if (learningPath) {
    const order = new Map(learningPath.trackSlugs.map((slug, idx) => [slug, idx]));
    return [...filtered].sort(
      (a, b) => (order.get(a.slug) ?? 999) - (order.get(b.slug) ?? 999)
    );
  }

  return filtered;
}

/**
 * Finds the current lesson, its module, and adjacent previous/next lessons within a track.
 */
export function getAdjacentLessons(
  track: LearningTrack,
  lessonSlug?: string
): AdjacentLessonsResult {
  const flattened: { module: CourseModule; lesson: Lesson }[] = track.modules.flatMap(
    (module) => module.lessons.map((lesson) => ({ module, lesson }))
  );

  const matchedIndex = lessonSlug
    ? flattened.findIndex((item) => item.lesson.slug === lessonSlug)
    : 0;
  const currentIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const current = flattened[currentIndex];

  return {
    currentLesson: current.lesson,
    currentModule: current.module,
    currentIndex,
    totalLessons: flattened.length,
    prevLesson: currentIndex > 0 ? flattened[currentIndex - 1].lesson : null,
    nextLesson:
      currentIndex < flattened.length - 1 ? flattened[currentIndex + 1].lesson : null,
  };
}

/**
 * Recommends up to `limit` uncompleted next lessons, prioritizing:
 * 1) Next uncompleted lesson in the active track (after currentLessonId if specified)
 * 2) Uncompleted lessons in tracks unlocked by completing prerequisites or already enrolled
 * 3) Remaining foundational/intermediate tracks
 */
export function getRecommendedNextLessons(
  tracks: LearningTrack[],
  completedLessonIds: string[],
  options?: {
    currentTrackId?: string;
    currentLessonId?: string;
    enrolledTrackIds?: string[];
    limit?: number;
  }
): RecommendedLessonItem[] {
  const completedSet = new Set(completedLessonIds);
  const enrolledSet = new Set(options?.enrolledTrackIds ?? []);
  const limit = options?.limit ?? 3;
  const results: RecommendedLessonItem[] = [];
  const seenLessonIds = new Set<string>();
  if (options?.currentLessonId) seenLessonIds.add(options.currentLessonId);

  const pushLesson = (
    track: LearningTrack,
    module: CourseModule,
    lesson: Lesson,
    reason: string
  ) => {
    if (results.length >= limit || seenLessonIds.has(lesson.id)) return;
    seenLessonIds.add(lesson.id);
    results.push({ track, module, lesson, reason });
  };

  // 1. Continue current track
  if (options?.currentTrackId) {
    const activeTrack = tracks.find((t) => t.id === options.currentTrackId);
    if (activeTrack) {
      const pairs = activeTrack.modules.flatMap((m) =>
        m.lessons.map((l) => ({ module: m, lesson: l }))
      );
      const currentIdx = options.currentLessonId
        ? pairs.findIndex((p) => p.lesson.id === options.currentLessonId)
        : -1;
      const orderedPairs =
        currentIdx >= 0
          ? [...pairs.slice(currentIdx + 1), ...pairs.slice(0, currentIdx)]
          : pairs;

      for (const pair of orderedPairs) {
        if (!completedSet.has(pair.lesson.id)) {
          pushLesson(
            activeTrack,
            pair.module,
            pair.lesson,
            `Next in ${activeTrack.title}`
          );
          break;
        }
      }

      // Check downstream tracks that list activeTrack as a prerequisite
      for (const candidate of tracks) {
        if (candidate.id === activeTrack.id) continue;
        const dependsOnActive = candidate.prerequisites.some(
          (p) => p.toLowerCase() === activeTrack.title.toLowerCase()
        );
        if (!dependsOnActive) continue;
        for (const mod of candidate.modules) {
          const next = mod.lessons.find((l) => !completedSet.has(l.id));
          if (next) {
            pushLesson(
              candidate,
              mod,
              next,
              `Follow-up after ${activeTrack.title}`
            );
            break;
          }
        }
      }
    }
  }

  // 2. Enrolled tracks with remaining lessons
  for (const track of tracks) {
    if (!enrolledSet.has(track.id) || track.id === options?.currentTrackId) continue;
    for (const mod of track.modules) {
      const next = mod.lessons.find((l) => !completedSet.has(l.id));
      if (next) {
        pushLesson(track, mod, next, `Continue enrolled track`);
        break;
      }
    }
  }

  // 3. Any ready-to-start track with uncompleted lessons
  for (const track of tracks) {
    if (results.length >= limit) break;
    if (!areTrackPrerequisitesReady(track, tracks, completedLessonIds)) continue;
    for (const mod of track.modules) {
      const next = mod.lessons.find((l) => !completedSet.has(l.id));
      if (next) {
        pushLesson(track, mod, next, `Ready for your current level`);
        break;
      }
    }
  }

  // 4. Fallback across any uncompleted lessons
  for (const track of tracks) {
    if (results.length >= limit) break;
    for (const mod of track.modules) {
      const next = mod.lessons.find((l) => !completedSet.has(l.id));
      if (next) {
        pushLesson(track, mod, next, `Explore Track ${track.code}`);
        break;
      }
    }
  }

  return results;
}
