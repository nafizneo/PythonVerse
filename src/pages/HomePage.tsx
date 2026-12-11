import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Play, RotateCcw, Terminal } from 'lucide-react';
import { LEARNING_TRACKS } from '../data/curriculum';
import { DOC_SECTIONS } from '../data/encyclopedia';
import { ASSET_IMAGES, COMMUNITY_POSTS, PROJECTS, SCIENTIFIC_TOPICS } from '../data/ecosystem';
import { useApp } from '../context/AppContext';
import { calculateCourseProgress, simulatePythonExecution } from '../utils/pythonEngine';
import { CodeBlock } from '../components/CodeBlock';
import { CodeEditor } from '../components/CodeEditor';
import { MediaImage } from '../components/MediaImage';

interface HeroExample {
  id: string;
  label: string;
  filename: string;
  code: string;
  output: string;
}

const HERO_EXAMPLES: HeroExample[] = [
  {
    id: 'physics',
    label: 'Physics',
    filename: 'orbital_escape.py — Python 3.12',
    code: `from dataclasses import dataclass
import math

@dataclass(frozen=True, slots=True)
class OrbitalBody:
    name: str
    radius_m: float

    def escape_vel(self, mass_kg: float) -> float:
        g = 6.67430e-11
        return math.sqrt(2 * g * mass_kg / self.radius_m)

earth = OrbitalBody("Earth", 6_371_000)
v = earth.escape_vel(5.972e24)
print(f"Escape velocity: {v:,.0f} m/s")`,
    output: 'Escape velocity: 11,186 m/s',
  },
  {
    id: 'ai',
    label: 'AI & Math',
    filename: 'cosine_similarity.py — Python 3.12',
    code: `import math

def cosine_sim(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b, strict=True))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return round(dot / (norm_a * norm_b), 4)

q = [0.82, 0.41, 0.19]
doc = [0.79, 0.44, 0.21]
print(f"Vector similarity: {cosine_sim(q, doc)}")`,
    output: 'Vector similarity: 0.9989',
  },
  {
    id: 'systems',
    label: 'Systems',
    filename: 'lru_pipeline.py — Python 3.12',
    code: `from functools import lru_cache

@lru_cache(maxsize=256)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

terms = [fib(i) for i in range(8)]
print("Sequence:", terms)
print("Cache:", fib.cache_info().hits, "hits")`,
    output: `Sequence: [0, 1, 1, 2, 3, 5, 8, 13]
Cache: 11 hits`,
  },
];

interface PlaygroundPreset {
  id: string;
  label: string;
  code: string;
}

const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    id: 'squares',
    label: 'Squares & Loop',
    code: `def square_table(limit: int) -> list[int]:
    return [n * n for n in range(1, limit + 1)]

print("Python 3.12 Playground Preview")
for n in range(1, 6):
    print("Square of", n, "is", n * n)`,
  },
  {
    id: 'kinetic',
    label: 'Kinetic Energy',
    code: `mass_kg = 12.5
velocity = 8

energy = 0.5 * mass_kg * (velocity ** 2)
print("Mass (kg):", mass_kg)
print("Velocity (m/s):", velocity)
print("Kinetic Energy (J):", energy)`,
  },
  {
    id: 'primes',
    label: 'Filter Values',
    code: `readings = [14, 22, 9, 31, 27, 18]
high = [r for r in readings if r >= 20]

print("Total samples:", len(readings))
print("Elevated readings:", high)
print("Peak value:", max(readings))`,
  },
];

