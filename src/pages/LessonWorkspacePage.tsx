import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Play,
  RotateCcw,
} from 'lucide-react';
import { getTrackBySlug, LEARNING_TRACKS } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import { simulatePythonExecution } from '../utils/pythonEngine';
import {
  getAdjacentLessons,
  getRecommendedNextLessons,
} from '../utils/lmsEngine';
import { CodeBlock } from '../components/CodeBlock';
import { CodeEditor } from '../components/CodeEditor';
import { CourseSyllabusSidebar } from '../components/lms/CourseSyllabusSidebar';
import { RecommendedLessonsSection } from '../components/lms/RecommendedLessonsSection';

export function LessonWorkspacePage() {
  const { trackSlug, lessonSlug } = useParams();
  const navigate = useNavigate();
  const {
    user,
    toggleLessonComplete,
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

  const [exerciseCode, setExerciseCode] = useState(currentLesson.exercise.starterCode);
  const [exerciseOutput, setExerciseOutput] = useState<string[] | null>(null);
  const [exerciseError, setExerciseError] = useState<string | null>(null);
  const [exercisePassed, setExercisePassed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setExerciseCode(currentLesson.exercise.starterCode);
    setExerciseOutput(null);
    setExerciseError(null);
    setExercisePassed(false);
    setShowHint(false);
    setShowSolution(false);
    setSelectedChoice(null);
    setQuizSubmitted(false);
    enrollTrack(track.id);
  }, [currentLesson.id, track.id]);

  const runExercise = () => {
    const res = simulatePythonExecution(exerciseCode);
    setExerciseOutput(res.stdout);
    setExerciseError(res.stderr);
    const joined = res.stdout.join('\n');
    setExercisePassed(!res.stderr && joined.includes(currentLesson.exercise.expectedOutputSnippet));
  };

  const isCompleted = user.completedLessonIds.includes(currentLesson.id);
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

        {/* Main Lesson Study Content */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-8 min-w-0">
          {/* Header Card */}
          <div className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
                  Lesson {currentIndex + 1} of {totalLessons}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentModule.title}</span>
                <span aria-hidden="true">·</span>
                <span>{currentLesson.durationMinutes} min study</span>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(lessonRoute, currentLesson.title, 'Lesson')}
                aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark this lesson'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
                  bookmarked
                    ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15] bg-[#EFF6FF] dark:bg-[#161E2E]'
                    : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{bookmarked ? 'Bookmarked' : 'Save bookmark'}</span>
              </button>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              {currentLesson.title}
            </h1>
            <p className="text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed max-w-3xl">
              {currentLesson.summary}
            </p>

            {/* Learning Objectives */}
            <div className="pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
              <h2 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-2.5">
                Learning Objectives
              </h2>
              <ul className="space-y-1.5">
                {currentLesson.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2 text-sm text-[#1E293B] dark:text-[#E5E7EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lesson Sections */}
          <div className="space-y-6">
            {currentLesson.sections.map((sec) => (
              <section
                key={sec.heading}
                className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4"
              >
                <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  {sec.heading}
                </h2>
                <div className="space-y-3 text-[15px] leading-7 text-[#334155] dark:text-[#D4D8E1] max-w-[70ch]">
                  {sec.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {sec.codeExample && (
                  <div className="pt-2">
                    <CodeBlock
                      title={sec.codeExample.title}
                      language={sec.codeExample.language}
                      code={sec.codeExample.code}
                      output={sec.codeExample.output}
                    />
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Visual Explanation Diagram */}
          {currentLesson.visualExplanation && (
            <section className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  Visual model: {currentLesson.visualExplanation.title}
                </h2>
                <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
                  {currentLesson.visualExplanation.caption}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {currentLesson.visualExplanation.nodes.map((node, i) => (
                  <div
                    key={node.label}
                    className={`p-4 rounded-lg border ${
                      node.accent === 'blue'
                        ? 'border-[#2563EB]/40 bg-[#EFF6FF]/60 dark:bg-[#131C2E]'
                        : node.accent === 'yellow'
                        ? 'border-[#CA8A04]/40 bg-[#FEFCE8]/60 dark:bg-[#1E1A0F]'
                        : 'border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#12151E]'
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#64748B] dark:text-[#A1A8B8] mb-1">
                      Step {i + 1}
                    </div>
                    <div className="font-mono text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                      {node.label}
                    </div>
                    <div className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-1">
                      {node.detail}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Interactive Exercise */}
          <section className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
            <div className="p-6 border-b border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  Interactive Exercise
                </h2>
                <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
                  {currentLesson.exercise.prompt}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
                >
                  {showHint ? 'Hide hint' : 'Show hint'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
                >
                  {showSolution ? 'Hide solution' : 'Solution'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExerciseCode(currentLesson.exercise.starterCode);
                    setExerciseOutput(null);
                    setExerciseError(null);
                    setExercisePassed(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={runExercise}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Run Exercise</span>
                </button>
              </div>
            </div>

            {showHint && (
              <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-[#12151E] border-b border-[#E3E7EE] dark:border-[#1F2430] text-xs text-[#475569] dark:text-[#D4D8E1]">
                Hint: {currentLesson.exercise.hint}
              </div>
            )}

            {showSolution && (
              <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-[#12151E] border-b border-[#E3E7EE] dark:border-[#1F2430] space-y-2">
                <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8]">
                  <span className="font-medium">Reference solution</span>
                  <button
                    type="button"
                    onClick={() => setExerciseCode(currentLesson.exercise.solutionCode)}
                    className="font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    Load into editor
                  </button>
                </div>
                <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap">
                  {currentLesson.exercise.solutionCode}
                </pre>
              </div>
            )}

            <CodeEditor
              value={exerciseCode}
              onChange={setExerciseCode}
              onRun={runExercise}
              ariaLabel="Lesson interactive Python exercise editor"
              minHeightClass="min-h-[160px]"
            />

            {(exerciseOutput || exerciseError) && (
              <div className="p-4 border-t border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#080A0F] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#64748B] dark:text-[#A1A8B8]">
                    Simulated Output Preview
                  </span>
                  <span
                    className={`font-semibold ${
                      exercisePassed
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#B45309] dark:text-[#FACC15]'
                    }`}
                  >
                    {exercisePassed
                      ? 'Passed: Expected output matched'
                      : `Expected output containing "${currentLesson.exercise.expectedOutputSnippet}"`}
                  </span>
                </div>
                <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap">
                  {exerciseError || exerciseOutput?.join('\n')}
                </pre>
              </div>
            )}
          </section>

          {/* Knowledge Check */}
          <section className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              Knowledge Check
            </h2>
            <p className="text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]">
              {currentLesson.knowledgeCheck.prompt}
            </p>
            <div className="space-y-2">
              {currentLesson.knowledgeCheck.options.map((opt, idx) => {
                const selected = selectedChoice === idx;
                const isCorrect = idx === currentLesson.knowledgeCheck.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedChoice(idx);
                      setQuizSubmitted(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                      quizSubmitted && isCorrect
                        ? 'border-emerald-500 bg-emerald-500/10 text-[#0B1120] dark:text-white'
                        : quizSubmitted && selected && !isCorrect
                        ? 'border-rose-500 bg-rose-500/10 text-[#0B1120] dark:text-white'
                        : selected
                        ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E] text-[#0B1120] dark:text-white'
                        : 'border-[#E3E7EE] dark:border-[#1F2430] text-[#334155] dark:text-[#D4D8E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                disabled={selectedChoice === null}
                onClick={() => setQuizSubmitted(true)}
                className="px-4 py-2 rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold disabled:opacity-40 transition-colors"
              >
                Check answer
              </button>
              {quizSubmitted && (
                <p className="text-xs text-[#475569] dark:text-[#A1A8B8]">
                  {selectedChoice === currentLesson.knowledgeCheck.correctIndex ? 'Correct — ' : 'Not quite — '}
                  {currentLesson.knowledgeCheck.explanation}
                </p>
              )}
            </div>
          </section>

          {/* Footer Controls: Mark Completed + Prev / Next */}
          <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleLessonComplete(currentLesson.id, currentLesson.title, lessonRoute)}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  isCompleted
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? 'Completed' : 'Mark as completed'}</span>
              </button>

              {!isCompleted && (nextLesson || recommendedNext[0]) && (
                <button
                  type="button"
                  onClick={handleCompleteAndContinue}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap"
                >
                  <span>Complete & continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => navigate(`${track.route}/${prevLesson.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              ) : (
                <Link
                  to={track.route}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Course overview</span>
                </Link>
              )}

              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => navigate(`${track.route}/${nextLesson.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Next lesson</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  to={track.route}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Course overview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Recommended Next Lessons */}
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
