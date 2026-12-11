import React, { useRef } from 'react';
import { HighlightedPython } from './CodeBlock';

interface CodeEditorProps {
  value: string;
  onChange: (next: string) => void;
  onRun?: () => void;
  ariaLabel?: string;
  minHeightClass?: string;
}

export function CodeEditor({
  value,
  onChange,
  onRun,
  ariaLabel = 'Python code editor',
  minHeightClass = 'min-h-[280px]',
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lines = value.split('\n');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && onRun) {
      e.preventDefault();
      onRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = value.slice(0, start) + '    ' + value.slice(end);
      onChange(updated);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 4;
          textareaRef.current.selectionEnd = start + 4;
        }
      });
    }
  };

  return (
    <div
      className={`relative flex items-stretch font-mono text-[13px] leading-6 bg-[#FAFBFD] dark:bg-[#0B0D13] overflow-y-auto ${minHeightClass}`}
    >
      <div
        aria-hidden="true"
        className="select-none py-3.5 px-3 text-right text-[#94A3B8] dark:text-[#525A6C] bg-[#F3F5F8]/80 dark:bg-[#10131C] border-r border-[#E3E7EE] dark:border-[#1F2430] tabular-nums shrink-0"
      >
        {lines.map((_, i) => (
          <div key={i} className="leading-6">
            {i + 1}
          </div>
        ))}
      </div>

      <div className="relative flex-1 min-w-0 overflow-x-auto">
        <div className="relative min-w-full w-max min-h-full">
          <pre
            aria-hidden="true"
            className="pointer-events-none p-3.5 m-0 font-mono text-[13px] leading-6 whitespace-pre"
          >
            <HighlightedPython code={value} />
          </pre>

          <textarea
            ref={textareaRef}
            aria-label={ariaLabel}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="absolute inset-0 w-full h-full resize-none bg-transparent p-3.5 font-mono text-[13px] leading-6 text-transparent caret-[#2563EB] dark:caret-[#FACC15] focus:outline-none whitespace-pre overflow-hidden selection:bg-[#3B82F6]/25"
          />
        </div>
      </div>
    </div>
  );
}
