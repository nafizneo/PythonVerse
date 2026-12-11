import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Play, RotateCcw, Search, XCircle } from 'lucide-react';
import { ASSESSMENT_TRACKS, CODING_CHALLENGES, QUIZ_SETS } from '../data/practice';
import { useApp } from '../context/AppContext';
import { ChallengeEvaluationResult, evaluateChallengeTests } from '../utils/pythonEngine';
import { CodeEditor } from '../components/CodeEditor';
import { CodeBlock } from '../components/CodeBlock';

export function PracticePage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, markChallengeSolved } = useApp();

  const activeTab: 'challenges' | 'quizzes' | 'assessments' = location.pathname.includes('/quizzes')
    ? 'quizzes'
    : location.pathname.includes('/assessments')
    ? 'assessments'
    : 'challenges';

  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const topics = useMemo(
    () => ['All', ...Array.from(new Set(CODING_CHALLENGES.map((c) => c.topic)))],
    []
  );

  const filteredChallenges = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODING_CHALLENGES.filter((c) => {
      if (difficultyFilter !== 'All' && c.difficulty !== difficultyFilter) return false;
      if (topicFilter !== 'All' && c.topic !== topicFilter) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.topic.toLowerCase().includes(q);
    });
  }, [difficultyFilter, topicFilter, query]);

  const selectedSlug = searchParams.get('selected');
  const selectedChallenge =
    CODING_CHALLENGES.find((c) => c.slug === selectedSlug) ||
    filteredChallenges[0] ||
    CODING_CHALLENGES[0];

  const [code, setCode] = useState(selectedChallenge.starterCode);
  const [evalResult, setEvalResult] = useState<ChallengeEvaluationResult | null>(null);
  const [showHintIdx, setShowHintIdx] = useState<number>(0);
  const [showEditorial, setShowEditorial] = useState(false);

  // Quiz state
  const [activeQuizId, setActiveQuizId] = useState(QUIZ_SETS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  useEffect(() => {
    setCode(selectedChallenge.starterCode);
    setEvalResult(null);
    setShowHintIdx(0);
    setShowEditorial(false);
  }, [selectedChallenge.id]);

  const handleRunTests = () => {
    const res = evaluateChallengeTests(selectedChallenge, code);
    setEvalResult(res);
    if (res.allPassed) {
      markChallengeSolved(
        selectedChallenge.id,
        selectedChallenge.title,
        `/practice/challenges?selected=${selectedChallenge.slug}`
      );
    }
  };

  const activeQuiz = QUIZ_SETS.find((q) => q.id === activeQuizId) || QUIZ_SETS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header & Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            Practice & Mastery System
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7] mt-1">
            Python Practice Studio
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
            Algorithmic challenges, conceptual quizzes, and role-aligned technical assessments.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] self-start">
          {[
            { id: 'challenges', label: 'Challenges', to: '/practice/challenges' },
            { id: 'quizzes', label: 'Quizzes', to: '/practice/quizzes' },
            { id: 'assessments', label: 'Assessments', to: '/practice/assessments' },
          ].map((tab) => (
            <Link
              key={tab.id}
              to={tab.to}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                  : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {activeTab === 'challenges' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218]">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#0B0E14] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto">
              {['All', 'Beginner', 'Easy', 'Medium', 'Hard', 'Expert'].map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    difficultyFilter === diff
                      ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                      : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter challenges by topic"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7]"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    Topic: {t}
                  </option>
                ))}
              </select>

              <div className="relative flex-1 sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#64748B] dark:text-[#737B8C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search problems..."
                  aria-label="Search coding challenges"
                  className="w-full pl-8 pr-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-[#FAFBFD] dark:bg-[#0A0C12] text-xs text-[#0B1120] dark:text-[#F4F5F7] placeholder:text-[#64748B] dark:placeholder:text-[#737B8C] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#FACC15]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Problem List */}
            <div className="lg:col-span-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] divide-y divide-[#E3E7EE] dark:divide-[#1B202C] overflow-hidden">
              {filteredChallenges.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#64748B] dark:text-[#A1A8B8]">
                  No challenges match your filter.
                </div>
              ) : (
                filteredChallenges.map((ch) => {
                  const active = ch.id === selectedChallenge.id;
                  const solved = user.solvedChallengeIds.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSearchParams({ selected: ch.slug })}
                      className={`w-full text-left p-4 transition-colors ${
                        active
                          ? 'bg-[#EFF6FF] dark:bg-[#161E2E]'
                          : 'hover:bg-[#F3F5F8]/70 dark:hover:bg-[#151822]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] mb-1 tabular-nums">
                        <span className={active ? 'font-medium text-[#2563EB] dark:text-[#FACC15]' : ''}>
                          {ch.difficulty} · {ch.topic}
                        </span>
                        <span className={solved ? 'font-medium text-emerald-600 dark:text-emerald-400' : ''}>
                          {solved ? 'Solved' : `${ch.acceptanceRate}%`}
                        </span>
                      </div>
                      <div className="font-display text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                        {ch.title}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Active Challenge Workbench */}
            <div className="lg:col-span-8 space-y-5 min-w-0">
              <div className="p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                    {selectedChallenge.difficulty} · {selectedChallenge.topic} · Acceptance {selectedChallenge.acceptanceRate}%
                  </span>
                  {user.solvedChallengeIds.includes(selectedChallenge.id) && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Solved</span>
                    </span>
                  )}
                </div>

                <h2 className="font-display text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                  {selectedChallenge.title}
                </h2>
                <p className="text-sm text-[#334155] dark:text-[#D4D8E1] leading-relaxed">
                  {selectedChallenge.description}
                </p>

                <div className="space-y-2.5 pt-1">
                  {selectedChallenge.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#0A0C12] font-mono text-xs space-y-1"
                    >
                      <div><span className="text-[#64748B] dark:text-[#737B8C]">Input:</span> {ex.input}</div>
                      <div><span className="text-[#64748B] dark:text-[#737B8C]">Output:</span> {ex.output}</div>
                      {ex.explanation && (
                        <div className="text-[#475569] dark:text-[#A1A8B8] font-sans">{ex.explanation}</div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-1.5">
                    Constraints
                  </h3>
                  <ul className="list-disc list-inside text-xs text-[#475569] dark:text-[#A1A8B8] space-y-1">
                    {selectedChallenge.constraints.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShowHintIdx((prev) =>
                        prev < selectedChallenge.hints.length ? prev + 1 : 0
                      )
                    }
                    className="px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
                  >
                    {showHintIdx === 0
                      ? 'Reveal hint'
                      : showHintIdx < selectedChallenge.hints.length
                      ? 'Next hint'
                      : 'Hide hints'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEditorial((s) => !s)}
                    className="px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
                  >
                    {showEditorial ? 'Hide editorial' : 'View editorial & solution'}
                  </button>
                </div>

                {showHintIdx > 0 && (
                  <div className="p-3.5 rounded-lg bg-[#FAFBFD] dark:bg-[#12151E] border border-[#E3E7EE] dark:border-[#1F2430] text-xs text-[#334155] dark:text-[#D4D8E1] space-y-1">
                    {selectedChallenge.hints.slice(0, showHintIdx).map((h, i) => (
                      <p key={i}>Hint {i + 1}: {h}</p>
                    ))}
                  </div>
                )}

                {showEditorial && (
                  <div className="space-y-3 pt-3 border-t border-[#E3E7EE] dark:border-[#1F2430]">
                    <p className="text-xs text-[#334155] dark:text-[#D4D8E1] leading-relaxed">
                      <span className="font-semibold text-[#0B1120] dark:text-white">Editorial: </span>
                      {selectedChallenge.editorial}
                    </p>
                    <CodeBlock
                      title="reference_solution.py"
                      code={selectedChallenge.referenceSolution}
                    />
                  </div>
                )}
              </div>

              {/* Editor & Test Runner */}
              <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8] dark:bg-[#12151E]">
                  <span className="font-mono text-xs text-[#475569] dark:text-[#A1A8B8]">
                    solution.py · Simulated Test Runner
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCode(selectedChallenge.starterCode);
                        setEvalResult(null);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRunTests}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Run & Submit</span>
                    </button>
                  </div>
                </div>

                <CodeEditor
                  value={code}
                  onChange={setCode}
                  onRun={handleRunTests}
                  ariaLabel={`Code editor for ${selectedChallenge.title}`}
                  minHeightClass="min-h-[220px]"
                />

                {evalResult && (
                  <div className="p-4 border-t border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#080A0F] space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={`font-semibold ${
                          evalResult.allPassed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-[#B45309] dark:text-[#FACC15]'
                        }`}
                      >
                        {evalResult.allPassed
                          ? `Accepted — ${evalResult.passedCount}/${evalResult.totalCount} test cases passed (Simulated)`
                          : `${evalResult.passedCount}/${evalResult.totalCount} test cases passed (Simulated)`}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {evalResult.caseResults.map((tc, i) => (
                        <div
                          key={tc.id}
                          className="p-3 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] font-mono text-[11px] space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[#64748B] dark:text-[#737B8C]">Case {i + 1}</span>
                            {tc.passed ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="w-3 h-3" /> Passed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                                <XCircle className="w-3 h-3" /> Failed
                              </span>
                            )}
                          </div>
                          <div className="text-[#334155] dark:text-[#D4D8E1] truncate">In: {tc.input}</div>
                          <div className="text-[#475569] dark:text-[#A1A8B8] truncate">Expected: {tc.expectedOutput}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'quizzes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-3">
            {QUIZ_SETS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setActiveQuizId(q.id);
                  setQuizAnswers({});
                  setQuizChecked(false);
                }}
                className={`w-full text-left p-5 rounded-xl border transition-colors ${
                  activeQuiz.id === q.id
                    ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E]'
                    : 'border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#CBD3DF] dark:hover:border-[#2E3648]'
                }`}
              >
                <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mb-1 tabular-nums">
                  {q.difficulty} · {q.durationMinutes} min · {q.questions.length} questions
                </div>
                <div className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                  {q.title}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                {activeQuiz.title}
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-1">
                Topic: {activeQuiz.topic}
              </p>
            </div>

            {activeQuiz.questions.map((question, qIdx) => (
              <div key={question.id} className="space-y-2.5 pt-4 border-t border-[#E3E7EE] dark:border-[#1F2430]">
                <p className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                  {qIdx + 1}. {question.prompt}
                </p>
                <div className="space-y-1.5">
                  {question.options.map((opt, optIdx) => {
                    const selected = quizAnswers[question.id] === optIdx;
                    const correct = optIdx === question.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [question.id]: optIdx }))
                        }
                        className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors ${
                          quizChecked && correct
                            ? 'border-emerald-500 bg-emerald-500/10'
                            : quizChecked && selected && !correct
                            ? 'border-rose-500 bg-rose-500/10'
                            : selected
                            ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E]'
                            : 'border-[#E3E7EE] dark:border-[#1F2430] hover:bg-[#F3F5F8] dark:hover:bg-[#161922]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizChecked && (
                  <p className="text-xs text-[#475569] dark:text-[#A1A8B8]">{question.explanation}</p>
                )}
              </div>
            ))}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setQuizChecked(true)}
                className="px-5 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
              >
                Grade quiz
              </button>
              {quizChecked && (
                <span className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7] tabular-nums">
                  Score:{' '}
                  {
                    activeQuiz.questions.filter(
                      (q) => quizAnswers[q.id] === q.correctIndex
                    ).length
                  }{' '}
                  / {activeQuiz.questions.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'assessments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ASSESSMENT_TRACKS.map((track) => (
            <div
              key={track.id}
              className="pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 space-y-4"
            >
              <div className="text-xs text-[#B45309] dark:text-[#FACC15] font-mono tabular-nums">
                {track.questionCount} Questions · {track.durationMinutes} min · Pass {track.passingScore}%
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                {track.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#A1A8B8]">{track.roleAlignment}</p>
              <div className="text-xs text-[#334155] dark:text-[#D4D8E1]">
                <span className="font-semibold">Topics covered:</span> {track.topics.join(' · ')}
              </div>
              <div className="pt-3 border-t border-[#E3E7EE] dark:border-[#1F2430] space-y-2">
                <div className="text-xs font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                  Sample Calibration Item
                </div>
                <p className="text-xs text-[#475569] dark:text-[#A1A8B8]">
                  {track.sampleQuestions[0].prompt}
                </p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Key takeaway: {track.sampleQuestions[0].explanation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
