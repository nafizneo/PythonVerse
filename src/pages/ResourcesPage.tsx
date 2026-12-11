import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  CAREER_PATHS,
  COMMUNITY_POSTS,
  GLOSSARY_TERMS,
  PYTHON_PEOPLE,
  ROADMAPS,
} from '../data/ecosystem';
import { CodeBlock } from '../components/CodeBlock';
import { CommunityPost } from '../types/pythonverse';

function ResourceSubNav({ active }: { active: 'roadmaps' | 'glossary' | 'people' | 'career' | 'community' }) {
  const links = [
    { id: 'roadmaps', label: 'Roadmaps', to: '/roadmaps' },
    { id: 'glossary', label: 'Glossary', to: '/glossary' },
    { id: 'people', label: 'People & History', to: '/people' },
    { id: 'career', label: 'Career & Interviews', to: '/career' },
    { id: 'community', label: 'Community', to: '/community' },
  ];
  return (
    <nav
      aria-label="Resources navigation"
      className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto w-fit"
    >
      {links.map((item) => (
        <Link
          key={item.id}
          to={item.to}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            active === item.id
              ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
              : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <ResourceSubNav active="glossary" />
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Python Glossary
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
            Precise definitions of language constructs, CPython internals, and scientific Python terminology.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#64748B] dark:text-[#737B8C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter terms..."
            aria-label="Filter glossary terms"
            className="w-full pl-8 pr-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C]"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            id={item.id}
            className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#A1A8B8]">
              <span className="font-mono text-[#2563EB] dark:text-[#FACC15]">{item.category}</span>
              <span>Related: {item.relatedTerms.join(', ')}</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {item.term}
            </h2>
            <p className="text-sm text-[#334155] dark:text-[#D4D8E1] leading-relaxed">
              {item.definition}
            </p>
            {item.exampleCode && (
              <CodeBlock code={item.exampleCode} showLineNumbers={false} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PeoplePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <ResourceSubNav active="people" />
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
          Python Creator & Core Contributors
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
          The language designers, compiler engineers, scientific library founders, and community stewards behind Python’s evolution since 1989.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PYTHON_PEOPLE.map((person) => (
          <div
            key={person.id}
            className="pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/50 space-y-3"
          >
            <div className="text-xs text-[#2563EB] dark:text-[#FACC15] font-medium">
              {person.era} · {person.role}
            </div>
            <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              {person.name}
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">{person.bio}</p>
            <ul className="pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C] space-y-1 text-xs text-[#334155] dark:text-[#D4D8E1]">
              {person.contributions.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RoadmapsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <ResourceSubNav active="roadmaps" />
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
          Structured Learning Roadmaps
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
          Step-by-step multi-week sequences connecting foundational courses, coding challenges, and domain specialization.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ROADMAPS.map((rm) => (
          <div
            key={rm.id}
            className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5"
          >
            <div>
              <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                {rm.totalWeeks} Weeks · {rm.audience}
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7] mt-1">
                {rm.title}
              </h2>
            </div>

            <div className="space-y-3">
              {rm.stages.map((st) => (
                <Link
                  key={st.stage}
                  to={st.route}
                  className="group block p-4 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs text-[#2563EB] dark:text-[#FACC15] font-mono">
                    <span>{st.stage}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </div>
                  <div className="font-display text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7] mt-1">
                    {st.focus}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-1">
                    {st.skills.join(' · ')}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CareerPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <ResourceSubNav active="career" />
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
          Python Career Pathways & Interview Prep
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
          Core technical stacks, real interview evaluation criteria, and recommended PythonVerse tracks for each engineering role.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CAREER_PATHS.map((car) => (
          <div
            key={car.id}
            className="pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/45 dark:hover:border-[#3B82F6]/50 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                {car.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">{car.demandSummary}</p>
              <div>
                <div className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-1">
                  Core Stack
                </div>
                <div className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15]">
                  {car.coreStack.join(' · ')}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-1">
                  Technical Interview Focus
                </div>
                <ul className="text-xs text-[#334155] dark:text-[#D4D8E1] space-y-1">
                  {car.interviewFocus.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C] flex items-center justify-between text-xs">
              <Link to={car.recommendedTrackRoute} className="font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline">
                Recommended track →
              </Link>
              <Link to="/practice/assessments" className="text-[#475569] dark:text-[#A1A8B8] hover:underline">
                Role assessment →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(COMMUNITY_POSTS);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState<CommunityPost['category']>('Discussion');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5 || excerpt.trim().length < 10) {
      setFormError('Please enter a descriptive title (5+ chars) and summary (10+ chars).');
      return;
    }
    setFormError('');
    const next: CommunityPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      author: 'Alex Rivera',
      authorRole: 'Member',
      category,
      repliesCount: 0,
      likesCount: 1,
      timestamp: 'Just now',
      excerpt: excerpt.trim(),
    };
    setPosts((prev) => [next, ...prev]);
    setTitle('');
    setExcerpt('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <ResourceSubNav active="community" />
      <div className="space-y-2 max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
          Community, Shared Projects & Open Source
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">
          Discuss Python internals, share project benchmarks, join study groups, and learn how to contribute to CPython and PyPI packages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-3"
            >
              <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                <span className="font-medium text-[#2563EB] dark:text-[#FACC15]">{post.category}</span>
                {' · '}
                {post.author} ({post.authorRole}) · {post.timestamp} · {post.repliesCount} replies
              </div>
              <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                {post.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                {post.excerpt}
              </p>
              {post.codeSnippet && (
                <CodeBlock code={post.codeSnippet} showLineNumbers={false} />
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              Start a Discussion or Share a Project
            </h2>
            <div>
              <label htmlFor="post-cat" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
                Category
              </label>
              <select
                id="post-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as CommunityPost['category'])}
                className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7]"
              >
                <option value="Discussion">Discussion</option>
                <option value="Project Showcase">Project Showcase</option>
                <option value="Open Source">Open Source</option>
                <option value="Study Group">Study Group</option>
              </select>
            </div>
            <div>
              <label htmlFor="post-title" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
                Title
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Profiling asyncio tasks with py-spy"
                className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C]"
              />
            </div>
            <div>
              <label htmlFor="post-excerpt" className="block text-xs font-medium text-[#475569] dark:text-[#A1A8B8] mb-1">
                Summary
              </label>
              <textarea
                id="post-excerpt"
                rows={3}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Share your code findings, benchmarks, or question..."
                className="w-full px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C]"
              />
            </div>
            {formError && <p className="text-xs text-rose-500">{formError}</p>}
            <button
              type="submit"
              className="w-full py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              Publish post
            </button>
          </form>

          <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-2">
            <h3 className="font-display text-base font-bold text-[#0B1120] dark:text-[#F4F5F7]">
              Open-Source Contribution Checklist
            </h3>
            <ul className="text-xs text-[#475569] dark:text-[#A1A8B8] space-y-1.5 leading-relaxed">
              <li>1. Reproduce the issue with a minimal standalone pytest test case.</li>
              <li>2. Check existing PRs and the project’s CONTRIBUTING.md style rules.</li>
              <li>3. Run ruff and mypy locally before opening a pull request.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
