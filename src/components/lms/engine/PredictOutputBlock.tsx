import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw } from 'lucide-react';
import { PredictOutputQuestion } from '../../../types/pythonverse';
import { PredictEvaluationResult, evaluatePredictOutput } from '../../../utils/lessonEngine';
import { HighlightedPython } from '../../CodeBlock';
import { OutputPanel } from './OutputPanel';
import { InlineFormattedText } from './RichProse';

interface PredictOutputBlockProps {
  question: PredictOutputQuestion;
  isCompleted: boolean;
  onPass: () => void;
}

export function PredictOutputBlock({
  question,
  isCompleted,
  onPass,
}: PredictOutputBlockProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [typedPrediction, setTypedPrediction] = useState<string>('');
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [evaluation, setEvaluation] = useState<PredictEvaluationResult | null>(null);

  useEffect(() => {
    setSelectedOption('');
    setTypedPrediction('');
    setShowHint(false);
    setRevealed(false);
    setEvaluation(null);
  }, [question.id]);

  const activePrediction =
    question.options && question.options.length > 0 ? selectedOption : typedPrediction;

  const handleCheck = () => {
    const result = evaluatePredictOutput(question, activePrediction);
    setEvaluation(result);
    if (result.passed) {
      onPass();
    }
  };

  const handleReveal = () => {
    setRevealed(true);
    if (question.options && question.options.length > 0) {
      setSelectedOption(question.expectedOutput);
    } else {
      setTypedPrediction(question.expectedOutput);
    }
    const result = evaluatePredictOutput(question, question.expectedOutput);
    setEvaluation(result);
  };

  const handleReset = () => {
    setSelectedOption('');
    setTypedPrediction('');
    setRevealed(false);
    setEvaluation(null);
  };

  const lines = question.code.split('\n');

  return (
    <section className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
      <div className="p-6 border-b border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] dark:text-[#A1A8B8]">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              Predict the Output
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
            Trace Before Running
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
            <InlineFormattedText text={question.prompt} />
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
            onClick={handleReveal}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reveal answer</span>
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
          Hint: <InlineFormattedText text={question.hint} />
        </div>
      )}

      {/* Syntax-highlighted snippet */}
      <div className="overflow-x-auto p-4 sm:px-6 font-mono text-[13px] bg-[#FAFBFD] dark:bg-[#0B0D13] border-b border-[#E3E7EE] dark:border-[#1F2430]">
        <div className="flex min-w-0">
          <div
            aria-hidden="true"
            className="select-none pr-4 mr-4 text-right text-[#94A3B8] dark:text-[#525A6C] border-r border-[#E3E7EE] dark:border-[#1D222E] tabular-nums shrink-0"
          >
            {lines.map((_, i) => (
              <div key={i} className="leading-6">
                {i + 1}
              </div>
            ))}
          </div>
          <pre className="flex-1 min-w-0 m-0 bg-transparent p-0 pr-4 font-mono text-[13px]">
            <code>
              <HighlightedPython code={question.code} />
            </code>
          </pre>
        </div>
      </div>

      {/* Prediction inputs */}
      <div className="p-6 space-y-4">
        {question.options && question.options.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {question.options.map((opt) => {
              const selected = selectedOption === opt;
              const isExpected =
                evaluation && opt.trim() === question.expectedOutput.trim();
              const isWrongSelected =
                evaluation && !evaluation.passed && selected && !isExpected;

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setSelectedOption(opt);
                    setEvaluation(null);
                    setRevealed(false);
                  }}
                  className={`text-left px-4 py-3 rounded-lg border font-mono text-xs whitespace-pre-wrap transition-colors ${
                    evaluation && isExpected
                      ? 'border-emerald-500 bg-emerald-500/10 text-[#0B1120] dark:text-white'
                      : isWrongSelected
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
        ) : (
          <div className="space-y-2">
            <label
              htmlFor={`predict-input-${question.id}`}
              className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8]"
            >
              Your predicted stdout output
            </label>
            <textarea
              id={`predict-input-${question.id}`}
              rows={3}
              value={typedPrediction}
              onChange={(e) => {
                setTypedPrediction(e.target.value);
                setEvaluation(null);
                setRevealed(false);
              }}
              placeholder="Type exact printed lines here..."
              spellCheck={false}
              className="w-full rounded-lg border border-[#E3E7EE] dark:border-[#242A38] bg-[#FAFBFD] dark:bg-[#0B0D13] px-3.5 py-2.5 font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#FACC15]"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={activePrediction.trim().length === 0}
            onClick={handleCheck}
            className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-40 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Check &amp; run</span>
          </button>

          {evaluation && (
            <p className="text-xs text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
              <span className="font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                {revealed
                  ? 'Revealed — '
                  : evaluation.passed
                  ? 'Accurate trace — '
                  : 'Mismatch — '}
              </span>
              <InlineFormattedText text={question.explanation} />
            </p>
          )}
        </div>
      </div>

      {evaluation && (
        <OutputPanel
          result={evaluation.execution}
          title="Actual Executed Output"
          statusLabel={
            revealed
              ? 'Answer revealed'
              : evaluation.passed
              ? 'Prediction matched stdout'
              : 'Prediction differed from stdout'
          }
          statusTone={revealed ? 'neutral' : evaluation.passed ? 'pass' : 'warn'}
        />
      )}
    </section>
  );
}
