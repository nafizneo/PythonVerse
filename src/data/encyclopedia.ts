import { DocSection } from '../types/pythonverse';

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'doc-language',
    slug: 'python-language',
    route: '/docs/python-language',
    title: 'Python Language Reference',
    subtitle: 'Syntax, data model, history, design philosophy, versions & language comparisons',
    summary:
      'Authoritative guide to Python semantics, the Zen of Python (PEP 20), evolutionary milestones from 1991 to 3.13, and how Python compares with C++, Rust, and TypeScript.',
    officialRefUrl: 'https://docs.python.org/3/reference/',
    entries: [
      {
        id: 'lang-philosophy',
        title: 'History & Design Philosophy (PEP 20)',
        signature: 'import this',
        summary: 'Created by Guido van Rossum at CWI in December 1989 and released in February 1991, prioritizing readability and explicit structure.',
        details: [
          'Python emphasizes significant indentation, one obvious way to do things, and "batteries included" standard library tooling.',
          'PEP 20 ("The Zen of Python", authored by Tim Peters) captures 19 aphorisms guiding language design: Explicit is better than implicit; Readability counts.',
        ],
        codeExample: {
          title: 'zen_principles.py',
          language: 'python',
          code: `# Readable, explicit data transformation
def filter_active(users: list[dict]) -> list[str]:
    return [u["name"] for u in users if u.get("active", False)]`,
        },
        officialUrl: 'https://peps.python.org/pep-0020/',
      },
      {
        id: 'lang-data-types',
        title: 'Core Data Model & Mutability',
        signature: 'int · float · str · bytes · list · tuple · dict · set',
        summary: 'Every value in Python is an object with identity (id), type, and value. Types divide cleanly into immutable and mutable containers.',
        details: [
          'Immutable objects (int, float, bool, str, tuple, frozenset) can serve as dictionary keys and set members because their hash remains constant.',
          'Mutable containers (list, dict, set, bytearray) mutate in place and raise TypeError if hashed.',
        ],
        codeExample: {
          title: 'immutability.py',
          language: 'python',
          code: `coord = (37.7749, -122.4194)  # hashable tuple key
locations = {coord: "San Francisco"}
print(locations[(37.7749, -122.4194)])`,
          output: 'San Francisco',
        },
        officialUrl: 'https://docs.python.org/3/reference/datamodel.html',
      },
      {
        id: 'lang-versions',
        title: 'Modern Python Versions (3.10 – 3.13)',
        signature: 'match/case · TaskGroup · Type Parameter Syntax · Free-Threading',
        summary: 'Key milestones across modern CPython releases.',
        details: [
          'Python 3.10: Structural pattern matching (match/case) and union type operator X | Y.',
          'Python 3.11: 10–60% faster specializing adaptive interpreter, ExceptionGroup, asyncio.TaskGroup, tomllib.',
          'Python 3.12: PEP 695 generic type syntax (`def first[T](xs: list[T]) -> T`), f-string quote reuse, per-interpreter GIL.',
          'Python 3.13: Experimental free-threaded build (PEP 703) and improved interactive REPL with color and multiline editing.',
        ],
        officialUrl: 'https://docs.python.org/3/whatsnew/index.html',
      },
      {
        id: 'lang-comparisons',
        title: 'Python Compared to Other Languages',
        signature: 'Python vs. C++ · Rust · JavaScript / TypeScript · Julia',
        summary: 'Understanding trade-offs in execution speed, memory safety, ergonomics, and ecosystem.',
        details: [
          'vs. C++ / Rust: Python trades raw single-thread loop speed for rapid iteration, using C/C++/Rust extensions (NumPy, Polars, PyTorch, Pydantic v2) for heavy computation.',
          'vs. TypeScript / JavaScript: Both feature dynamic ergonomics with optional static typing (mypy/pyright vs. tsc); Python dominates data science, ML, and backend automation.',
          'vs. Julia: Julia compiles numerical loops via LLVM natively, whereas Python offers unmatched general-purpose libraries, deployment tooling, and community breadth.',
        ],
        officialUrl: 'https://www.python.org/doc/essays/comparisons/',
      },
    ],
  },
  {
    id: 'doc-builtins',
    slug: 'built-in-functions',
    route: '/docs/built-in-functions',
    title: 'Built-in Functions',
    subtitle: 'Essential always-available functions in the Python built-in namespace',
    summary:
      'High-frequency built-in functions for iteration, aggregation, introspection, and type conversions without extra imports.',
    officialRefUrl: 'https://docs.python.org/3/library/functions.html',
    entries: [
      {
        id: 'bi-enumerate-zip',
        title: 'enumerate() & zip()',
        signature: 'enumerate(iterable, start=0) · zip(*iterables, strict=False)',
        summary: 'Index-paired and lockstep parallel iteration across multiple sequences.',
        details: [
          'Pass `strict=True` (Python 3.10+) to `zip()` to raise ValueError immediately if iterables differ in length—preventing silent data truncation.',
        ],
        codeExample: {
          title: 'zip_strict.py',
          language: 'python',
          code: `names = ["alpha", "beta"]
weights = [0.4, 0.6]
for idx, (name, w) in enumerate(zip(names, weights, strict=True), start=1):
    print(f"{idx}. {name} = {w}")`,
          output: `1. alpha = 0.4
2. beta = 0.6`,
        },
        officialUrl: 'https://docs.python.org/3/library/functions.html#zip',
      },
      {
        id: 'bi-sorted-key',
        title: 'sorted(), min(), max() with key=',
        signature: 'sorted(iterable, /, *, key=None, reverse=False)',
        summary: 'Timsort-backed ordering using custom key projection functions.',
        details: [
          'Python’s `sorted()` uses Timsort (O(n log n) worst-case, O(n) on nearly sorted data) and is guaranteed stable—equal keys keep their original order.',
        ],
        codeExample: {
          title: 'timsort_key.py',
          language: 'python',
          code: `records = [("py", 3), ("rs", 1), ("go", 2)]
print(sorted(records, key=lambda r: r[1]))`,
          output: `[('rs', 1), ('go', 2), ('py', 3)]`,
        },
        officialUrl: 'https://docs.python.org/3/library/functions.html#sorted',
      },
      {
        id: 'bi-any-all',
        title: 'any() & all()',
        signature: 'any(iterable) -> bool · all(iterable) -> bool',
        summary: 'Short-circuiting boolean quantifiers over generator expressions.',
        details: [
          'Pair with generator expressions `(cond for x in items)` so evaluation halts immediately on the first decisive element.',
        ],
        codeExample: {
          title: 'quantifiers.py',
          language: 'python',
          code: `temps = [21.4, 22.0, 23.1]
print("All nominal:", all(t < 25.0 for t in temps))
print("Any above 23:", any(t > 23.0 for t in temps))`,
          output: `All nominal: True
Any above 23: True`,
        },
        officialUrl: 'https://docs.python.org/3/library/functions.html#all',
      },
    ],
  },
  {
    id: 'doc-stdlib',
    slug: 'standard-library',
    route: '/docs/standard-library',
    title: 'Standard Library Guide',
    subtitle: 'Batteries included: collections, itertools, functools, pathlib, asyncio, typing',
    summary:
      'Production-tested standard modules shipped with every Python installation.',
    officialRefUrl: 'https://docs.python.org/3/library/index.html',
    entries: [
      {
        id: 'std-collections',
        title: 'collections & itertools',
        signature: 'Counter · defaultdict · deque · chain · islice',
        summary: 'High-performance container datatypes and composable lazy iterator algebra.',
        details: [
          '`collections.Counter` tallies hashable items in C speed.',
          '`itertools.batched(iterable, n)` (Python 3.12) chunks streams into fixed-size tuples lazily.',
        ],
        codeExample: {
          title: 'counter_demo.py',
          language: 'python',
          code: `from collections import Counter

events = ["read", "write", "read", "exec", "read"]
print(Counter(events).most_common(2))`,
          output: `[('read', 3), ('write', 1)]`,
        },
        officialUrl: 'https://docs.python.org/3/library/collections.html',
      },
      {
        id: 'std-functools',
        title: 'functools & contextlib',
        signature: '@lru_cache · partial · wraps · @contextmanager',
        summary: 'Higher-order function utilities, memoization, and generator-based resource management.',
        details: [
          'Use `@functools.wraps(fn)` in every decorator so `__name__`, `__doc__`, and type metadata stay intact.',
        ],
        codeExample: {
          title: 'memoized_fib.py',
          language: 'python',
          code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print("fib(35) =", fib(35))`,
          output: `fib(35) = 9227465`,
        },
        officialUrl: 'https://docs.python.org/3/library/functools.html',
      },
    ],
  },
  {
    id: 'doc-internals',
    slug: 'python-internals',
    route: '/docs/python-internals',
    title: 'Python Internals & Interpreters',
    subtitle: 'CPython vs. PyPy, bytecode compilation, memory management, GC & the GIL',
    summary:
      'Deep architectural reference explaining how Python source code compiles to bytecode and runs on virtual machine stacks.',
    officialRefUrl: 'https://devguide.python.org/internals/',
    entries: [
      {
        id: 'int-interpreters',
        title: 'Python Interpreters: CPython, PyPy & MicroPython',
        signature: 'CPython (Reference VM) · PyPy (RPython Tracing JIT) · MicroPython',
        summary: 'Python is a language specification implemented by multiple runtimes.',
        details: [
          'CPython: The official reference implementation written in C. Excels at C-API interoperability (NumPy, PyTorch, SQLite).',
          'PyPy: Implements a Tracing JIT compiler that optimizes pure-Python numerical and algorithmic loops dynamically.',
          'MicroPython: Lean runtime tailored for microcontrollers with kilobytes of RAM.',
        ],
        officialUrl: 'https://www.python.org/download/alternatives/',
      },
      {
        id: 'int-bytecode',
        title: 'AST Compilation & Stack Bytecode',
        signature: 'Source (.py) -> Tokenizer -> PEG Parser -> AST -> Bytecode (.pyc)',
        summary: 'How CPython compiles source files into stack-based VM instructions.',
        details: [
          'Since Python 3.9, CPython uses a PEG parser. Source compiles to PyCodeObject bytecode cached in __pycache__/*.pyc.',
          'Python 3.11+ adds inline adaptive specialization (PEP 659), rewriting generic opcodes like LOAD_ATTR into type-specialized fast paths at runtime.',
        ],
        codeExample: {
          title: 'inspect_bytecode.py',
          language: 'python',
          code: `import dis

def add_scaled(x: int, y: int) -> int:
    return x + y * 2

dis.dis(add_scaled)`,
          output: `LOAD_FAST 0 (x)
LOAD_FAST 1 (y)
LOAD_CONST 1 (2)
BINARY_OP 5 (*)
BINARY_OP 0 (+)
RETURN_VALUE`,
        },
        officialUrl: 'https://docs.python.org/3/library/dis.html',
      },
      {
        id: 'int-memory-gc',
        title: 'Memory Management, Reference Counting & Garbage Collection',
        signature: 'PyObject->ob_refcnt · pymalloc Arena · Generational Cyclic GC',
        summary: 'Dual reclamation strategy combining deterministic refcounting with cycle detection.',
        details: [
          'Every PyObject tracks its reference count (`sys.getrefcount`). When count drops to 0, memory returns to the pymalloc allocator immediately.',
          'Because circular references (`a.next = b; b.next = a`) keep refcounts >= 1, CPython’s generational GC (gen 0, 1, 2) periodically traces container graphs to reclaim unreachable cycles.',
          'The Global Interpreter Lock (GIL) protects refcount increments from data races; PEP 703 introduces an optional free-threaded `--disable-gil` build using biased reference counting.',
        ],
        officialUrl: 'https://docs.python.org/3/library/gc.html',
      },
    ],
  },
  {
    id: 'doc-packages',
    slug: 'packages',
    route: '/docs/packages',
    title: 'Packaging, Environments & Ecosystem',
    subtitle: 'Virtual environments, pip, uv, pyproject.toml, wheels & foundational libraries',
    summary:
      'Everything required to isolate dependencies, build reproducible wheels, and navigate PyPI.',
    officialRefUrl: 'https://packaging.python.org/en/latest/',
    entries: [
      {
        id: 'pkg-venv',
        title: 'Virtual Environments & Modern Tooling (venv, pip, uv)',
        signature: 'python -m venv .venv · pip install -e . · uv sync',
        summary: 'Always isolate project dependencies away from the global system Python.',
        details: [
          'Virtual environments create a lightweight directory with isolated `site-packages` and interpreter symlinks.',
          'Modern `uv` resolves lockfiles (`uv.lock`) and installs wheels dramatically faster while honoring standard PEP 621 `pyproject.toml` files.',
        ],
        codeExample: {
          title: 'setup_env.bash',
          language: 'bash',
          code: `python -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip pytest httpx`,
        },
        officialUrl: 'https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/',
      },
      {
        id: 'pkg-libraries',
        title: 'Foundational Ecosystem Packages',
        signature: 'FastAPI · Pydantic · NumPy · Polars · Pytest · Ruff · SQLAlchemy',
        summary: 'Battle-tested libraries powering web APIs, scientific workloads, and tooling.',
        details: [
          'Web & Data Validation: FastAPI, Django, Flask, Pydantic v2, httpx, SQLAlchemy.',
          'Scientific & AI: NumPy, SciPy, Pandas, Polars, scikit-learn, PyTorch, Matplotlib.',
          'Developer Quality: pytest, ruff (Rust-powered linter/formatter), mypy / pyright.',
        ],
        officialUrl: 'https://pypi.org/',
      },
    ],
  },
];

export function getDocBySlug(slug: string): DocSection | undefined {
  return DOC_SECTIONS.find((d) => d.slug === slug);
}
