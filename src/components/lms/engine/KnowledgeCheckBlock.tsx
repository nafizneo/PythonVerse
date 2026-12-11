import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { KnowledgeCheckQuestion } from '../../../types/pythonverse';
import { InlineFormattedText } from './RichProse';

interface KnowledgeCheckBlockProps {
  question: KnowledgeCheckQuestion;
  isCompleted: boolean;
  onPass: () => void;
}

export function KnowledgeCheckBlock({
  question,
  isCompleted,
  onPass,
}: KnowledgeCheckBlockProps) {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setSelectedChoice(null);
    setSubmitted(false);
    setShowHint(false);
  }, [question.id]);

  const handleSubmit = () => {
    if (selectedChoice === null) return;
    setSubmitted(true);
    if (selectedChoice === question.correctIndex) {
      onPass();
    }
  };

  const handleReset = () => {
    setSelectedChoice(null);
    setSubmitted(false);
  };

  const isCorrectSelection =
    submitted && selectedChoice === question.correctIndex;

  return (
    <section className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] dark:text-[#A1A8B8]">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              Knowledge Check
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
            Verify Concept Understanding
          </h2>
        </div>

        {question.hint && (
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap self-start"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
          </button>
        )}
      </div>

      {showHint && question.hint && (
        <div className="rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#12151E] px-4 py-3 text-xs text-[#475569] dark:text-[#D4D8E1]">
          Hint: <InlineFormattedText text={question.hint} />
        </div>
      )}

      <p className="text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]">
        <InlineFormattedText text={question.prompt} />
      </p>

      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          const selected = selectedChoice === idx;
          const isCorrect = idx === question.correctIndex;
          const letter = String.fromCharCode(65 + idx);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedChoice(idx);
                setSubmitted(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                submitted && isCorrect
                  ? 'border-emerald-500 bg-emerald-500/10 text-[#0B1120] dark:text-white'
                  : submitted && selected && !isCorrect
                  ? 'border-rose-500 bg-rose-500/10 text-[#0B1120] dark:text-white'
                  : selected
                  ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E] text-[#0B1120] dark:text-white'
                  : 'border-[#E3E7EE] dark:border-[#1F2430] text-[#334155] dark:text-[#D4D8E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mt-0.5 shrink-0">
                {letter}.
              </span>
              <span className="min-w-0">
                <InlineFormattedText text={opt} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={selectedChoice === null}
          onClick={handleSubmit}
          className="px-4 min-h-[40px] rounded-md bg-[#0B1120] dark:bg-[#FACC15] text-white dark:text-[#08090C] text-xs font-semibold disabled:opacity-40 transition-colors whitespace-nowrap"
        >
          Check answer
        </button>

        {submitted && !isCorrectSelection && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try again</span>
          </button>
        )}

        {submitted && (
          <p className="text-xs text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
            <span className="font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
              {isCorrectSelection ? 'Correct — ' : 'Not quite — '}
            </span>
            <InlineFormattedText text={question.explanation} />
          </p>
        )}
      </div>
    </section>
  );
}
