import { AlertCircle, CheckCircle2, Terminal } from 'lucide-react';
import { SimulatedExecutionResult } from '../../../utils/pythonEngine';

interface OutputPanelProps {
  result?: SimulatedExecutionResult | null;
  stdout?: string[];
  stderr?: string | null;
  title?: string;
  statusLabel?: string;
  statusTone?: 'pass' | 'warn' | 'error' | 'neutral';
  runtimeLabel?: string;
  durationMs?: number;
}

export function OutputPanel({
  result,
  stdout,
  stderr,
  title = 'Output',
  statusLabel,
  statusTone = 'neutral',
  runtimeLabel,
  durationMs,
}: OutputPanelProps) {
  const lines = result ? result.stdout : stdout || [];
  const err = result ? result.stderr : stderr || null;
  const resolvedRuntime = result?.runtimeLabel || runtimeLabel || 'Simulated Python 3.12 Preview';
  const resolvedDuration = result?.durationMs ?? durationMs;

  if (!result && lines.length === 0 && !err) {
    return null;
  }

  const toneClass =
    statusTone === 'pass'
      ? 'text-emerald-700 dark:text-emerald-400'
      : statusTone === 'error'
      ? 'text-rose-700 dark:text-rose-400'
      : statusTone === 'warn'
      ? 'text-[#B45309] dark:text-[#FACC15]'
      : 'text-[#475569] dark:text-[#A1A8B8]';

  return (
    <div className="border-t border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#080A0F] px-4 sm:px-5 py-3.5 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#475569] dark:text-[#A1A8B8]">
          <Terminal className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
          <span className="font-medium text-[#0B1120] dark:text-[#E5E7EB]">{title}</span>
          <span aria-hidden="true" className="text-[#94A3B8]">·</span>
          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#737B8C]">
            {resolvedRuntime}
          </span>
          {typeof resolvedDuration === 'number' && (
            <>
              <span aria-hidden="true" className="text-[#94A3B8]">·</span>
              <span className="font-mono text-[11px] text-[#64748B] dark:text-[#737B8C] tabular-nums">
                {resolvedDuration} ms
              </span>
            </>
          )}
        </div>

        {statusLabel && (
          <div className={`inline-flex items-center gap-1.5 font-semibold ${toneClass}`}>
            {statusTone === 'pass' ? (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            ) : statusTone === 'error' || statusTone === 'warn' ? (
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            ) : null}
            <span>{statusLabel}</span>
          </div>
        )}
      </div>

      {err ? (
        <pre
          role="alert"
          className="font-mono text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-md px-3 py-2.5 whitespace-pre-wrap leading-5 overflow-x-auto"
        >
          {err}
        </pre>
      ) : (
        <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap leading-5 overflow-x-auto">
          {lines.length > 0 ? lines.join('\n') : '(no stdout produced)'}
        </pre>
      )}
    </div>
  );
}
