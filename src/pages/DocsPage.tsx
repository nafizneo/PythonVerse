import { Link, useParams } from 'react-router-dom';
import { Bookmark, ExternalLink } from 'lucide-react';
import { DOC_SECTIONS, getDocBySlug } from '../data/encyclopedia';
import { useApp } from '../context/AppContext';
import { CodeBlock } from '../components/CodeBlock';

export function DocsPage() {
  const { docSlug } = useParams();
  const { toggleBookmark, isBookmarked } = useApp();
  const currentDoc = (docSlug ? getDocBySlug(docSlug) : DOC_SECTIONS[0]) || DOC_SECTIONS[0];
  const bookmarked = isBookmarked(currentDoc.route);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] p-5 space-y-4 lg:sticky lg:top-20">
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Python Encyclopedia
            </p>
            <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-1">
              Documentation
            </h2>
          </div>

          <nav aria-label="Documentation sections" className="space-y-1">
            {DOC_SECTIONS.map((doc) => {
              const active = doc.id === currentDoc.id;
              return (
                <Link
                  key={doc.id}
                  to={doc.route}
                  className={`block px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#EFF6FF] dark:bg-[#161E2E] text-[#2563EB] dark:text-[#FACC15]'
                      : 'text-[#475569] dark:text-[#A1A8B8] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                  }`}
                >
                  {doc.title}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E3E7EE] dark:border-[#1F2430] space-y-1.5 text-xs">
            <Link to="/people" className="block text-[#475569] dark:text-[#A1A8B8] hover:text-[#2563EB] dark:hover:text-[#FACC15]">
              Creator & Contributors →
            </Link>
            <Link to="/glossary" className="block text-[#475569] dark:text-[#A1A8B8] hover:text-[#2563EB] dark:hover:text-[#FACC15]">
              Python Glossary →
            </Link>
          </div>
        </aside>

        <main className="lg:col-span-9 space-y-6 min-w-0">
          <div className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
                Authoritative Reference · Python 3.12+
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentDoc.route, currentDoc.title, 'Documentation')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                    bookmarked
                      ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15]'
                      : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
                </button>
                <a
                  href={currentDoc.officialRefUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] transition-colors"
                >
                  <span>Official PSF Docs</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              {currentDoc.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
              {currentDoc.summary}
            </p>
          </div>

          <div className="space-y-5">
            {currentDoc.entries.map((entry) => (
              <section
                key={entry.id}
                className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                      {entry.title}
                    </h2>
                    {entry.signature && (
                      <p className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15] mt-1">
                        {entry.signature}
                      </p>
                    )}
                  </div>
                  {entry.officialUrl && (
                    <a
                      href={entry.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                    >
                      <span>Python.org reference</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="text-sm font-medium text-[#1E293B] dark:text-[#E5E7EB]">
                  {entry.summary}
                </p>

                <ul className="space-y-2 text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                  {entry.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>

                {entry.codeExample && (
                  <div className="pt-2">
                    <CodeBlock
                      title={entry.codeExample.title}
                      language={entry.codeExample.language}
                      code={entry.codeExample.code}
                      output={entry.codeExample.output}
                    />
                  </div>
                )}
              </section>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
