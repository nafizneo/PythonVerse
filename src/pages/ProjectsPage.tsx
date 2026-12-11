import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/ecosystem';
import { useApp } from '../context/AppContext';
import { CodeBlock } from '../components/CodeBlock';

const TIERS: { id: 'all' | 'beginner' | 'intermediate' | 'advanced' | 'research'; label: string; to: string }[] = [
  { id: 'all', label: 'All Projects', to: '/projects' },
  { id: 'beginner', label: 'Beginner', to: '/projects/beginner' },
  { id: 'intermediate', label: 'Intermediate', to: '/projects/intermediate' },
  { id: 'advanced', label: 'Advanced', to: '/projects/advanced' },
  { id: 'research', label: 'Research', to: '/projects/research' },
];

export function ProjectsPage() {
  const { tier } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleBookmark, isBookmarked } = useApp();

  const activeTier =
    tier === 'beginner' || tier === 'intermediate' || tier === 'advanced' || tier === 'research'
      ? tier
      : 'all';

  const visibleProjects = useMemo(
    () => (activeTier === 'all' ? PROJECTS : PROJECTS.filter((p) => p.tier === activeTier)),
    [activeTier]
  );

  const selectedSlug = searchParams.get('project');
  const selectedProject =
    PROJECTS.find((p) => p.slug === selectedSlug) || visibleProjects[0] || PROJECTS[0];

  const projectRoute = `/projects/${selectedProject.tier}?project=${selectedProject.slug}`;
  const bookmarked = isBookmarked(projectRoute);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            Project Laboratory · 16 Guided Builds
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7] mt-1">
            Learn Python by Building
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
            Step-by-step engineering blueprints with required skills, code patterns, expected outputs, and extension challenges.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto self-start md:self-auto">
          {TIERS.map((t) => (
            <Link
              key={t.id}
              to={t.to}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTier === t.id
                  ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                  : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] divide-y divide-[#E3E7EE] dark:divide-[#1B202C] overflow-hidden">
          {visibleProjects.map((proj) => {
            const active = proj.id === selectedProject.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSearchParams({ project: proj.slug })}
                className={`w-full text-left p-4 transition-colors ${
                  active
                    ? 'bg-[#EFF6FF] dark:bg-[#161E2E]'
                    : 'hover:bg-[#F3F5F8]/70 dark:hover:bg-[#151822]'
                }`}
              >
                <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums mb-1">
                  <span className={active ? 'font-medium text-[#2563EB] dark:text-[#FACC15]' : ''}>
                    {proj.difficulty}
                  </span>
                  {' · '}
                  {proj.estimatedHours}h
                </div>
                <div className="font-display text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                  {proj.title}
                </div>
                <div className="font-mono text-[11px] text-[#64748B] dark:text-[#A1A8B8] mt-1 truncate">
                  {proj.technologies.join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-8 p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-6 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
              {selectedProject.difficulty} Tier · Est. {selectedProject.estimatedHours} hours
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(projectRoute, selectedProject.title, 'Project')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                bookmarked
                  ? 'border-[#2563EB] text-[#2563EB] dark:border-[#FACC15] dark:text-[#FACC15]'
                  : 'border-[#E3E7EE] dark:border-[#2E3648] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{bookmarked ? 'Saved' : 'Save project'}</span>
            </button>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {selectedProject.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
              {selectedProject.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
            <div>
              <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-2">
                Required Skills
              </h3>
              <p className="text-sm text-[#0B1120] dark:text-[#F4F5F7]">
                {selectedProject.requiredSkills.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-2">
                Technologies
              </h3>
              <p className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15]">
                {selectedProject.technologies.join(' · ')}
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
            <h3 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              Step-by-step Implementation
            </h3>
            <div className="space-y-4">
              {selectedProject.steps.map((step) => (
                <div key={step.title} className="space-y-2">
                  <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                    {step.title}
                  </div>
                  <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">{step.detail}</p>
                  {step.code && <CodeBlock code={step.code} showLineNumbers={false} />}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#FAFBFD] dark:bg-[#0A0C12] border border-[#E3E7EE] dark:border-[#1F2430] space-y-1">
            <div className="text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
              Expected Result
            </div>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">{selectedProject.expectedResult}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8]">
              Extension Challenges
            </h3>
            <ul className="space-y-1.5">
              {selectedProject.extensionChallenges.map((ext) => (
                <li key={ext} className="flex items-start gap-2 text-sm text-[#334155] dark:text-[#D4D8E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                  <span>{ext}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
