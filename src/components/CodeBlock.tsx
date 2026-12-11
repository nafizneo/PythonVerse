import { ReactNode, useState } from 'react';
import { Check, Copy, FileCode2, Play, RotateCcw } from 'lucide-react';
import {
  SimulatedExecutionResult,
  SyntaxToken,
  simulatePythonExecution,
  tokenizePythonLine,
} from '../utils/pythonEngine';
import { OutputPanel } from './lms/engine/OutputPanel';

interface CodeBlockProps {
  code: string;
  title?: string;
  language?: 'python' | 'bash' | 'text';
  output?: string;
  runnable?: boolean;
  showLineNumbers?: boolean;
  headerRight?: ReactNode;
}

const TOKEN_CLASSES: Record<SyntaxToken['type'], string> = {
  keyword: 'text-[#1D4ED8] dark:text-[#7AA2F7] font-medium',
  builtin: 'text-[#B45309] dark:text-[#FACC15]',
  string: 'text-[#15803D] dark:text-[#86EFAC]',
  comment: 'text-[#64748B] dark:text-[#737B8C] italic',
  number: 'text-[#C2410C] dark:text-[#FB923C]',
  decorator: 'text-[#A16207] dark:text-[#FBBF24]',
  operator: 'text-[#334155] dark:text-[#7DD3FC]',
  plain: 'text-[#0B1120] dark:text-[#E5E7EB]',
};

export function HighlightedPython({ code }: { code: string }) {
  const lines = code.split('\n');
  return (
    <>
      {lines.map((line, lineIdx) => {
        const tokens = tokenizePythonLine(line);
        return (
          <div key={lineIdx} className="leading-6 min-h-[1.5rem]">
            {tokens.length === 0 ? (
              <span>&nbsp;</span>
            ) : (
              tokens.map((tok, i) => (
                <span key={i} className={TOKEN_CLASSES[tok.type]}>
                  {tok.value}
                </span>
              ))
            )}
          </div>
        );
      })}
    </>
  );
}

export function CodeBlock({
  code,
  title,
  language = 'python',
  output,
  runnable = false,
  showLineNumbers = true,
  headerRight,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [liveResult, setLiveResult] = useState<SimulatedExecutionResult | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleRun = () => {
    const res = simulatePythonExecution(code, output);
    setLiveResult(res);
  };

  const lines = code.split('\n');
  const canRun = runnable && language === 'python';

  return (
    <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#0C0E14] overflow-hidden">
      {(title || language || headerRight || canRun) && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8] dark:bg-[#12151E]">
          <div className="flex items-center gap-2 min-w-0">
            <FileCode2 className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
            <span className="font-mono text-xs font-medium text-[#334155] dark:text-[#CBD5E1] truncate">
              {title || language}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {headerRight}
            {canRun && (
              <>
                {liveResult && (
                  <button
                    type="button"
                    onClick={() => setLiveResult(null)}
                    aria-label="Clear snippet output"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors px-2 py-1 rounded-md hover:bg-white/70 dark:hover:bg-[#1B1F2B] whitespace-nowrap"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRun}
                  aria-label={`Run ${title || 'Python snippet'}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors px-2.5 py-1 rounded-md whitespace-nowrap"
                >
                  <Play className="w-3 h-3" />
                  <span>{liveResult ? 'Re-run' : 'Run'}</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? 'Copied code' : `Copy ${title || 'code'}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors px-2 py-1 rounded-md hover:bg-white/70 dark:hover:bg-[#1B1F2B] whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto p-4 font-mono text-[13px] bg-[#FAFBFD] dark:bg-[#0B0D13]">
        <div className="flex min-w-0">
          {showLineNumbers && (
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
          )}
          <pre className="flex-1 min-w-0 m-0 bg-transparent p-0 pr-4 font-mono text-[13px]">
            <code>
              {language === 'python' ? (
                <HighlightedPython code={code} />
              ) : (
                lines.map((line, i) => (
                  <div key={i} className="leading-6 text-[#0B1120] dark:text-[#E5E7EB]">
                    {line || '\u00A0'}
                  </div>
                ))
              )}
            </code>
          </pre>
        </div>
      </div>

      {liveResult ? (
        <OutputPanel
          result={liveResult}
          title="Simulated Execution"
          statusLabel={liveResult.stderr ? 'Error' : 'Executed'}
          statusTone={liveResult.stderr ? 'error' : 'pass'}
        />
      ) : (
        output && (
          <OutputPanel
            stdout={output.split('\n')}
            title="Expected Output"
            runtimeLabel="Python 3.12"
            statusLabel="Sample stdout"
            statusTone="neutral"
          />
        )
      )}
    </div>
  );
}
