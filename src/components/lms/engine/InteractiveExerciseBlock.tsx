import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw } from 'lucide-react';
import { LessonExercise } from '../../../types/pythonverse';
import { SimulatedExecutionResult, simulatePythonExecution } from '../../../utils/pythonEngine';
import { CodeEditor } from '../../CodeEditor';
import { OutputPanel } from './OutputPanel';
import { InlineFormattedText } from './RichProse';

interface InteractiveExerciseBlockProps {
  lessonId: string;
  exercise: LessonExercise;
  isCompleted: boolean;
  onPass: () => void;
}

export function InteractiveExerciseBlock({
  lessonId,
  exercise,
  isCompleted,
  onPass,
}: InteractiveExerciseBlockProps) {
  const [code, setCode] = useState(exercise.starterCode);
  const [result, setResult] = useState<SimulatedExecutionResult | null>(null);
  const [passed, setPassed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setCode(exercise.starterCode);
    setResult(null);
    setPassed(false);
    setShowHint(false);
    setShowSolution(false);
  }, [lessonId, exercise.starterCode]);

  const handleRun = () => {
    const res = simulatePythonExecution(code);
    setResult(res);
    const joined = res.stdout.join('\n');
    const didPass = !res.stderr && joined.includes(exercise.expectedOutputSnippet);
    setPassed(didPass);
    if (didPass) {
      onPass();
    }
  };

  const handleReset = () => {
    setCode(exercise.starterCode);
    setResult(null);
    setPassed(false);
  };

  return (
    <section className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
      <div className="p-6 border-b border-[#E3E7EE] dark:border-[#1F2430] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B] dark:text-[#A1A8B8]">
            <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
              Interactive Exercise
            </span>
            {(isCompleted || passed) && (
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
            Write &amp; Run Python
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
            onClick={() => setShowSolution((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showSolution ? 'Hide solution' : 'Solution'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 min-h-[38px] rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run Exercise</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-[#12151E] border-b border-[#E3E7EE] dark:border-[#1F2430] text-xs text-[#475569] dark:text-[#D4D8E1]">
          Hint: <InlineFormattedText text={exercise.hint} />
        </div>
      )}

      {showSolution && (
        <div className="px-6 py-3 bg-[#FAFBFD] dark:bg-[#12151E] border-b border-[#E3E7EE] dark:border-[#1F2430] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8]">
            <span className="font-medium">Reference solution</span>
            <button
              type="button"
              onClick={() => {
                setCode(exercise.solutionCode);
                setResult(null);
                setPassed(false);
              }}
              className="font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              Load into editor
            </button>
          </div>
          <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap">
            {exercise.solutionCode}
          </pre>
        </div>
      )}

      <CodeEditor
        value={code}
        onChange={setCode}
        onRun={handleRun}
        ariaLabel="Lesson interactive Python exercise editor"
        minHeightClass="min-h-[170px]"
      />

      {result && (
        <OutputPanel
          result={result}
          title="Simulated Exercise Output"
          statusLabel={
            passed
              ? 'Passed: Expected output matched'
              : result.stderr
              ? 'Execution error'
              : `Expected output containing "${exercise.expectedOutputSnippet}"`
          }
          statusTone={passed ? 'pass' : result.stderr ? 'error' : 'warn'}
        />
      )}
    </section>
  );
}
