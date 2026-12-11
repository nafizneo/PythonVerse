import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw } from 'lucide-react';
import { FillInCodeExercise } from '../../../types/pythonverse';
import {
  FillInEvaluationResult,
  evaluateFillInCode,
  parseTemplateLineSegments,
} from '../../../utils/lessonEngine';
import { HighlightedPython } from '../../CodeBlock';
import { OutputPanel } from './OutputPanel';
import { InlineFormattedText } from './RichProse';

interface FillInCodeBlockProps {
  exercise: FillInCodeExercise;
  isCompleted: boolean;
  onPass: () => void;
}

export function FillInCodeBlock({
  exercise,
  isCompleted,
  onPass,
}: FillInCodeBlockProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [evaluation, setEvaluation] = useState<FillInEvaluationResult | null>(null);

  useEffect(() => {
    setValues({});
    setShowHint(false);
    setRevealed(false);
    setEvaluation(null);
  }, [exercise.id]);

  const blankMap = new Map(exercise.blanks.map((b) => [b.id, b]));
  const resultMap = new Map((evaluation?.blankResults || []).map((r) => [r.id, r]));
  const lines = exercise.codeTemplate.split('\n');

  const handleBlankChange = (blankId: string, nextValue: string) => {
    setValues((prev) => ({ ...prev, [blankId]: nextValue }));
    setEvaluation(null);
    setRevealed(false);
  };

  const handleCheck = () => {
    const res = evaluateFillInCode(exercise, values);
    setEvaluation(res);
    if (res.passed) {
      onPass();
    }
  };

  const handleRevealSolution = () => {
    const solved: Record<string, string> = {};
    for (const blank of exercise.blanks) {
      solved[blank.id] = blank.expected;
    }
    setValues(solved);
    setRevealed(true);
    const res = evaluateFillInCode(exercise, solved);
    setEvaluation(res);
  };

  const handleReset = () => {
    setValues({});
    setRevealed(false);
    setEvaluation(null);
  };

  return (
    <section className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
      <div className="p-6 border-b border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] dark:text-[#A1A8B8]">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              Fill in the Code
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {exercise.blanks.length} {exercise.blanks.length === 1 ? 'blank' : 'blanks'}
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Completed</span>
                </span>
              </>
            )}
          </div>
          <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Complete the Python Expression
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
            <InlineFormattedText text={exercise.prompt} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
          </button>
          <button
            type="button"
            onClick={handleRevealSolution}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reveal solution</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-[#12151E] border-b border-[#E3E7EE] dark:border-[#1F2430] text-xs text-[#475569] dark:text-[#D4D8E1]">
          Hint: <InlineFormattedText text={exercise.hint} />
        </div>
      )}

      {/* Interactive code template with inline blank inputs */}
      <div className="overflow-x-auto p-4 sm:px-6 font-mono text-[13px] bg-[#FAFBFD] dark:bg-[#0B0D13] border-b border-[#E3E7EE] dark:border-[#1F2430]">
        <div className="flex min-w-0">
          <div
            aria-hidden="true"
            className="select-none pr-4 mr-4 text-right text-[#94A3B8] dark:text-[#525A6C] border-r border-[#E3E7EE] dark:border-[#1D222E] tabular-nums shrink-0"
          >
            {lines.map((_, i) => (
              <div key={i} className="leading-8">
                {i + 1}
              </div>
            ))}
          </div>

          <div className="flex-1 min-w-0 space-y-0.5">
            {lines.map((line, lineIdx) => {
              const segments = parseTemplateLineSegments(line);
              return (
                <div
                  key={lineIdx}
                  className="leading-8 min-h-[2rem] whitespace-pre flex items-center flex-nowrap"
                >
                  {segments.length === 0 ? (
                    <span>&nbsp;</span>
                  ) : (
                    segments.map((seg, segIdx) => {
                      if (seg.kind === 'code') {
                        return (
                          <span key={segIdx} className="inline-flex items-center">
                            <HighlightedPython code={seg.value} />
                          </span>
                        );
                      }
                      const blank = blankMap.get(seg.value);
                      const check = resultMap.get(seg.value);
                      const val = values[seg.value] ?? '';
                      const minChars = Math.max(blank?.expected.length || 6, 6);
                      return (
                        <input
                          key={segIdx}
                          type="text"
                          value={val}
                          aria-label={blank?.label || `Blank ${seg.value}`}
                          placeholder="___"
                          onChange={(e) => handleBlankChange(seg.value, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleCheck();
                            }
                          }}
                          spellCheck={false}
                          autoCapitalize="off"
                          autoComplete="off"
                          autoCorrect="off"
                          style={{ width: `${Math.max(minChars + 3, val.length + 3)}ch` }}
                          className={`mx-1 px-2 py-0.5 rounded border font-mono text-[13px] leading-5 focus:outline-none transition-colors ${
                            check
                              ? check.isValid
                                ? 'border-emerald-500 bg-emerald-500/10 text-[#0B1120] dark:text-white'
                                : 'border-rose-500 bg-rose-500/10 text-[#0B1120] dark:text-white'
                              : 'border-[#2563EB]/60 dark:border-[#FACC15]/50 bg-white dark:bg-[#141824] text-[#0B1120] dark:text-[#F4F5F7] focus:border-[#2563EB] dark:focus:border-[#FACC15]'
                          }`}
                        />
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action bar & feedback */}
      <div className="p-6 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Check &amp; run code</span>
          </button>

          {evaluation && (
            <p className="text-xs text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
              <span className="font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                {revealed
                  ? 'Solution loaded — '
                  : evaluation.passed
                  ? 'All blanks valid — '
                  : 'Check blanks — '}
              </span>
              <InlineFormattedText text={exercise.explanation} />
            </p>
          )}
        </div>
      </div>

      {evaluation && (
        <OutputPanel
          result={evaluation.execution}
          title="Assembled Code Output"
          statusLabel={
            revealed
              ? 'Reference blanks applied'
              : evaluation.passed
              ? 'Passed: Blanks & stdout verified'
              : `Expected stdout containing "${exercise.expectedOutputSnippet}"`
          }
          statusTone={
            revealed
              ? 'neutral'
              : evaluation.passed
              ? 'pass'
              : evaluation.execution.stderr
              ? 'error'
              : 'warn'
          }
        />
      )}
    </section>
  );
}
