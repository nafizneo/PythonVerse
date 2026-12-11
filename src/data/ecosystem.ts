import {
  CMSDraftRecord,
  CareerPath,
  CommunityPost,
  GlossaryTerm,
  ProjectItem,
  PythonPerson,
  RoadmapPath,
  ScientificTopic,
  SearchableItem,
} from '../types/pythonverse';
import { LEARNING_TRACKS } from './curriculum';
import { CODING_CHALLENGES } from './practice';
import { DOC_SECTIONS } from './encyclopedia';

export const ASSET_IMAGES = {
  scientificRender: '/src/assets/images/scientific_computing_render_1797001030766.jpg',
  neuralTopology: '/src/assets/images/neural_tensor_topology_1797001030289.jpg',
  roboticsLab: '/src/assets/images/robotics_python_lab_1797001029727.jpg',
} as const;

export const SCIENTIFIC_TOPICS: ScientificTopic[] = [
  {
    id: 'sci-numpy',
    slug: 'numpy',
    name: 'NumPy',
    domain: 'Core Numerical',
    tagline: 'N-dimensional contiguous arrays, broadcasting & BLAS linear algebra',
    summary: 'The foundational array protocol underlying the entire scientific Python ecosystem.',
    keyCapabilities: ['Contiguous stride-based ndarray', 'SIMD vectorized ufuncs', 'Linear algebra & FFT modules'],
    codeExample: {
      title: 'numpy_eigen.py',
      language: 'python',
      code: `import numpy as np

A = np.array([[4.0, 1.0], [1.0, 3.0]])
eigvals, _ = np.linalg.eigh(A)
print("Eigenvalues:", np.round(eigvals, 3))`,
      output: 'Eigenvalues: [2.382 4.618]',
    },
    officialUrl: 'https://numpy.org/doc/stable/',
  },
  {
    id: 'sci-scipy',
    slug: 'scipy',
    name: 'SciPy',
    domain: 'Core Numerical',
    tagline: 'ODE solvers, numerical integration, optimization & signal processing',
    summary: 'Built atop NumPy to provide Fortran/C-backed algorithms for scientific engineering.',
    keyCapabilities: ['scipy.integrate.solve_ivp', 'scipy.optimize.minimize', 'Sparse matrix solvers'],
    codeExample: {
      title: 'scipy_optimize.py',
      language: 'python',
      code: `from scipy.optimize import minimize_scalar

res = minimize_scalar(lambda x: (x - 2.5) ** 2 + 1.0)
print(f"Minimum at x={res.x:.2f}, f(x)={res.fun:.2f}")`,
      output: 'Minimum at x=2.50, f(x)=1.00',
    },
    officialUrl: 'https://docs.scipy.org/doc/scipy/',
  },
  {
    id: 'sci-sympy',
    slug: 'sympy',
    name: 'SymPy',
    domain: 'Core Numerical',
    tagline: 'Exact symbolic algebra, calculus, series expansion & equation solving',
    summary: 'Manipulate mathematical expressions symbolically without floating-point rounding loss.',
    keyCapabilities: ['Exact differentiation & integration', 'LaTeX expression rendering', 'Analytical ODE solving'],
    codeExample: {
      title: 'sympy_calc.py',
      language: 'python',
      code: `import sympy as sp

x = sp.Symbol("x")
expr = sp.sin(x) * sp.exp(-x)
print("Derivative:", sp.diff(expr, x))`,
      output: 'Derivative: -exp(-x)*sin(x) + exp(-x)*cos(x)',
    },
    officialUrl: 'https://docs.sympy.org/latest/',
  },
  {
    id: 'sci-matplotlib',
    slug: 'matplotlib',
    name: 'Matplotlib',
    domain: 'Data & Visualization',
    tagline: 'Publication-quality 2D/3D plots, subplots & vector export',
    summary: 'Fine-grained object-oriented Figure/Axes plotting engine for scientific journals.',
    keyCapabilities: ['Object-oriented Axes API', 'PDF/SVG publication export', 'Custom colormaps & animations'],
    codeExample: {
      title: 'mpl_figure.py',
      language: 'python',
      code: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 200)
fig, ax = plt.subplots()
ax.plot(x, np.sin(x), label="sin(x)")
ax.set_xlabel("radians")`,
    },
    officialUrl: 'https://matplotlib.org/stable/',
  },
  {
    id: 'sci-seaborn',
    slug: 'seaborn',
    name: 'Seaborn',
    domain: 'Data & Visualization',
    tagline: 'Statistical distributions, regression plots & multi-facet grids',
    summary: 'High-level declarative statistical graphics integrated with Pandas DataFrames.',
    keyCapabilities: ['Violin, KDE & swarm plots', 'FacetGrid multi-panel views', 'Colorblind-safe palettes'],
    codeExample: {
      title: 'seaborn_reg.py',
      language: 'python',
      code: `import seaborn as sns

df = sns.load_dataset("penguins").dropna()
g = sns.relplot(data=df, x="bill_length_mm", y="body_mass_g", hue="species")`,
    },
    officialUrl: 'https://seaborn.pydata.org/',
  },
  {
    id: 'sci-pandas',
    slug: 'pandas',
    name: 'Pandas',
    domain: 'Data & Visualization',
    tagline: 'Labeled tabular Series/DataFrames, time-series resampling & joins',
    summary: 'Standard toolkit for cleaning, pivoting, and summarizing heterogeneous tabular datasets.',
    keyCapabilities: ['DatetimeIndex resampling', 'GroupBy aggregation', 'Parquet/CSV/SQL I/O'],
    codeExample: {
      title: 'pandas_resample.py',
      language: 'python',
      code: `import pandas as pd

s = pd.Series([10, 14, 18], index=pd.date_range("2026-01-01", periods=3, freq="D"))
print("Mean:", round(s.mean(), 2))`,
      output: 'Mean: 14.0',
    },
    officialUrl: 'https://pandas.pydata.org/docs/',
  },
  {
    id: 'sci-astropy',
    slug: 'astropy',
    name: 'Astropy',
    domain: 'Domain Sciences',
    tagline: 'Astronomical coordinates, physical units, FITS tables & cosmology',
    summary: 'Community core library for astronomy and astrophysics workflows.',
    keyCapabilities: ['Unit-safe Quantity arithmetic', 'SkyCoord frame transforms', 'FITS image & spectrum I/O'],
    codeExample: {
      title: 'astropy_units.py',
      language: 'python',
      code: `import astropy.units as u

dist = 4.24 * u.lightyear
print("Parsecs:", dist.to(u.pc).round(3))`,
      output: 'Parsecs: 1.3 pc',
    },
    officialUrl: 'https://docs.astropy.org/en/stable/',
  },
  {
    id: 'sci-biopython',
    slug: 'biopython',
    name: 'Biopython',
    domain: 'Domain Sciences',
    tagline: 'Sequence alignment, FASTA/GenBank parsing & structural biology',
    summary: 'Tools for computational molecular biology and bioinformatics pipelines.',
    keyCapabilities: ['Seq & SeqRecord translation', 'PDB protein structure parsing', 'BLAST/NCBI Entrez wrappers'],
    codeExample: {
      title: 'biopython_seq.py',
      language: 'python',
      code: `from Bio.Seq import Seq

dna = Seq("ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG")
print("Protein:", dna.translate(to_stop=True))`,
      output: 'Protein: MAIVMGR',
    },
    officialUrl: 'https://biopython.org/wiki/Documentation',
  },
  {
    id: 'sci-statsmodels',
    slug: 'statsmodels',
    name: 'Statsmodels',
    domain: 'Domain Sciences',
    tagline: 'OLS regression, ANOVA, generalized linear models & ARIMA time series',
    summary: 'Rigorous inferential statistics with p-values, confidence intervals, and diagnostics.',
    keyCapabilities: ['Formula-based OLS/GLM', 'ARIMA & seasonal decomposition', 'Hypothesis & stationarity tests'],
    codeExample: {
      title: 'ols_summary.py',
      language: 'python',
      code: `import statsmodels.formula.api as smf
# model = smf.ols("y ~ x1 + x2", data=df).fit()
print("Supports R-style statistical formulas")`,
    },
    officialUrl: 'https://www.statsmodels.org/stable/',
  },
  {
    id: 'sci-simulations',
    slug: 'scientific-simulations',
    name: 'Scientific Simulations',
    domain: 'Applications',
    tagline: 'Monte Carlo sampling, agent-based models & discrete-time steppers',
    summary: 'Simulate stochastic and deterministic physical systems reproducibly.',
    keyCapabilities: ['Symplectic integrators (Verlet)', 'Monte Carlo convergence diagnostics', 'Vectorized ensemble runs'],
    codeExample: {
      title: 'mc_pi.py',
      language: 'python',
      code: `import numpy as np

rng = np.random.default_rng(7)
pts = rng.uniform(-1, 1, size=(100_000, 2))
pi_est = 4.0 * np.mean(np.sum(pts ** 2, axis=1) <= 1.0)
print(f"Estimated pi: {pi_est:.4f}")`,
      output: 'Estimated pi: 3.1408',
    },
    officialUrl: 'https://numpy.org/doc/stable/reference/random/index.html',
  },
  {
    id: 'sci-numerical',
    slug: 'numerical-computing',
    name: 'Numerical Computing',
    domain: 'Applications',
    tagline: 'Floating-point stability, condition numbers & sparse linear solvers',
    summary: 'Avoid catastrophic cancellation and scale solvers to millions of unknowns.',
    keyCapabilities: ['Log-sum-exp numerical stability', 'LU/QR/Cholesky decompositions', 'Numba JIT compilation'],
    codeExample: {
      title: 'logsumexp.py',
      language: 'python',
      code: `import math

def stable_logsumexp(xs: list[float]) -> float:
    m = max(xs)
    return m + math.log(sum(math.exp(x - m) for x in xs))

print(round(stable_logsumexp([1000.0, 1001.0]), 4))`,
      output: '1001.3133',
    },
    officialUrl: 'https://docs.scipy.org/doc/scipy/reference/linalg.html',
  },
  {
    id: 'sci-statistics',
    slug: 'statistics',
    name: 'Statistics & Probability',
    domain: 'Applications',
    tagline: 'Hypothesis testing, bootstrap intervals & Bayesian estimation',
    summary: 'Quantify uncertainty rigorously across experimental data.',
    keyCapabilities: ['Bootstrap resampling', 'Mann-Whitney & t-tests', 'Bayesian MCMC with PyMC'],
    codeExample: {
      title: 'bootstrap_ci.py',
      language: 'python',
      code: `import statistics

sample = [12.1, 11.8, 12.5, 12.0, 11.9]
print("Mean:", statistics.mean(sample), "| Stdev:", round(statistics.stdev(sample), 3))`,
      output: 'Mean: 12.06 | Stdev: 0.27',
    },
    officialUrl: 'https://docs.python.org/3/library/statistics.html',
  },
  {
    id: 'sci-compbio',
    slug: 'computational-biology',
    name: 'Computational Biology',
    domain: 'Applications',
    tagline: 'Genomic k-mer indexing, single-cell clustering & reaction kinetics',
    summary: 'Model biological sequences, populations, and gene expression matrices.',
    keyCapabilities: ['k-mer frequency profiles', 'SIR epidemiological ODEs', 'Scanpy single-cell workflows'],
    codeExample: {
      title: 'gc_content.py',
      language: 'python',
      code: `seq = "ATGCGATAGCTAGCTA"
gc = (seq.count("G") + seq.count("C")) / len(seq)
print(f"GC content: {gc:.1%}")`,
      output: 'GC content: 43.8%',
    },
    officialUrl: 'https://biopython.org/',
  },
  {
    id: 'sci-physics',
    slug: 'physics',
    name: 'Computational Physics',
    domain: 'Applications',
    tagline: 'N-body gravitation, wave PDEs & harmonic oscillators',
    summary: 'Solve differential equations governing classical, fluid, and quantum systems.',
    keyCapabilities: ['Velocity Verlet conservation', 'Finite-difference heat equation', 'Phase-space portraits'],
    codeExample: {
      title: 'pendulum_step.py',
      language: 'python',
      code: `import math

g, length = 9.81, 1.0
period = 2 * math.pi * math.sqrt(length / g)
print(f"Small-angle period: {period:.3f} s")`,
      output: 'Small-angle period: 2.006 s',
    },
    officialUrl: 'https://docs.scipy.org/doc/scipy/reference/integrate.html',
  },
  {
    id: 'sci-astronomy',
    slug: 'astronomy',
    name: 'Astronomy & Astrophysics',
    domain: 'Applications',
    tagline: 'Exoplanet transit light curves, ephemerides & redshift distances',
    summary: 'Analyze telescope photometry and celestial mechanics in Python.',
    keyCapabilities: ['Lomb-Scargle periodograms', 'World Coordinate System (WCS)', 'Hubble distance scaling'],
    codeExample: {
      title: 'kepler_third.py',
      language: 'python',
      code: `a_au = 5.204  # Jupiter semi-major axis in AU
period_years = a_au ** 1.5
print(f"Orbital period: {period_years:.2f} yr")`,
      output: 'Orbital period: 11.87 yr',
    },
    officialUrl: 'https://www.astropy.org/',
  },
  {
    id: 'sci-engineering',
    slug: 'engineering-applications',
    name: 'Engineering Applications',
    domain: 'Applications',
    tagline: 'Control systems, structural FEA wrappers, DSP filters & telemetry',
    summary: 'Bridge numerical Python models with CAD, signal analysis, and hardware telemetry.',
    keyCapabilities: ['Butterworth digital filtering', 'PID loop tuning', 'Finite element mesh analysis'],
    codeExample: {
      title: 'ohms_power.py',
      language: 'python',
      code: `voltage_v = 24.0
resistance_ohm = 12.0
power_w = (voltage_v ** 2) / resistance_ohm
print(f"Dissipated power: {power_w:.1f} W")`,
      output: 'Dissipated power: 48.0 W',
    },
    officialUrl: 'https://docs.scipy.org/doc/scipy/reference/signal.html',
  },
];

export const PROJECTS: ProjectItem[] = [
  // Beginner
  {
    id: 'proj-calculator',
    slug: 'cli-expression-calculator',
    title: 'Scientific CLI Calculator',
    tier: 'beginner',
    difficulty: 'Beginner',
    estimatedHours: 3,
    overview: 'Build a safe, extensible command-line expression calculator with history recall and explicit error messages.',
    requiredSkills: ['Functions', 'Dictionaries', 'Exception Handling'],
    technologies: ['Python 3.12', 'math', 'operator'],
    steps: [
      { title: '1. Map operator tokens to callables', detail: 'Use a dictionary of operator functions instead of unsafe eval().', code: 'OPS = {"+": lambda a, b: a + b, "-": lambda a, b: a - b}' },
      { title: '2. Parse and validate user tokens', detail: 'Handle ValueError and ZeroDivisionError without crashing the REPL.' },
      { title: '3. Record calculation history', detail: 'Store recent results in a list so users can reference `ans`.' },
    ],
    expectedResult: 'A responsive terminal REPL supporting arithmetic, powers, and clean error recovery.',
    extensionChallenges: ['Add support for trigonometric functions (sin, cos)', 'Persist calculation history to a JSON file'],
  },
  {
    id: 'proj-guessing-game',
    slug: 'adaptive-number-guessing-game',
    title: 'Adaptive Number Guessing Game',
    tier: 'beginner',
    difficulty: 'Beginner',
    estimatedHours: 2,
    overview: 'Create an interactive terminal game featuring difficulty tiers, attempt limits, and binary-search optimality feedback.',
    requiredSkills: ['Loops', 'Conditionals', 'random module'],
    technologies: ['Python 3.12', 'random', 'math.ceil'],
    steps: [
      { title: '1. Configure difficulty ranges', detail: 'Offer 1–50, 1–100, and 1–1000 bounds with computed optimal guess par.' },
      { title: '2. Validate numeric input', detail: 'Reject non-numeric guesses gracefully without deducting an attempt.' },
    ],
    expectedResult: 'Terminal game reporting attempts used vs. theoretical binary-search optimal guesses.',
    extensionChallenges: ['Track best scores per difficulty in JSON', 'Add a computer-solver mode using binary search'],
  },
  {
    id: 'proj-todo-cli',
    slug: 'persistent-todo-application',
    title: 'JSON-Backed To-Do Application',
    tier: 'beginner',
    difficulty: 'Beginner',
    estimatedHours: 4,
    overview: 'Manage tasks with priorities, due dates, completion toggles, and persistent local JSON storage.',
    requiredSkills: ['Dataclasses', 'json', 'pathlib'],
    technologies: ['Python 3.12', 'argparse', 'pathlib', 'json'],
    steps: [
      { title: '1. Model Task dataclass', detail: 'Represent id, title, completed flag, and priority cleanly.' },
      { title: '2. Atomic JSON read/write', detail: 'Load tasks on startup and save updates safely via pathlib.Path.' },
    ],
    expectedResult: 'Clean CLI task manager (`add`, `list`, `done`, `remove`) preserving state across sessions.',
    extensionChallenges: ['Add tag filtering (`--tag work`)', 'Export overdue tasks to Markdown'],
  },
  {
    id: 'proj-quiz-app',
    slug: 'modular-quiz-application',
    title: 'Timed Python Quiz Engine',
    tier: 'beginner',
    difficulty: 'Beginner',
    estimatedHours: 4,
    overview: 'Build a reusable quiz runner loading multiple-choice banks from JSON with score breakdowns.',
    requiredSkills: ['Dictionaries', 'File I/O', 'time.monotonic'],
    technologies: ['Python 3.12', 'json', 'random.shuffle'],
    steps: [
      { title: '1. Design question schema', detail: 'Store prompt, options, answer index, and explanation.' },
      { title: '2. Shuffle and time responses', detail: 'Measure elapsed seconds using time.monotonic().' },
    ],
    expectedResult: 'Interactive quiz runner printing accuracy percentage and explanations for missed questions.',
    extensionChallenges: ['Support weighted spaced-repetition review', 'Export quiz reports as CSV'],
  },
  // Intermediate
  {
    id: 'proj-weather-app',
    slug: 'async-weather-cli',
    title: 'Weather Forecast Application',
    tier: 'intermediate',
    difficulty: 'Intermediate',
    estimatedHours: 6,
    overview: 'Fetch real-time meteorological forecasts from Open-Meteo using httpx with response caching and unit conversion.',
    requiredSkills: ['HTTP APIs', 'Pydantic', 'Caching'],
    technologies: ['Python 3.12', 'httpx', 'pydantic'],
    steps: [
      { title: '1. Validate API responses', detail: 'Parse JSON payloads into typed Pydantic models.' },
      { title: '2. Cache recent lookups', detail: 'Avoid redundant network calls using TTL timestamp checks.' },
    ],
    expectedResult: 'Clean multi-day forecast summary with temperature, wind speed, and precipitation probability.',
    extensionChallenges: ['Render ASCII temperature sparklines', 'Add async concurrent multi-city queries'],
  },
  {
    id: 'proj-expense-tracker',
    slug: 'sqlite-expense-tracker',
    title: 'Expense Tracker & Ledger Analyzer',
    tier: 'intermediate',
    difficulty: 'Intermediate',
    estimatedHours: 7,
    overview: 'Record transactions in SQLite using exact Decimal amounts and generate monthly category summaries.',
    requiredSkills: ['SQLite', 'Decimal', 'CSV export'],
    technologies: ['Python 3.12', 'sqlite3', 'decimal', 'csv'],
    steps: [
      { title: '1. Create parameterized SQLite schema', detail: 'Store amounts as integer cents to avoid float drift.' },
      { title: '2. Generate monthly rollups', detail: 'Group spending by category and export formatted CSV reports.' },
    ],
    expectedResult: 'Reliable personal ledger with category totals and budget threshold alerts.',
    extensionChallenges: ['Add matplotlib spending breakdown chart', 'Import bank CSV statements automatically'],
  },
  {
    id: 'proj-web-scraper',
    slug: 'polite-web-scraper',
    title: 'Structured Web Scraper & Indexer',
    tier: 'intermediate',
    difficulty: 'Intermediate',
    estimatedHours: 6,
    overview: 'Extract structured documentation or release tables respectfully with rate limiting and robots.txt checks.',
    requiredSkills: ['HTML Parsing', 'Rate Limiting', 'Logging'],
    technologies: ['Python 3.12', 'httpx', 'beautifulsoup4'],
    steps: [
      { title: '1. Check robots.txt & throttle', detail: 'Respect crawl delays and set an identifiable User-Agent.' },
      { title: '2. Normalize extracted records', detail: 'Deduplicate entries and write clean JSONL output.' },
    ],
    expectedResult: 'Resilient scraper extracting clean structured records with zero unhandled HTTP errors.',
    extensionChallenges: ['Add retry backoff on HTTP 429/503', 'Incremental diff detection between runs'],
  },
  {
    id: 'proj-rest-client',
    slug: 'typed-rest-api-client',
    title: 'Typed REST API Client SDK',
    tier: 'intermediate',
    difficulty: 'Intermediate',
    estimatedHours: 8,
    overview: 'Design a reusable Python SDK wrapper featuring automatic pagination, retries, and typed Pydantic models.',
    requiredSkills: ['OOP', 'Context Managers', 'Pytest'],
    technologies: ['Python 3.12', 'httpx', 'pydantic', 'pytest'],
    steps: [
      { title: '1. Implement session context manager', detail: 'Manage connection pooling cleanly via __enter__/__exit__.' },
      { title: '2. Add generator-based pagination', detail: 'Yield items lazily across cursor-paginated endpoints.' },
    ],
    expectedResult: 'Publishable Python client package tested against mocked HTTP transports.',
    extensionChallenges: ['Add async client mirror', 'Publish package wheel via pyproject.toml'],
  },
  // Advanced
  {
    id: 'proj-ml-classifier',
    slug: 'production-ml-classifier',
    title: 'Production ML Classifier Service',
    tier: 'advanced',
    difficulty: 'Advanced',
    estimatedHours: 14,
    overview: 'Train a calibrated gradient-boosted classifier in scikit-learn and serve typed predictions via FastAPI.',
    requiredSkills: ['scikit-learn', 'FastAPI', 'Cross-Validation'],
    technologies: ['Python 3.12', 'scikit-learn', 'FastAPI', 'joblib'],
    steps: [
      { title: '1. Build leakage-free Pipeline', detail: 'Combine ColumnTransformer preprocessing with HistGradientBoostingClassifier.' },
      { title: '2. Export & serve predictions', detail: 'Load serialized pipeline once on FastAPI lifespan startup.' },
    ],
    expectedResult: 'End-to-end training script + low-latency HTTP inference endpoint with probability scores.',
    extensionChallenges: ['Add SHAP feature attribution per prediction', 'Track drift metrics in SQLite'],
  },
  {
    id: 'proj-recommender',
    slug: 'hybrid-recommendation-system',
    title: 'Hybrid Recommendation Engine',
    tier: 'advanced',
    difficulty: 'Advanced',
    estimatedHours: 16,
    overview: 'Combine TF-IDF content embeddings with implicit-feedback matrix factorization to rank personalized items.',
    requiredSkills: ['Sparse Matrices', 'Cosine Similarity', 'Evaluation Metrics'],
    technologies: ['Python 3.12', 'NumPy', 'SciPy', 'scikit-learn'],
    steps: [
      { title: '1. Construct sparse user-item matrix', detail: 'Store interactions efficiently with scipy.sparse.csr_matrix.' },
      { title: '2. Evaluate Precision@K & NDCG', detail: 'Benchmark against popularity baseline using temporal train/test split.' },
    ],
    expectedResult: 'Sub-20ms top-K item recommendations with reproducible offline NDCG metrics.',
    extensionChallenges: ['Handle cold-start items via metadata embeddings', 'Serve candidates via Redis sorted sets'],
  },
  {
    id: 'proj-fullstack-app',
    slug: 'fullstack-fastapi-postgres',
    title: 'Full-Stack FastAPI + PostgreSQL Platform',
    tier: 'advanced',
    difficulty: 'Advanced',
    estimatedHours: 20,
    overview: 'Architect an authenticated multi-user web backend with async SQLAlchemy 2.0, Alembic migrations, and Redis caching.',
    requiredSkills: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Testing'],
    technologies: ['FastAPI', 'PostgreSQL', 'SQLAlchemy 2.0', 'Redis'],
    steps: [
      { title: '1. Model relational schema & Alembic migrations', detail: 'Define normalized tables with foreign keys and indexes.' },
      { title: '2. Implement async repository & tests', detail: 'Test transactional rollbacks against an isolated test DB.' },
    ],
    expectedResult: 'Production-structured backend service with OpenAPI docs and automated integration tests.',
    extensionChallenges: ['Add Redis rate limiting middleware', 'Containerize with multi-stage Dockerfile'],
  },
  {
    id: 'proj-automation-platform',
    slug: 'distributed-automation-platform',
    title: 'Scheduled Workflow Automation Engine',
    tier: 'advanced',
    difficulty: 'Advanced',
    estimatedHours: 15,
    overview: 'Build a DAG task runner supporting retries, exponential backoff, structured logging, and queue workers.',
    requiredSkills: ['Graphs', 'Asyncio', 'Subprocess', 'Redis'],
    technologies: ['Python 3.12', 'asyncio', 'Redis', 'structlog'],
    steps: [
      { title: '1. Topological sort of task DAG', detail: 'Detect cycles and resolve dependency execution order.' },
      { title: '2. Resilient worker retries', detail: 'Persist task state transitions and emit structured JSON logs.' },
    ],
    expectedResult: 'Observable workflow engine running parallel independent stages safely.',
    extensionChallenges: ['Add cron expression scheduler', 'Build webhook trigger endpoints'],
  },
  // Research
  {
    id: 'proj-physics-sim',
    slug: 'symplectic-nbody-physics-sim',
    title: 'Symplectic N-Body Orbital Simulation',
    tier: 'research',
    difficulty: 'Research',
    estimatedHours: 14,
    overview: 'Simulate multi-body gravitational dynamics using Velocity Verlet integration to conserve total mechanical energy.',
    requiredSkills: ['Vectorized NumPy', 'Numerical Integration', 'Energy Conservation'],
    technologies: ['Python 3.12', 'NumPy', 'SciPy', 'Matplotlib'],
    steps: [
      { title: '1. Vectorize pairwise gravitational forces', detail: 'Compute N x N acceleration tensors cleanly with broadcasting.' },
      { title: '2. Verify energy drift', detail: 'Plot relative total energy error dE/E0 across 10,000 timesteps.' },
    ],
    expectedResult: 'Stable multi-planet orbital simulation conserving angular momentum and energy.',
    extensionChallenges: ['Accelerate pairwise force loop with Numba @njit', 'Export 3D orbital trajectories'],
  },
  {
    id: 'proj-stat-model',
    slug: 'bayesian-hierarchical-stat-model',
    title: 'Hierarchical Statistical Regression Model',
    tier: 'research',
    difficulty: 'Research',
    estimatedHours: 12,
    overview: 'Analyze multi-site experimental measurements with partial pooling, diagnostics, and posterior predictive checks.',
    requiredSkills: ['Statistical Inference', 'Statsmodels', 'Uncertainty Quantification'],
    technologies: ['Python 3.12', 'Statsmodels', 'SciPy', 'Seaborn'],
    steps: [
      { title: '1. Fit mixed-effects linear model', detail: 'Account for group-level variance alongside fixed predictors.' },
      { title: '2. Run residual & Q-Q diagnostics', detail: 'Verify homoscedasticity and report confidence intervals.' },
    ],
    expectedResult: 'Reproducible research notebook & script producing publication-ready inference tables.',
    extensionChallenges: ['Compare frequentist mixed model vs. Bayesian MCMC', 'Implement permutation test'],
  },
  {
    id: 'proj-comp-bio',
    slug: 'genomic-sequence-kmer-analyzer',
    title: 'Computational Biology Sequence & Epidemic Model',
    tier: 'research',
    difficulty: 'Research',
    estimatedHours: 14,
    overview: 'Parse FASTA genomes with Biopython for k-mer profiling alongside a coupled ODE compartmental epidemic simulation.',
    requiredSkills: ['Biopython', 'SciPy solve_ivp', 'Bioinformatics'],
    technologies: ['Python 3.12', 'Biopython', 'SciPy', 'Matplotlib'],
    steps: [
      { title: '1. Compute rolling GC skew & k-mers', detail: 'Identify replication origin candidates across bacterial FASTA records.' },
      { title: '2. Integrate SIR compartmental ODEs', detail: 'Estimate peak infection timing across varying R0 values.' },
    ],
    expectedResult: 'Dual bioinformatics and ODE modeling suite with clear biological diagnostics.',
    extensionChallenges: ['Compute pairwise Needleman-Wunsch sequence alignment', 'Fit R0 to synthetic daily case counts'],
  },
  {
    id: 'proj-sci-viz',
    slug: 'publication-scientific-viz-suite',
    title: 'Publication Scientific Visualization Suite',
    tier: 'research',
    difficulty: 'Research',
    estimatedHours: 10,
    overview: 'Generate multi-panel journal figures with shared axes, error bands, inset zooms, and perceptually uniform colormaps.',
    requiredSkills: ['Matplotlib Object API', 'Pandas', 'Color Accessibility'],
    technologies: ['Python 3.12', 'Matplotlib', 'Seaborn', 'NumPy'],
    steps: [
      { title: '1. Configure typography & GridSpec', detail: 'Align multi-panel subplots with consistent font sizes and 300 DPI vector export.' },
      { title: '2. Add inset zoom & shaded CIs', detail: 'Use fill_between for 95% bootstrap confidence bands.' },
    ],
    expectedResult: 'Reusable Python plotting library producing crisp SVG/PDF journal figures.',
    extensionChallenges: ['Verify colorblind-safe Viridis/Cividis contrast', 'Automate figure regeneration from CSV data'],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { id: 'gl-gil', term: 'GIL (Global Interpreter Lock)', category: 'Internals', definition: 'A mutex in standard CPython that allows only one thread to execute Python bytecode at a time per interpreter process, simplifying C-extension memory safety.', relatedTerms: ['CPython', 'Multiprocessing', 'Asyncio'] },
  { id: 'gl-bytecode', term: 'Bytecode (.pyc)', category: 'Internals', definition: 'Platform-independent virtual machine instructions generated by Python’s compiler and executed by the CPython evaluation loop.', relatedTerms: ['dis', 'AST', 'CPython'] },
  { id: 'gl-comprehension', term: 'Comprehension', category: 'Syntax', definition: 'Concise declarative syntax for building lists, dicts, or sets from an iterable with optional filtering.', exampleCode: '[x * x for x in range(5) if x % 2 == 0]', relatedTerms: ['Generator Expression', 'Iterable'] },
  { id: 'gl-decorator', term: 'Decorator', category: 'Language', definition: 'A callable applied via @syntax that wraps or transforms a function or class at definition time.', exampleCode: '@functools.lru_cache(maxsize=128)', relatedTerms: ['Closure', 'functools.wraps'] },
  { id: 'gl-broadcasting', term: 'Broadcasting', category: 'Scientific', definition: 'NumPy’s rule set allowing arithmetic between arrays of different shapes by virtually stretching size-1 or missing leading axes without copying data.', relatedTerms: ['NumPy', 'ndarray', 'Vectorization'] },
  { id: 'gl-dataclass', term: 'Dataclass', category: 'Standard Library', definition: 'A decorator from the `dataclasses` module that generates __init__, __repr__, and __eq__ from class type annotations.', relatedTerms: ['Typing', 'Slots'] },
  { id: 'gl-generator', term: 'Generator', category: 'Iteration', definition: 'A lazy iterator produced by a function using `yield`, suspending execution state between items to keep memory O(1).', relatedTerms: ['Iterator Protocol', 'yield'] },
  { id: 'gl-venv', term: 'Virtual Environment (venv)', category: 'Tooling', definition: 'An isolated directory containing its own Python binary links and site-packages folder so project dependencies never conflict.', relatedTerms: ['pip', 'pyproject.toml'] },
];

export const PYTHON_PEOPLE: PythonPerson[] = [
  { id: 'p-guido', name: 'Guido van Rossum', role: 'Creator of Python & BDFL (1991–2018)', era: '1989–Present', contributions: ['Designed Python language & initial CPython interpreter', 'Authored PEP 8 style guide', 'Led Python 2 to 3 modernization'], bio: 'Conceived Python at CWI in Amsterdam during Christmas 1989 as a readable successor to ABC.' },
  { id: 'p-tim', name: 'Tim Peters', role: 'Core Developer & Timsort Creator', era: '1991–Present', contributions: ['Authored PEP 20 (The Zen of Python)', 'Invented Timsort hybrid sorting algorithm', 'Key contributor to Python memory & doctest'], bio: 'Shaped Python’s idiomatic clarity and built the adaptive Timsort algorithm later adopted by Java and Rust.' },
  { id: 'p-travis', name: 'Travis Oliphant', role: 'Creator of NumPy & SciPy Co-founder', era: '1999–Present', contributions: ['Unified Numeric & Numarray into NumPy', 'Co-founded SciPy, NumFOCUS, and Anaconda'], bio: 'Laid the numerical array foundation enabling scientific computing, data science, and deep learning in Python.' },
  { id: 'p-mariatta', name: 'Mariatta Wijaya', role: 'Python Core Developer & PyCon US Chair', era: '2017–Present', contributions: ['Core contributor to CPython & f-string/tooling workflows', 'PyLadies organizer & open-source mentorship'], bio: 'Championed automated core workflow bots, inclusive contributor onboarding, and Python Software Foundation governance.' },
  { id: 'p-wes', name: 'Wes McKinney', role: 'Creator of Pandas & Apache Arrow Co-creator', era: '2008–Present', contributions: ['Created Pandas DataFrame library', 'Co-created Apache Arrow columnar format'], bio: 'Brought expressive R-inspired data frames and time-series tooling into Python for quantitative analysis.' },
  { id: 'p-pablo', name: 'Pablo Galindo Salgado', role: 'CPython Release Manager & Steering Council', era: '2018–Present', contributions: ['Co-authored CPython PEG parser (PEP 617)', 'Co-created Python 3.10–3.13 enhanced error tracebacks', 'Release Manager for Python 3.10 & 3.11'], bio: 'Transformed Python developer ergonomics with precise syntax error highlighting and modern parser infrastructure.' },
];

export const ROADMAPS: RoadmapPath[] = [
  {
    id: 'rm-core-backend',
    title: 'Python Software & Backend Engineer',
    audience: 'Beginners to production API engineers',
    totalWeeks: 16,
    stages: [
      { stage: 'Stage 1 · Weeks 1–4', focus: 'Syntax, Object Model & Collections', route: '/learn/python-fundamentals', skills: ['Variables & Types', 'Functions', 'Dicts/Sets', 'File I/O'] },
      { stage: 'Stage 2 · Weeks 5–8', focus: 'OOP, Testing & Packaging', route: '/learn/python-intermediate', skills: ['Dataclasses', 'Pytest', 'Decorators', 'venv & pyproject.toml'] },
      { stage: 'Stage 3 · Weeks 9–12', focus: 'Data Structures & Concurrency', route: '/learn/computer-science', skills: ['Big-O', 'Graphs & Heaps', 'Asyncio TaskGroup'] },
      { stage: 'Stage 4 · Weeks 13–16', focus: 'FastAPI, Databases & Deployment', route: '/learn/web-development', skills: ['FastAPI', 'Pydantic v2', 'PostgreSQL', 'Redis'] },
    ],
  },
  {
    id: 'rm-sci-ai',
    title: 'Scientific Computing & AI Researcher',
    audience: 'Scientists, analysts & ML engineers',
    totalWeeks: 18,
    stages: [
      { stage: 'Stage 1 · Weeks 1–3', focus: 'Core Python Fluency', route: '/learn/python-fundamentals', skills: ['Functions', 'Comprehensions', 'Clean Modules'] },
      { stage: 'Stage 2 · Weeks 4–8', focus: 'Numerical & Tabular Foundations', route: '/learn/scientific-python', skills: ['NumPy Broadcasting', 'SciPy', 'Pandas', 'Matplotlib'] },
      { stage: 'Stage 3 · Weeks 9–13', focus: 'Statistical & Classical ML', route: '/learn/machine-learning', skills: ['Statsmodels', 'scikit-learn Pipelines', 'Cross-Validation'] },
      { stage: 'Stage 4 · Weeks 14–18', focus: 'Deep Learning & Reproducible Research', route: '/learn/deep-learning', skills: ['PyTorch Autograd', 'Transformers', 'Deterministic RNGs'] },
    ],
  },
];

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'car-backend',
    title: 'Backend & Platform Engineer',
    demandSummary: 'High demand across cloud APIs, fintech ledgers, and distributed microservices.',
    coreStack: ['Python 3.12', 'FastAPI / Django', 'PostgreSQL', 'Redis', 'Docker', 'Pytest'],
    interviewFocus: ['Asyncio event loop behavior', 'REST schema validation', 'Hash-map/graph problem solving', 'SQL indexing & transactions'],
    recommendedTrackRoute: '/learn/web-development',
  },
  {
    id: 'car-ml',
    title: 'AI & Machine Learning Engineer',
    demandSummary: 'Python is the undisputed standard for model training, evaluation, and AI inference pipelines.',
    coreStack: ['PyTorch', 'NumPy', 'scikit-learn', 'Hugging Face', 'FastAPI', 'CUDA / ONNX'],
    interviewFocus: ['Preventing train/test leakage', 'Tensor broadcasting & autograd', 'Model evaluation metrics', 'Inference latency optimization'],
    recommendedTrackRoute: '/learn/artificial-intelligence',
  },
  {
    id: 'car-research',
    title: 'Scientific & Quantitative Researcher',
    demandSummary: 'Powers physics labs, bioinformatics pipelines, aerospace telemetry, and quantitative finance.',
    coreStack: ['NumPy', 'SciPy', 'SymPy', 'Pandas / Polars', 'Astropy / Biopython', 'Numba'],
    interviewFocus: ['Numerical stability & float error', 'Vectorization vs. loops', 'ODE integration', 'Statistical hypothesis rigor'],
    recommendedTrackRoute: '/learn/scientific-python',
  },
  {
    id: 'car-security',
    title: 'Security & Automation Engineer',
    demandSummary: 'Rapidly growing role building defensive log analyzers, compliance checks, and infrastructure automation.',
    coreStack: ['pathlib', 'secrets / hmac', 'httpx', 'Paramiko', 'typer', 'Linux CLI'],
    interviewFocus: ['Constant-time verification', 'Safe subprocess invocation', 'Structured log parsing', 'Idempotent scripts'],
    recommendedTrackRoute: '/learn/cybersecurity',
  },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'Why replacing nested loops with NumPy broadcasting cut our simulation runtime by 48x',
    author: 'Elena Vance',
    authorRole: 'Computational Physicist',
    category: 'Project Showcase',
    repliesCount: 19,
    likesCount: 84,
    timestamp: '2 hours ago',
    excerpt: 'Switching our 2D pairwise gravitational force loop to vectorized outer-difference broadcasting eliminated Python interpreter overhead completely.',
    codeSnippet: 'diff = pos[:, None, :] - pos[None, :, :]  # shape (N, N, 3)',
  },
  {
    id: 'post-2',
    title: 'Guide: Making your first CPython / PyPI open-source documentation PR',
    author: 'Marcus Chen',
    authorRole: 'Core Maintainer',
    category: 'Open Source',
    repliesCount: 14,
    likesCount: 62,
    timestamp: '1 day ago',
    excerpt: 'A walkthrough of cloning CPython, running doctests locally with `./python -m test`, and formatting RST docstring examples cleanly.',
  },
  {
    id: 'post-3',
    title: 'Weekend Study Group: Python Fundamentals Module 3 (Dicts, Sets & Comprehensions)',
    author: 'Priya Nair',
    authorRole: 'Curriculum Mentor',
    category: 'Study Group',
    repliesCount: 31,
    likesCount: 47,
    timestamp: '3 days ago',
    excerpt: 'Working through hash-table lookup complexity and practicing the Two-Sum Index Pair challenge together.',
  },
];

export const CMS_DRAFT_RECORDS: CMSDraftRecord[] = [
  { id: 'cms-1', entityType: 'course', title: 'Python Fundamentals (v3.12 Edition)', author: 'Curriculum Team', status: 'Published', updatedAt: '2026-12-08' },
  { id: 'cms-2', entityType: 'lesson', title: 'Structured Concurrency with asyncio.TaskGroup', author: 'Systems Lead', status: 'Published', updatedAt: '2026-12-09' },
  { id: 'cms-3', entityType: 'doc', title: 'PEP 703 Free-Threaded CPython Notes', author: 'Internals Editor', status: 'In Review', updatedAt: '2026-12-10' },
  { id: 'cms-4', entityType: 'project', title: 'Symplectic N-Body Orbital Simulation', author: 'Scientific Python Lab', status: 'Published', updatedAt: '2026-12-05' },
  { id: 'cms-5', entityType: 'exercise', title: '2D Stride Window Convolution', author: 'Practice Team', status: 'Draft', updatedAt: '2026-12-11' },
];

export function buildGlobalSearchIndex(): SearchableItem[] {
  const items: SearchableItem[] = [];

  for (const track of LEARNING_TRACKS) {
    items.push({
      id: track.id,
      title: track.title,
      category: 'Course',
      subtitle: `${track.difficulty} · ${track.durationHours}h · ${track.description.slice(0, 72)}...`,
      route: track.route,
      keywords: [track.slug, track.category, track.difficulty, ...track.objectives],
    });
    for (const mod of track.modules) {
      for (const les of mod.lessons) {
        items.push({
          id: les.id,
          title: les.title,
          category: 'Lesson',
          subtitle: `${track.title} · ${les.durationMinutes} min`,
          route: `${track.route}/${les.slug}`,
          keywords: [les.slug, track.title, ...les.objectives],
        });
      }
    }
  }

  for (const doc of DOC_SECTIONS) {
    items.push({
      id: doc.id,
      title: doc.title,
      category: 'Documentation',
      subtitle: doc.subtitle,
      route: doc.route,
      keywords: [doc.slug, ...doc.entries.map((e) => e.title)],
    });
  }

  for (const sci of SCIENTIFIC_TOPICS) {
    items.push({
      id: sci.id,
      title: sci.name,
      category: 'Scientific',
      subtitle: `${sci.domain} · ${sci.tagline}`,
      route: `/science/${sci.slug}`,
      keywords: [sci.slug, sci.domain, ...sci.keyCapabilities],
    });
  }

  for (const ch of CODING_CHALLENGES) {
    items.push({
      id: ch.id,
      title: ch.title,
      category: 'Challenge',
      subtitle: `${ch.difficulty} · ${ch.topic}`,
      route: `/practice/challenges?selected=${ch.slug}`,
      keywords: [ch.slug, ch.difficulty, ch.topic],
    });
  }

  for (const proj of PROJECTS) {
    items.push({
      id: proj.id,
      title: proj.title,
      category: 'Project',
      subtitle: `${proj.difficulty} Project · ${proj.technologies.join(', ')}`,
      route: `/projects/${proj.tier}?project=${proj.slug}`,
      keywords: [proj.slug, proj.tier, ...proj.technologies],
    });
  }

  for (const gl of GLOSSARY_TERMS) {
    items.push({
      id: gl.id,
      title: gl.term,
      category: 'Glossary',
      subtitle: `${gl.category} · ${gl.definition.slice(0, 70)}...`,
      route: `/glossary#${gl.id}`,
      keywords: [gl.term, gl.category, ...gl.relatedTerms],
    });
  }

  items.push(
    { id: 'res-playground', title: 'Python Playground', category: 'Resource', subtitle: 'Interactive browser editor with simulated Python 3.12 output', route: '/playground', keywords: ['editor', 'repl', 'sandbox', 'run'] },
    { id: 'res-roadmaps', title: 'Learning Roadmaps', category: 'Resource', subtitle: 'Structured multi-week paths for Backend and Scientific AI', route: '/roadmaps', keywords: ['roadmap', 'path', 'plan'] },
    { id: 'res-career', title: 'Career & Interview Prep', category: 'Resource', subtitle: 'Python career tracks and technical interview preparation', route: '/career', keywords: ['jobs', 'career', 'interview'] },
    { id: 'res-people', title: 'Python Creator & Contributors', category: 'Resource', subtitle: 'Guido van Rossum, Tim Peters, Travis Oliphant & community leaders', route: '/people', keywords: ['history', 'creator', 'guido'] },
    { id: 'res-community', title: 'Community & Open Source', category: 'Resource', subtitle: 'Discussions, showcases, and contribution guides', route: '/community', keywords: ['community', 'open source', 'forum'] }
  );

  return items;
}