export function HomePage() {
  const { user } = useApp();
  const [heroTab, setHeroTab] = useState<string>('physics');
  const [universeFilter, setUniverseFilter] = useState<string>('All');
  const [activePresetId, setActivePresetId] = useState<string>(PLAYGROUND_PRESETS[0].id);
  const [previewCode, setPreviewCode] = useState<string>(PLAYGROUND_PRESETS[0].code);
  const [previewOutput, setPreviewOutput] = useState<string[]>(() =>
    simulatePythonExecution(PLAYGROUND_PRESETS[0].code).stdout
  );
  const [previewError, setPreviewError] = useState<string | null>(null);

  const activeHero = HERO_EXAMPLES.find((ex) => ex.id === heroTab) || HERO_EXAMPLES[0];

  const runPreview = (source = previewCode) => {
    const res = simulatePythonExecution(source);
    setPreviewOutput(res.stdout);
    setPreviewError(res.stderr);
  };

  const selectPreset = (preset: PlaygroundPreset) => {
    setActivePresetId(preset.id);
    setPreviewCode(preset.code);
    runPreview(preset.code);
  };

  const resetPreview = () => {
    const current = PLAYGROUND_PRESETS.find((p) => p.id === activePresetId) || PLAYGROUND_PRESETS[0];
    setPreviewCode(current.code);
    const res = simulatePythonExecution(current.code);
    setPreviewOutput(res.stdout);
    setPreviewError(null);
  };

  const universeCategories = ['All', 'Core Language', 'Computer Science', 'Data & AI', 'Scientific', 'Engineering'];
  const filteredTracks =
    universeFilter === 'All'
      ? LEARNING_TRACKS
      : LEARNING_TRACKS.filter((t) => t.category === universeFilter);

  const featuredSlugs = ['python-fundamentals', 'scientific-python', 'artificial-intelligence', 'web-development'];
  const featuredTracks = LEARNING_TRACKS.filter((t) => featuredSlugs.includes(t.slug));
  const featuredProjects = PROJECTS.filter((p) =>
    ['proj-calculator', 'proj-weather-app', 'proj-ml-classifier', 'proj-physics-sim'].includes(p.id)
  );

  return (
    <div className="divide-y divide-[#E3E7EE] dark:divide-[#1F2430]">
      {/* 2. Hero Section */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 pv-hero-grid" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                <span className="inline-block w-4 h-0.5 rounded-full bg-[#2563EB] dark:bg-[#FACC15]" aria-hidden="true" />
                <span>Python 3.12+ Curriculum & Reference Platform</span>
              </div>

              <h1 className="font-display text-[2.35rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.025em] text-[#0B1120] dark:text-[#F4F5F7] leading-[1.06]">
                Everything Python. All in one place.
              </h1>

              <p className="text-base sm:text-[17px] text-[#475569] dark:text-[#A1A8B8] max-w-xl leading-relaxed">
                From your first line of code to advanced scientific computing and artificial intelligence.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/learn/python-fundamentals"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start learning</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] text-sm font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Python</span>
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums">
                <span className="font-medium text-[#0B1120] dark:text-[#E5E7EB]">16 Learning Tracks</span>
                <span aria-hidden="true">·</span>
                <span>Scientific Python Center</span>
                <span aria-hidden="true">·</span>
                <span>CPython Internals & Reference</span>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#64748B] dark:text-[#A1A8B8]">
                  Example modules
                </span>
                <div
                  role="tablist"
                  aria-label="Hero Python code examples"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430]"
                >
                  {HERO_EXAMPLES.map((ex) => {
                    const active = ex.id === activeHero.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHeroTab(ex.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                            : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                        }`}
                      >
                        {ex.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <CodeBlock
                title={activeHero.filename}
                language="python"
                code={activeHero.code}
                output={activeHero.output}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Choose Your Learning Journey */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Learning Pathways
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Choose your learning journey
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Enter at your exact experience level without skipping foundational models or repeating syntax you already know.
            </p>
          </div>
          <Link
            to="/roadmaps"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View full roadmaps</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              index: '01',
              subtitle: 'Zero Experience',
              title: 'New to Python',
              desc: 'Start with variables, object references, control flow, functions, and clean debugging habits.',
              to: '/learn/python-fundamentals',
            },
            {
              index: '02',
              subtitle: 'Level Up',
              title: 'Already know Python',
              desc: 'Master dataclasses, decorators, generators, pytest suites, asyncio concurrency, and typing.',
              to: '/learn/python-intermediate',
            },
            {
              index: '03',
              subtitle: 'Applied Domains',
              title: 'Explore Python applications',
              desc: 'Jump into Scientific Python, AI/ML pipelines, FastAPI web services, or workflow automation.',
              to: '/explore',
            },
            {
              index: '04',
              subtitle: 'Foundations',
              title: 'Learn computer science',
              desc: 'Study asymptotic complexity, hash maps, graphs, heaps, and dynamic programming in Python.',
              to: '/learn/computer-science',
            },
          ].map((card, idx) => (
            <Link
              key={card.title}
              to={card.to}
              className="group pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/55 dark:hover:border-[#3B82F6]/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono tabular-nums mb-3">
                  <span
                    className={
                      idx % 2 === 0
                        ? 'font-semibold text-[#2563EB] dark:text-[#60A5FA]'
                        : 'font-semibold text-[#B45309] dark:text-[#FACC15]'
                    }
                  >
                    {card.index}
                  </span>
                  <span className="text-[#94A3B8] dark:text-[#525A6C]" aria-hidden="true">·</span>
                  <span className="text-[#64748B] dark:text-[#A1A8B8]">{card.subtitle}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                <span>Open track</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Explore the Python Universe */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Complete Curriculum Directory · 16 Disciplines
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Explore the Python universe
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Structured learning tracks spanning core syntax, systems engineering, data pipelines, and computational research.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto">
            {universeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setUniverseFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  universeFilter === cat
                    ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                    : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredTracks.map((track) => (
            <Link
              key={track.id}
              to={track.route}
              className="group pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] mb-2.5 tabular-nums">
                  <span className="font-mono font-semibold text-[#2563EB] dark:text-[#FACC15]">
                    Track {track.code}
                  </span>
                  <span>
                    {track.difficulty} · {track.durationHours}h
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                  {track.title}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-2 line-clamp-2 leading-relaxed">
                  {track.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C] flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8]">
                <span>{track.category}</span>
                <span className="font-medium text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15] transition-colors">
                  Study →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Interactive Python Playground Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Browser Sandbox Preview
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Interactive Python playground preview
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Edit and run Python directly in your browser. Clearly labeled simulated runtime preview—no unsafe server execution.
            </p>
          </div>
          <Link
            to="/playground"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open full multi-file playground</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border-b border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8] dark:bg-[#12151E]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#475569] dark:text-[#A1A8B8] min-w-0">
              <span className="font-mono font-semibold text-[#0B1120] dark:text-[#F4F5F7]">preview.py</span>
              <span className="text-[#94A3B8] dark:text-[#525A6C]" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Simulated Python 3.12 Preview</span>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
              <div
                role="tablist"
                aria-label="Playground code presets"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-white dark:bg-[#0B0E14] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto"
              >
                {PLAYGROUND_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={activePresetId === preset.id}
                    onClick={() => selectPreset(preset)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      activePresetId === preset.id
                        ? 'bg-[#F3F5F8] dark:bg-[#1C212D] text-[#2563EB] dark:text-[#FACC15]'
                        : 'text-[#64748B] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={resetPreview}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => runPreview()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Run</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E3E7EE] dark:divide-[#1F2430]">
            <div className="lg:col-span-7 min-w-0">
              <CodeEditor
                value={previewCode}
                onChange={setPreviewCode}
                onRun={() => runPreview()}
                ariaLabel="Homepage Python playground preview editor"
                minHeightClass="min-h-[248px]"
              />
            </div>
            <div className="lg:col-span-5 bg-[#F8FAFC] dark:bg-[#080A0F] p-4 sm:p-5 flex flex-col justify-between min-h-[248px] min-w-0">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#64748B] dark:text-[#A1A8B8] mb-3">
                  <span className="inline-flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15]" />
                    <span>Output Terminal (Simulated)</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-[#737B8C]">3.12</span>
                </div>
                {previewError ? (
                  <pre className="font-mono text-xs text-rose-600 dark:text-rose-400 whitespace-pre-wrap leading-6">
                    {previewError}
                  </pre>
                ) : (
                  <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap leading-6">
                    {previewOutput.join('\n')}
                  </pre>
                )}
              </div>
              <p className="mt-4 pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C] text-[11px] text-[#64748B] dark:text-[#737B8C]">
                Tip: Press Ctrl/Cmd + Enter inside the editor to execute.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Learning Paths */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Core & Specialized Tracks
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Featured learning paths
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Structured modules with explicit objectives, mental models, guided code exercises, and knowledge checks.
            </p>
          </div>
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Browse catalog (16 tracks)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredTracks.map((track) => {
            const lessonIds = track.modules.flatMap((m) => m.lessons.map((l) => l.id));
            const progress = calculateCourseProgress(lessonIds, user.completedLessonIds);
            return (
              <div
                key={track.id}
                className="pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] tabular-nums mb-2.5">
                    <span className="font-mono font-medium text-[#2563EB] dark:text-[#FACC15]">
                      Track {track.code} · {track.difficulty} · {track.durationHours}h
                    </span>
                    <span>{progress}% completed</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
                    {track.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {track.objectives.slice(0, 3).map((obj) => (
                      <li key={obj} className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#D4D8E1]">
                        <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 space-y-3">
                  <div className="h-1 w-full rounded-full bg-[#E3E7EE] dark:bg-[#1F2430] overflow-hidden">
                    <div
                      className="h-full bg-[#2563EB] dark:bg-[#3B82F6] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <Link
                    to={track.route}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                  >
                    <span>{progress > 0 ? 'Continue path' : 'Start path'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Learn by Building: Project Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Project Laboratory
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Learn by building
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Sixteen guided engineering builds across Beginner, Intermediate, Advanced, and Research tiers.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Explore Project Laboratory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProjects.map((proj) => (
            <Link
              key={proj.id}
              to={`/projects/${proj.tier}?project=${proj.slug}`}
              className="group pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8] mb-2.5 tabular-nums">
                  <span className="font-medium text-[#B45309] dark:text-[#FACC15]">{proj.difficulty}</span>
                  <span>{proj.estimatedHours}h build</span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
                  {proj.overview}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#E3E7EE] dark:border-[#1B202C] font-mono text-[11px] text-[#64748B] dark:text-[#A1A8B8] truncate">
                {proj.technologies.join(' · ')}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Understand Python Deeply: Internals & Computer Science */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                Computer Science & Runtime Architecture
              </p>
              <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
                Understand Python deeply
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                Go beyond surface syntax. Trace how CPython compiles source files into stack-based bytecode, reclaims memory through reference counting and generational garbage collection, and schedules coroutines.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px rounded-xl overflow-hidden border border-[#E3E7EE] dark:border-[#1F2430] bg-[#E3E7EE] dark:bg-[#1F2430]">
              {[
                { title: 'Bytecode & dis', desc: 'Inspect CPython opcodes and adaptive specialization.' },
                { title: 'CPython vs. PyPy', desc: 'Compare C-API interoperability with tracing JITs.' },
                { title: 'Memory & GC', desc: 'PyObject refcounts, pymalloc arenas & cycle detection.' },
                { title: 'GIL & PEP 703', desc: 'Concurrency trade-offs and free-threaded builds.' },
              ].map((item) => (
                <div key={item.title} className="p-4 bg-white dark:bg-[#101218]">
                  <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7]">{item.title}</div>
                  <div className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-1 leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>

            <div>
              <Link
                to="/docs/python-internals"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
              >
                <span>Read Python Internals Reference</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <CodeBlock
              title="disassemble.py — CPython Bytecode"
              language="python"
              code={`import dis

def dot_step(x: float, w: float, b: float) -> float:
    return x * w + b

dis.dis(dot_step)`}
              output={`LOAD_FAST 0 (x)
LOAD_FAST 1 (w)
BINARY_OP 5 (*)
LOAD_FAST 2 (b)
BINARY_OP 0 (+)
RETURN_VALUE`}
            />
          </div>
        </div>
      </section>

      {/* 9. Scientific Python Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                Scientific Python Center
              </p>
              <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
                Built for physics, biology, astronomy, and engineering
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                Dedicated guides for NumPy, SciPy, SymPy, Matplotlib, Seaborn, Pandas, Astropy, Biopython, and Statsmodels—bridging numerical rigor with reproducible workflows.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SCIENTIFIC_TOPICS.slice(0, 9).map((topic) => (
                <Link
                  key={topic.id}
                  to={`/science/${topic.slug}`}
                  className="group px-3.5 py-2.5 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/60 dark:hover:border-[#FACC15]/60 text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate">{topic.name}</span>
                  <span className="text-[#94A3B8] dark:text-[#525A6C] group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15] transition-colors shrink-0">
                    →
                  </span>
                </Link>
              ))}
            </div>

            <div>
              <Link
                to="/science"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
              >
                <span>Open Scientific Python Center</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaImage
              src={ASSET_IMAGES.scientificRender}
              alt="3D orbital trajectory and wave function mesh representing Scientific Python numerical modeling"
              aspectClass="aspect-video lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* 10. AI and Machine Learning Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <MediaImage
              src={ASSET_IMAGES.neuralTopology}
              alt="Layered tensor matrix topology representing PyTorch and machine learning pipelines in Python"
              aspectClass="aspect-video lg:h-full"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                Artificial Intelligence & Machine Learning
              </p>
              <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
                From heuristic search to differentiable tensor graphs
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
                Learn leakage-free scikit-learn pipelines, PyTorch autograd mechanics, classical A* search, and calibrated model evaluation without black-box shortcuts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Track H', title: 'Artificial Intelligence', to: '/learn/artificial-intelligence' },
                { label: 'Track I', title: 'Machine Learning', to: '/learn/machine-learning' },
                { label: 'Track J', title: 'Deep Learning', to: '/learn/deep-learning' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group pv-surface-card p-4 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/60 dark:hover:border-[#FACC15]/60 transition-colors"
                >
                  <div className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#FACC15]">
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-[#0B1120] dark:text-[#F4F5F7] mt-1.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>

            <div>
              <Link
                to="/ai"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
              >
                <span>Explore AI & ML Hub</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Documentation & Reference Center */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
              Python Encyclopedia
            </p>
            <h2 className="font-display text-2xl sm:text-[1.875rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
              Documentation and reference center
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#A1A8B8] max-w-2xl">
              Structured technical manuals linking directly to authoritative Python Software Foundation specifications.
            </p>
          </div>
          <Link
            to="/docs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open documentation index</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {DOC_SECTIONS.map((doc) => (
            <Link
              key={doc.id}
              to={doc.route}
              className="group pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between"
            >
              <div>
                <BookOpen className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] mb-3.5" />
                <h3 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                  {doc.title}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
                  {doc.subtitle}
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                {doc.entries.length} sections →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 12. Community & Learner Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                  Open-Source Craft
                </p>
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
                  Community & engineering notes
                </h2>
              </div>
              <Link
                to="/community"
                className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
              >
                View discussions
              </Link>
            </div>

            <div className="divide-y divide-[#E3E7EE] dark:divide-[#1F2430] rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
              {COMMUNITY_POSTS.map((post) => (
                <Link
                  key={post.id}
                  to="/community"
                  className="block p-5 hover:bg-[#F3F5F8]/70 dark:hover:bg-[#151822] transition-colors"
                >
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mb-1.5">
                    <span className="font-medium text-[#2563EB] dark:text-[#FACC15]">{post.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{post.author} ({post.authorRole})</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{post.timestamp}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#0B1120] dark:text-[#F4F5F7]">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-1.5 leading-relaxed">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
                  Study Ledger
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
                  Your study progress
                </h2>
              </div>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
              >
                Dashboard
              </Link>
            </div>

            <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
              <div className="grid grid-cols-3 divide-x divide-[#E3E7EE] dark:divide-[#1F2430] border-b border-[#E3E7EE] dark:border-[#1F2430] tabular-nums">
                <div className="px-4 py-4">
                  <div className="font-mono text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                    {user.completedLessonIds.length}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-0.5">Lessons</div>
                </div>
                <div className="px-4 py-4">
                  <div className="font-mono text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
                    {user.solvedChallengeIds.length}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-0.5">Challenges</div>
                </div>
                <div className="px-4 py-4">
                  <div className="font-mono text-2xl font-bold text-[#2563EB] dark:text-[#FACC15]">
                    {user.achievements.filter((a) => a.earned).length}/{user.achievements.length}
                  </div>
                  <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-0.5">Milestones</div>
                </div>
              </div>

              <div className="divide-y divide-[#E3E7EE] dark:divide-[#1B202C] px-5">
                {user.achievements.map((ach) => (
                  <div key={ach.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div>
                      <div className="text-sm font-medium text-[#0B1120] dark:text-[#F4F5F7]">{ach.title}</div>
                      <div className="text-xs text-[#64748B] dark:text-[#A1A8B8] mt-0.5">{ach.description}</div>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 ${
                        ach.earned
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#64748B] dark:text-[#737B8C]'
                      }`}
                    >
                      {ach.earned ? 'Earned' : 'Locked'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
