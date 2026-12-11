import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { VisualExplanation } from '../../../types/pythonverse';
import { normalizeVisualExplanation } from '../../../utils/lessonEngine';
import { HighlightedPython } from '../../CodeBlock';
import { InlineFormattedText } from './RichProse';

interface InteractiveVisualModelProps {
  visual: VisualExplanation;
}

export function InteractiveVisualModel({ visual }: InteractiveVisualModelProps) {
  const steps = normalizeVisualExplanation(visual);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [visual.title]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length]);

  const currentStep = steps[stepIndex] || steps[0];

  const handleSelectStep = (idx: number) => {
    setIsPlaying(false);
    setStepIndex(idx);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const togglePlay = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const modelKindLabel =
    visual.kind === 'memory-model'
      ? 'Memory & Object Model'
      : visual.kind === 'call-stack'
      ? 'Call Stack Trace'
      : visual.kind === 'array-layout'
      ? 'Data Structure Layout'
      : 'Execution Trace';

  return (
    <section
      aria-label={`Interactive visual model: ${visual.title}`}
      className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              {modelKindLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Step {stepIndex + 1} of {steps.length}
            </span>
          </div>
          <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            {visual.title}
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
            <InlineFormattedText text={visual.caption} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={stepIndex === 0}
            aria-label="Previous step"
            className="inline-flex items-center gap-1 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] disabled:opacity-40 transition-colors whitespace-nowrap"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause step playback' : 'Play steps automatically'}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : stepIndex >= steps.length - 1 ? 'Replay' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={stepIndex >= steps.length - 1}
            aria-label="Next step"
            className="inline-flex items-center gap-1 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] disabled:opacity-40 transition-colors whitespace-nowrap"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset visual model"
            className="inline-flex items-center gap-1 px-2.5 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Clickable step selector bar */}
      <div
        role="tablist"
        aria-label="Execution model steps"
        className="grid grid-cols-1 sm:grid-cols-3 gap-2"
      >
        {steps.map((step, idx) => {
          const active = idx === stepIndex;
          return (
            <button
              key={step.title}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectStep(idx)}
              className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                active
                  ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E] text-[#0B1120] dark:text-[#F4F5F7]'
                  : 'border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#12151E] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              <div className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                Step {idx + 1}
              </div>
              <div className="text-xs font-semibold mt-0.5 line-clamp-1">{step.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active step inspection stage */}
      {currentStep && (
        <div className="rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#0B0D13] p-4 sm:p-5 space-y-4">
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
              {currentStep.title}
            </div>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
              <InlineFormattedText text={currentStep.caption} />
            </p>
          </div>

          {currentStep.codeLine && (
            <div className="rounded-md border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] px-3.5 py-2 font-mono text-[13px] overflow-x-auto">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-medium text-[#2563EB] dark:text-[#FACC15] shrink-0">
                  Executing
                </span>
                <div className="min-w-0">
                  <HighlightedPython code={currentStep.codeLine} />
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentStep.bindings.map((binding) => (
              <div
                key={binding.label}
                className={`p-3.5 rounded-lg border transition-colors ${
                  binding.accent === 'blue'
                    ? 'border-[#2563EB]/45 bg-[#EFF6FF]/60 dark:bg-[#131C2E]'
                    : binding.accent === 'yellow'
                    ? 'border-[#CA8A04]/45 bg-[#FEFCE8]/60 dark:bg-[#1E1A0F]'
                    : 'border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#12151E]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                    {binding.label}
                  </span>
                  <span className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15] truncate">
                    {binding.value}
                  </span>
                </div>
                {binding.note && (
                  <p className="text-[11px] text-[#475569] dark:text-[#A1A8B8] mt-1.5 leading-relaxed">
                    {binding.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
