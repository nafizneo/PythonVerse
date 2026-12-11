import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ASSET_IMAGES, SCIENTIFIC_TOPICS } from '../data/ecosystem';
import { CodeBlock } from '../components/CodeBlock';
import { MediaImage } from '../components/MediaImage';

export function ExplorePage() {
  const domains = [
    {
      title: 'Scientific Python Center',
      kicker: 'NumPy · SciPy · SymPy · Astropy · Biopython',
      desc: 'Vectorized numerical computing, symbolic algebra, astrophysics, computational biology, and physics simulations.',
      to: '/science',
    },
    {
      title: 'Artificial Intelligence & ML',
      kicker: 'PyTorch · scikit-learn · Heuristic Search',
      desc: 'From classical A* search and leakage-free scikit-learn pipelines to differentiable deep learning.',
      to: '/ai',
    },
    {
      title: 'Data Science & Analytics',
      kicker: 'Pandas · Polars · Seaborn · Statsmodels',
      desc: 'Tidy tabular analysis, time-series resampling, statistical modeling, and publication charts.',
      to: '/data-science',
    },
    {
      title: 'Web Development & APIs',
      kicker: 'FastAPI · Pydantic · SQLAlchemy · ASGI',
      desc: 'Type-safe asynchronous HTTP backends, relational persistence, and clean API contracts.',
      to: '/web-development',
    },
    {
      title: 'Automation & Scripting',
      kicker: 'pathlib · CLI Tools · Workflows',
      desc: 'Cross-platform filesystem automation, scheduled data pipelines, and resilient CLI utilities.',
      to: '/automation',
    },
    {
      title: 'Robotics & Hardware Labs',
      kicker: 'PID Control · ROS 2 · MicroPython',
      desc: 'Kinematics, sensor fusion, feedback control loops, and embedded controller scripting.',
      to: '/learn/robotics',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
          Domain Exploration
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
          Explore Python across disciplines
        </h1>
        <p className="text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
          See how one cohesive language powers scientific laboratories, machine learning systems, high-throughput web backends, and robotics workbenches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {domains.map((d) => (
          <Link
            key={d.to}
            to={d.to}
            className="group pv-surface-card p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-xs text-[#B45309] dark:text-[#FACC15] mb-2">{d.kicker}</p>
              <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                {d.title}
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">{d.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <span>Explore domain</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218]">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            Hardware & Engineering Workbench
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Python in Robotics & Embedded Engineering
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
            From university robotics labs running ROS 2 Python nodes (`rclpy`) to MicroPython microcontrollers sampling telemetry at the edge.
          </p>
          <Link
            to="/learn/robotics"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
          >
            <span>Open Robotics & Engineering track</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="lg:col-span-6">
          <MediaImage
            src={ASSET_IMAGES.roboticsLab}
            alt="Robotic arm and embedded controller workbench in a Python engineering laboratory"
            aspectClass="aspect-4/3"
          />
        </div>
      </div>
    </div>
  );
}

export function ScienceCenterPage() {
  const { topicSlug } = useParams();
  const [domainFilter, setDomainFilter] = useState<string>('All');
  const selectedTopic = topicSlug
    ? SCIENTIFIC_TOPICS.find((t) => t.slug === topicSlug)
    : undefined;

  const domains = ['All', 'Core Numerical', 'Data & Visualization', 'Domain Sciences', 'Applications'];
  const visibleTopics =
    domainFilter === 'All'
      ? SCIENTIFIC_TOPICS
      : SCIENTIFIC_TOPICS.filter((t) => t.domain === domainFilter);

  if (selectedTopic) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="text-xs text-[#64748B] dark:text-[#A1A8B8]">
          <Link to="/science" className="hover:text-[#2563EB] dark:hover:text-[#FACC15]">
            Scientific Python Center
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#0B1120] dark:text-[#F4F5F7]">{selectedTopic.name}</span>
        </div>

        <div className="p-6 sm:p-8 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#2563EB] dark:text-[#FACC15] font-medium">
              {selectedTopic.domain}
            </span>
            <a
              href={selectedTopic.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              <span>Official Documentation</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            {selectedTopic.name}
          </h1>
          <p className="text-base font-medium text-[#1E293B] dark:text-[#E5E7EB]">
            {selectedTopic.tagline}
          </p>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
            {selectedTopic.summary}
          </p>

          <div className="pt-2">
            <h2 className="text-xs font-semibold text-[#64748B] dark:text-[#A1A8B8] mb-2">
              Core Capabilities
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {selectedTopic.keyCapabilities.map((cap) => (
                <li
                  key={cap}
                  className="p-3 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] bg-[#FAFBFD] dark:bg-[#12151E] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7]"
                >
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          <CodeBlock
            title={selectedTopic.codeExample.title}
            code={selectedTopic.codeExample.code}
            output={selectedTopic.codeExample.output}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {SCIENTIFIC_TOPICS.map((t) => (
            <Link
              key={t.id}
              to={`/science/${t.slug}`}
              className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                t.id === selectedTopic.id
                  ? 'border-[#2563EB] dark:border-[#FACC15]/70 bg-[#EFF6FF] dark:bg-[#161E2E] text-[#2563EB] dark:text-[#FACC15]'
                  : 'border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
              }`}
            >
              {t.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            16 Scientific Disciplines & Libraries
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
            Scientific Python Center
          </h1>
          <p className="text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">
            Dedicated learning pages for NumPy, SciPy, SymPy, Matplotlib, Seaborn, Pandas, Astropy, Biopython, Statsmodels, physics, astronomy, computational biology, and engineering simulations.
          </p>
          <div className="pt-2">
            <Link
              to="/learn/scientific-python"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              <span>Start Scientific Computing Course</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <MediaImage
            src={ASSET_IMAGES.scientificRender}
            alt="Scientific Python 3D orbital trajectory and wave simulation mesh"
            aspectClass="aspect-video"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#101218] border border-[#E3E7EE] dark:border-[#1F2430] max-w-full overflow-x-auto w-fit">
        {domains.map((dom) => (
          <button
            key={dom}
            type="button"
            onClick={() => setDomainFilter(dom)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              domainFilter === dom
                ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] shadow-xs'
                : 'text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
            }`}
          >
            {dom}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleTopics.map((topic) => (
          <Link
            key={topic.id}
            to={`/science/${topic.slug}`}
            className="group pv-surface-card p-5 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-mono text-[#B45309] dark:text-[#FACC15] mb-1.5">
                {topic.domain}
              </p>
              <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-[#F4F5F7] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                {topic.name}
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#A1A8B8] mt-2 leading-relaxed">
                {topic.tagline}
              </p>
            </div>
            <span className="mt-4 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Open guide →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DomainFocusPage({
  domain,
}: {
  domain: 'ai' | 'data-science' | 'web-development' | 'automation';
}) {
  const configs = {
    ai: {
      kicker: 'Artificial Intelligence & Deep Learning',
      title: 'AI & Machine Learning in Python',
      desc: 'Build calibrated ML pipelines in scikit-learn, differentiable tensor graphs in PyTorch, and heuristic search algorithms.',
      trackRoute: '/learn/artificial-intelligence',
      image: ASSET_IMAGES.neuralTopology,
      codeTitle: 'attention_scale.py',
      code: `import math

def scaled_dot_score(dot_product: float, d_k: int) -> float:
    return round(dot_product / math.sqrt(d_k), 4)

print("Normalized score:", scaled_dot_score(12.0, 64))`,
      output: 'Normalized score: 1.5',
      relatedLinks: [
        { label: 'Track H: Artificial Intelligence', to: '/learn/artificial-intelligence' },
        { label: 'Track I: Machine Learning', to: '/learn/machine-learning' },
        { label: 'Track J: Deep Learning', to: '/learn/deep-learning' },
      ],
    },
    'data-science': {
      kicker: 'Tabular Analytics & Statistical Storytelling',
      title: 'Data Science Ecosystem',
      desc: 'Clean heterogeneous data with Pandas, compute inferential statistics with Statsmodels, and produce accessible Seaborn graphics.',
      trackRoute: '/learn/data-science',
      image: ASSET_IMAGES.scientificRender,
      codeTitle: 'tidy_summary.py',
      code: `records = [("north", 42), ("south", 38), ("north", 51)]
totals: dict[str, int] = {}
for region, val in records:
    totals[region] = totals.get(region, 0) + val
print(totals)`,
      output: `{'north': 93, 'south': 38}`,
      relatedLinks: [
        { label: 'Track G: Data Science', to: '/learn/data-science' },
        { label: 'Pandas Reference', to: '/science/pandas' },
        { label: 'Seaborn Visualization', to: '/science/seaborn' },
      ],
    },
    'web-development': {
      kicker: 'FastAPI · Pydantic · PostgreSQL',
      title: 'Modern Python Web Engineering',
      desc: 'Design type-checked REST & WebSocket APIs with FastAPI, validate schemas via Pydantic v2, and persist transactions in PostgreSQL.',
      trackRoute: '/learn/web-development',
      image: ASSET_IMAGES.neuralTopology,
      codeTitle: 'fastapi_health.py',
      code: `from fastapi import FastAPI

app = FastAPI(title="Service")

@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}`,
      output: `{"status": "ok"}`,
      relatedLinks: [
        { label: 'Track K: Web Development', to: '/learn/web-development' },
        { label: 'Full-Stack Project', to: '/projects/advanced?project=fullstack-fastapi-postgres' },
        { label: 'Backend Assessment', to: '/practice/assessments' },
      ],
    },
    automation: {
      kicker: 'CLI Utilities & Resilient Workflows',
      title: 'Automation & Scripting',
      desc: 'Automate directory traversal with pathlib, build ergonomic CLI commands, and eliminate repetitive manual file processing.',
      trackRoute: '/learn/automation',
      image: ASSET_IMAGES.roboticsLab,
      codeTitle: 'batch_rename.py',
      code: `from pathlib import Path

files = [Path("report_01.csv"), Path("report_02.csv")]
for p in files:
    print(f"{p.stem}_archived{p.suffix}")`,
      output: `report_01_archived.csv
report_02_archived.csv`,
      relatedLinks: [
        { label: 'Track L: Automation & Scripting', to: '/learn/automation' },
        { label: 'Workflow Engine Project', to: '/projects/advanced?project=distributed-automation-platform' },
        { label: 'Open Playground', to: '/playground' },
      ],
    },
  };

  const cfg = configs[domain];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">{cfg.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7]">
            {cfg.title}
          </h1>
          <p className="text-base text-[#475569] dark:text-[#A1A8B8] leading-relaxed">{cfg.desc}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to={cfg.trackRoute}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              <span>Open learning track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors"
            >
              <span>Browse projects</span>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <MediaImage src={cfg.image} alt={cfg.title} aspectClass="aspect-video" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 min-w-0">
          <CodeBlock title={cfg.codeTitle} code={cfg.code} output={cfg.output} />
        </div>
        <div className="lg:col-span-5 p-6 rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B1120] dark:text-[#F4F5F7]">
            Recommended Next Destinations
          </h2>
          <div className="space-y-2">
            {cfg.relatedLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between p-3 rounded-lg border border-[#E3E7EE] dark:border-[#1F2430] hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
