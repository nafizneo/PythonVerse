import { AlertTriangle, CheckCircle2, Info, Lightbulb } from 'lucide-react';
import { LessonCallout } from '../../../types/pythonverse';

export function InlineFormattedText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#171B26] text-[#1D4ED8] dark:text-[#FACC15] border border-[#E3E7EE] dark:border-[#242A38]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

interface RichProseProps {
  paragraphs: string[];
  callout?: LessonCallout;
  keyPoints?: string[];
}

export function RichProse({ paragraphs, callout, keyPoints }: RichProseProps) {
  const calloutStyle =
    callout?.tone === 'warning'
      ? {
          wrap: 'border-[#F59E0B]/40 bg-[#FFFBEB] dark:bg-[#1D180C] dark:border-[#FACC15]/30',
          icon: AlertTriangle,
          iconClass: 'text-[#B45309] dark:text-[#FACC15]',
        }
      : callout?.tone === 'tip'
      ? {
          wrap: 'border-[#2563EB]/30 bg-[#EFF6FF]/70 dark:bg-[#121A2B] dark:border-[#3B82F6]/35',
          icon: Lightbulb,
          iconClass: 'text-[#2563EB] dark:text-[#60A5FA]',
        }
      : {
          wrap: 'border-[#E3E7EE] dark:border-[#232938] bg-[#FAFBFD] dark:bg-[#12151E]',
          icon: Info,
          iconClass: 'text-[#475569] dark:text-[#A1A8B8]',
        };

  const CalloutIcon = calloutStyle.icon;

  return (
    <div className="space-y-4">
      <div className="space-y-3 text-[15px] leading-7 text-[#334155] dark:text-[#D4D8E1] max-w-[70ch]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>
            <InlineFormattedText text={paragraph} />
          </p>
        ))}
      </div>

      {keyPoints && keyPoints.length > 0 && (
        <ul className="space-y-2 pt-1 max-w-[70ch]">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-[#1E293B] dark:text-[#E5E7EB]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
              <span>
                <InlineFormattedText text={point} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {callout && (
        <aside
          className={`rounded-lg border p-4 max-w-[70ch] ${calloutStyle.wrap}`}
        >
          <div className="flex items-start gap-3">
            <CalloutIcon className={`w-4 h-4 shrink-0 mt-0.5 ${calloutStyle.iconClass}`} />
            <div className="space-y-1 min-w-0">
              <h3 className="text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                {callout.title}
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                <InlineFormattedText text={callout.body} />
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
