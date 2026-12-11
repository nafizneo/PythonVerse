import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { LearningTrack, Lesson } from '../../types/pythonverse';
import {
  getLessonCheckpointSummary,
  resolvePredictQuestion,
} from '../../utils/lessonEngine';
import { CodeBlock } from '../CodeBlock';
import { FillInCodeBlock } from './engine/FillInCodeBlock';
import { InteractiveExerciseBlock } from './engine/InteractiveExerciseBlock';
import { InteractiveVisualModel } from './engine/InteractiveVisualModel';
import { KnowledgeCheckBlock } from './engine/KnowledgeCheckBlock';
import { PredictOutputBlock } from './engine/PredictOutputBlock';
import { InlineFormattedText, RichProse } from './engine/RichProse';

interface LessonRendererProps {
  track: LearningTrack;
  lesson: Lesson;
  lessonIndex: number;
  totalLessons: number;
  moduleTitle: string;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
  isCompleted: boolean;
  completedCheckpoints: string[];
  isBookmarked: boolean;
  hasContinueTarget: boolean;
  onToggleBookmark: () => void;
  onToggleComplete: () => void;
  onCompleteAndContinue: () => void;
  onMarkCheckpoint: (checkpointId: string) => void;
  onNavigateLesson: (slug: string) => void;
}

export function LessonRenderer({
  track,
  lesson,
  lessonIndex,
  totalLessons,
  moduleTitle,
  prevLesson,
  nextLesson,
  isCompleted,
  completedCheckpoints,
  isBookmarked,
  hasContinueTarget,
  onToggleBookmark,
  onToggleComplete,
  onCompleteAndContinue,
  onMarkCheckpoint,
  onNavigateLesson,
}: LessonRendererProps) {
  const mastery = getLessonCheckpointSummary(lesson, completedCheckpoints, isCompleted);
  const predictQuestion = resolvePredictQuestion(lesson);
  const checkpointCompleted = new Set(completedCheckpoints);

  return (
    <div className="space-y-8">
      {/* Lesson Header Card */}
      <header className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              Lesson {lessonIndex + 1} of {totalLessons}
            </span>
            <span aria-hidden="true">·</span>
            <span>{moduleTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.durationMinutes} min study</span>
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this lesson'}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-md border text-xs font-medium transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15] bg-[#EFF6FF] dark:bg-[#161E2E]'
                : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Bookmarked' : 'Save bookmark'}</span>
          </button>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
            {lesson.title}
          </h1>
          <p className="text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed max-w-3xl">
            <InlineFormattedText text={lesson.summary} />
          </p>
        </div>

        {/* Learning Objectives */}
        <div className="pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
          <h2 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-2.5">
            Learning Objectives
          </h2>
          <ul className="space-y-1.5">
            {lesson.objectives.map((obj) => (
              <li
                key={obj}
                className="flex items-start gap-2 text-sm text-[#1E293B] dark:text-[#E5E7EB]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                <span>
                  <InlineFormattedText text={obj} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Activity Mastery Progress */}
        <div className="pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
              Interactive Checkpoints
            </span>
            <span className="font-mono text-[#475569] dark:text-[#A1A8B8] tabular-nums">
              {mastery.completedCount} / {mastery.totalCount} completed ({mastery.percent}%)
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Lesson interactive checkpoints progress"
            aria-valuenow={mastery.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 w-full rounded-sm bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden"
          >
            <div
              className="h-full bg-[#2563EB] dark:bg-[#FACC15] transition-all duration-300"
              style={{ width: `${mastery.percent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {mastery.items.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs ${
                  item.completed
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-[#0B1120] dark:text-[#F4F5F7]'
                    : 'border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#12151E] text-[#64748B] dark:text-[#A1A8B8]'
                }`}
              >
                {item.completed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-[#94A3B8] dark:text-[#525A6C] shrink-0" />
                )}
                <span className="truncate font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Rich Educational Sections */}
      <div className="space-y-6">
        {lesson.sections.map((sec) => (
          <section
            key={sec.heading}
            className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5"
          >
            <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {sec.heading}
            </h2>
            <RichProse
              paragraphs={sec.body}
              callout={sec.callout}
              keyPoints={sec.keyPoints}
            />
            {sec.codeExample && (
              <div className="space-y-2 pt-1">
                <CodeBlock
                  title={sec.codeExample.title}
                  language={sec.codeExample.language}
                  code={sec.codeExample.code}
                  output={sec.codeExample.output}
                  runnable={sec.codeExample.runnable ?? sec.codeExample.language === 'python'}
                />
                {sec.codeExample.caption && (
                  <p className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
                    <InlineFormattedText text={sec.codeExample.caption} />
                  </p>
                )}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Interactive Visual Model */}
      {lesson.visualExplanation && (
        <InteractiveVisualModel visual={lesson.visualExplanation} />
      )}

      {/* Predict the Output */}
      <PredictOutputBlock
        question={predictQuestion}
        isCompleted={isCompleted || checkpointCompleted.has('predict')}
        onPass={() => onMarkCheckpoint('predict')}
      />

      {/* Fill in the Code */}
      {lesson.fillInCode && (
        <FillInCodeBlock
          exercise={lesson.fillInCode}
          isCompleted={isCompleted || checkpointCompleted.has('fill')}
          onPass={() => onMarkCheckpoint('fill')}
        />
      )}

      {/* Interactive Coding Exercise */}
      <InteractiveExerciseBlock
        lessonId={lesson.id}
        exercise={lesson.exercise}
        isCompleted={isCompleted || checkpointCompleted.has('exercise')}
        onPass={() => onMarkCheckpoint('exercise')}
      />

      {/* Multiple-Choice Knowledge Check */}
      <KnowledgeCheckBlock
        question={lesson.knowledgeCheck}
        isCompleted={isCompleted || checkpointCompleted.has('quiz')}
        onPass={() => onMarkCheckpoint('quiz')}
      />

      {/* Completion & Prev / Next Navigation Footer */}
      <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center justify-center gap-2 px-5 min-h-[42px] rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed' : 'Mark as completed'}</span>
          </button>

          {!isCompleted && hasContinueTarget && (
            <button
              type="button"
              onClick={onCompleteAndContinue}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap"
            >
              <span>Complete &amp; continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onNavigateLesson(prevLesson.slug)}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
          ) : (
            <Link
              to={track.route}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Course overview</span>
            </Link>
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigateLesson(nextLesson.slug)}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Next lesson</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link
              to={track.route}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Course overview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
