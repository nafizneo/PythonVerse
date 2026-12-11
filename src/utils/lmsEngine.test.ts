import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areTrackPrerequisitesReady,
  filterCourses,
  getAdjacentLessons,
  getCourseStats,
  getPrerequisiteStatuses,
  getRecommendedNextLessons,
} from './lmsEngine';
import { LEARNING_PATHS, LEARNING_TRACKS, getTrackBySlug } from '../data/curriculum';
import { simulatePythonExecution } from './pythonEngine';

test('Python Fundamentals contains 4 structured modules and 10 runnable lessons', () => {
  const fundamentals = getTrackBySlug('python-fundamentals');
  assert.ok(fundamentals);
  assert.equal(fundamentals.modules.length, 4);
  const allLessons = fundamentals.modules.flatMap((m) => m.lessons);
  assert.equal(allLessons.length, 10);

  for (const lesson of allLessons) {
    assert.ok(lesson.objectives.length >= 2, `Missing objectives on ${lesson.slug}`);
    assert.ok(lesson.sections.length >= 1, `Missing sections on ${lesson.slug}`);
    assert.ok(lesson.knowledgeCheck.options.length === 4, `Invalid quiz on ${lesson.slug}`);
    const exec = simulatePythonExecution(lesson.exercise.solutionCode);
    assert.equal(exec.stderr, null, `Exercise error on ${lesson.slug}: ${exec.stderr}`);
    const output = exec.stdout.join('\n');
    assert.ok(
      output.includes(lesson.exercise.expectedOutputSnippet),
      `Expected "${lesson.exercise.expectedOutputSnippet}" in output for ${lesson.slug}, got: ${output}`
    );
  }
});

test('getCourseStats computes accurate course and module completion statistics', () => {
  const fundamentals = getTrackBySlug('python-fundamentals')!;
  const stats = getCourseStats(fundamentals, ['les-f1-1', 'les-f1-2']);
  assert.equal(stats.totalLessons, 10);
  assert.equal(stats.completedCount, 2);
  assert.equal(stats.percent, 20);
  assert.equal(stats.nextLesson?.id, 'les-f1-3');
  assert.equal(stats.moduleStats[0].completedCount, 2);
  assert.equal(stats.moduleStats[0].totalLessons, 3);
  assert.equal(stats.moduleStats[0].percent, 67);
});

test('getPrerequisiteStatuses resolves open-entry and track prerequisites accurately', () => {
  const fundamentals = getTrackBySlug('python-fundamentals')!;
  const intermediate = getTrackBySlug('python-intermediate')!;

  const fundPrereqs = getPrerequisiteStatuses(fundamentals, LEARNING_TRACKS, []);
  assert.equal(fundPrereqs[0].satisfied, true);
  assert.equal(areTrackPrerequisitesReady(fundamentals, LEARNING_TRACKS, []), true);

  const intPrereqsEmpty = getPrerequisiteStatuses(intermediate, LEARNING_TRACKS, []);
  assert.equal(intPrereqsEmpty[0].matchedTrack?.slug, 'python-fundamentals');
  assert.equal(intPrereqsEmpty[0].satisfied, false);
  assert.equal(areTrackPrerequisitesReady(intermediate, LEARNING_TRACKS, []), false);

  const fundLessonIds = fundamentals.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const halfIds = fundLessonIds.slice(0, 5);
  assert.equal(areTrackPrerequisitesReady(intermediate, LEARNING_TRACKS, halfIds), true);
});

test('filterCourses searches across lesson titles and orders by selected learning path', () => {
  const contextSearch = filterCourses(LEARNING_TRACKS, { query: 'context manager' });
  assert.ok(contextSearch.some((t) => t.slug === 'python-fundamentals'));

  const corePath = LEARNING_PATHS.find((p) => p.slug === 'core-python-mastery')!;
  const pathFiltered = filterCourses(LEARNING_TRACKS, { learningPath: corePath });
  assert.deepEqual(
    pathFiltered.map((t) => t.slug),
    ['python-fundamentals', 'python-intermediate', 'advanced-python']
  );
});

test('getAdjacentLessons navigates sequentially across modules', () => {
  const fundamentals = getTrackBySlug('python-fundamentals')!;
  const thirdLesson = getAdjacentLessons(fundamentals, 'strings-fstrings-slicing');
  assert.equal(thirdLesson.prevLesson?.slug, 'numbers-booleans-operators');
  assert.equal(thirdLesson.nextLesson?.slug, 'conditionals-and-loops');
  assert.equal(thirdLesson.currentModule.id, 'mod-f1');

  const lastLesson = getAdjacentLessons(fundamentals, 'modules-packages-script-structure');
  assert.equal(lastLesson.nextLesson, null);
  assert.equal(lastLesson.prevLesson?.slug, 'files-context-managers-json');
});

test('getRecommendedNextLessons prioritizes active track continuation and follow-up tracks', () => {
  const recsFromFirst = getRecommendedNextLessons(LEARNING_TRACKS, ['les-f1-1', 'les-f1-2'], {
    currentTrackId: 'track-fundamentals',
    currentLessonId: 'les-f1-1',
    enrolledTrackIds: ['track-fundamentals', 'track-intermediate'],
    limit: 3,
  });

  assert.equal(recsFromFirst.length, 3);
  assert.equal(recsFromFirst[0].lesson.id, 'les-f1-3');
  assert.ok(recsFromFirst.every((r) => r.lesson.id !== 'les-f1-1'));

  const recsFromThird = getRecommendedNextLessons(LEARNING_TRACKS, ['les-f1-1', 'les-f1-2'], {
    currentTrackId: 'track-fundamentals',
    currentLessonId: 'les-f1-2',
    enrolledTrackIds: ['track-fundamentals', 'track-intermediate'],
    limit: 3,
  });
  assert.equal(recsFromThird[0].lesson.id, 'les-f2-1');
});
