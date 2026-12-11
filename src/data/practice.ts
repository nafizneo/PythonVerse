import { AssessmentTrack, CodingChallenge, PlaygroundExample, QuizSet } from '../types/pythonverse';

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ch-two-sum-pairs',
    slug: 'two-sum-pairs',
    title: 'Two-Sum Index Pair',
    difficulty: 'Beginner',
    topic: 'Hash Maps & Arrays',
    acceptanceRate: 74,
    description:
      'Given a list of integers `nums` and an integer `target`, return the indices `[i, j]` of the two distinct elements such that `nums[i] + nums[j] == target`.',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] == 2 + 7 == 9.' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    constraints: ['2 <= len(nums) <= 10^5', 'Each input has exactly one valid pair', 'Target O(n) time complexity'],
    starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for idx, val in enumerate(nums):
        complement = target - val
        if complement in seen:
            return [seen[complement], idx]
        seen[val] = idx
    return []`,
    testCases: [
      { id: 'tc-1', input: 'nums=[2, 7, 11, 15], target=9', expectedOutput: '[0, 1]' },
      { id: 'tc-2', input: 'nums=[3, 2, 4], target=6', expectedOutput: '[1, 2]' },
      { id: 'tc-3', input: 'nums=[3, 3], target=6', expectedOutput: '[0, 1]', isHidden: true },
    ],
    hints: [
      'Brute force checks every pair in O(n^2). Can you remember previously visited values in a dictionary?',
      'Store value -> index as you iterate once through `nums`.',
    ],
    editorial:
      'Using a Python dictionary gives O(1) average lookup for `target - val`. A single pass finds the matching earlier index in O(n) time and O(n) space.',
    referenceSolution: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for idx, val in enumerate(nums):
        need = target - val
        if need in seen:
            return [seen[need], idx]
        seen[val] = idx
    return []`,
  },
  {
    id: 'ch-word-frequency',
    slug: 'word-frequency-top-k',
    title: 'Top-K Normalized Word Counter',
    difficulty: 'Easy',
    topic: 'Strings & Collections',
    acceptanceRate: 68,
    description:
      'Given a string `text` and integer `k`, normalize all words to lowercase alphanumeric tokens and return the `k` most frequent words sorted by frequency descending, then alphabetically.',
    examples: [
      { input: 'text = "Python runs code. Python scales!", k = 2', output: '["python", "code"]' },
    ],
    constraints: ['1 <= k <= unique words', 'Use collections.Counter cleanly'],
    starterCode: `from collections import Counter
import re

def top_k_words(text: str, k: int) -> list[str]:
    # Replace pass with your implementation
    pass # TODO`,
    testCases: [
      { id: 'tc-1', input: 'text="Python runs code. Python scales!", k=2', expectedOutput: "['python', 'code']" },
      { id: 'tc-2', input: 'text="a b a c b a", k=2', expectedOutput: "['a', 'b']" },
    ],
    hints: [
      'Extract words with re.findall(r"[a-z0-9]+", text.lower()).',
      'Sort Counter items with key=lambda item: (-item[1], item[0]).',
    ],
    editorial:
      'Regex extraction cleanly strips punctuation, Counter counts frequencies in O(n), and sorting with tuple key (-count, word) resolves ties deterministically.',
    referenceSolution: `from collections import Counter
import re

def top_k_words(text: str, k: int) -> list[str]:
    tokens = re.findall(r"[a-z0-9]+", text.lower())
    counts = Counter(tokens)
    ordered = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return [word for word, _ in ordered[:k]]`,
  },
  {
    id: 'ch-lru-cache',
    slug: 'lru-cache-ordereddict',
    title: 'Thread-Safe LRU Cache',
    difficulty: 'Medium',
    topic: 'Data Structures & Design',
    acceptanceRate: 51,
    description:
      'Design an `LRUCache(capacity)` supporting `get(key)` and `put(key, value)` in O(1) average time, evicting the least recently used entry when capacity is exceeded.',
    examples: [
      { input: 'cache = LRUCache(2); put(1,10); put(2,20); get(1); put(3,30); get(2)', output: '-1 (key 2 evicted)' },
    ],
    constraints: ['1 <= capacity <= 3000', 'O(1) time per operation'],
    starterCode: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.store: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        pass # TODO

    def put(self, key: int, value: int) -> None:
        pass # TODO`,
    testCases: [
      { id: 'tc-1', input: 'cap=2, put(1,1), put(2,2), get(1), put(3,3), get(2)', expectedOutput: '-1' },
      { id: 'tc-2', input: 'cap=1, put(2,1), get(2)', expectedOutput: '1' },
    ],
    hints: [
      'OrderedDict.move_to_end(key) marks an item as most recently used in O(1).',
      'OrderedDict.popitem(last=False) removes the oldest item in O(1).',
    ],
    editorial:
      'Python’s OrderedDict uses a doubly-linked list paired with a hash map under the hood, making move_to_end and popitem(last=False) exact O(1) primitives.',
    referenceSolution: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.store: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.store:
            return -1
        self.store.move_to_end(key)
        return self.store[key]

    def put(self, key: int, value: int) -> None:
        if key in self.store:
            self.store.move_to_end(key)
        self.store[key] = value
        if len(self.store) > self.capacity:
            self.store.popitem(last=False)`,
  },
  {
    id: 'ch-rate-limiter',
    slug: 'sliding-window-rate-limiter',
    title: 'Sliding Window Rate Limiter',
    difficulty: 'Medium',
    topic: 'Systems & Concurrency',
    acceptanceRate: 46,
    description:
      'Implement `allow_request(client_id: str, timestamp: float) -> bool` allowing at most `limit` requests per `window_sec` rolling window.',
    examples: [
      { input: 'limit=2, window=10: allow("u1", 1), allow("u1", 5), allow("u1", 8)', output: 'True, True, False' },
    ],
    constraints: ['Timestamps arrive non-decreasingly per client', 'Prune expired timestamps in O(1) amortized'],
    starterCode: `from collections import defaultdict, deque

class RateLimiter:
    def __init__(self, limit: int, window_sec: float) -> None:
        self.limit = limit
        self.window_sec = window_sec
        self.logs: dict[str, deque[float]] = defaultdict(deque)

    def allow_request(self, client_id: str, timestamp: float) -> bool:
        pass # TODO`,
    testCases: [
      { id: 'tc-1', input: 'limit=2, window=10, calls at t=1,5,8', expectedOutput: '[True, True, False]' },
      { id: 'tc-2', input: 'limit=2, window=10, calls at t=1,5,12', expectedOutput: '[True, True, True]' },
    ],
    hints: ['Pop timestamps from the left while q[0] <= timestamp - self.window_sec.'],
    editorial:
      'Each timestamp enters and leaves the client deque at most once, guaranteeing O(1) amortized runtime per API request.',
    referenceSolution: `from collections import defaultdict, deque

class RateLimiter:
    def __init__(self, limit: int, window_sec: float) -> None:
        self.limit = limit
        self.window_sec = window_sec
        self.logs: dict[str, deque[float]] = defaultdict(deque)

    def allow_request(self, client_id: str, timestamp: float) -> bool:
        q = self.logs[client_id]
        cutoff = timestamp - self.window_sec
        while q and q[0] <= cutoff:
            q.popleft()
        if len(q) >= self.limit:
            return False
        q.append(timestamp)
        return True`,
  },
  {
    id: 'ch-dijkstra-grid',
    slug: 'dijkstra-weighted-graph',
    title: 'Shortest Path with Dijkstra',
    difficulty: 'Hard',
    topic: 'Graphs & Heuristics',
    acceptanceRate: 39,
    description:
      'Compute minimum-cost paths from `source` to all reachable nodes in a non-negative weighted adjacency list using `heapq`.',
    examples: [
      { input: 'graph={"A": [("B", 2), ("C", 5)], "B": [("C", 1)]}, source="A"', output: '{"A": 0, "B": 2, "C": 3}' },
    ],
    constraints: ['Edge weights >= 0', 'O((V + E) log V) time'],
    starterCode: `import heapq

def shortest_paths(graph: dict[str, list[tuple[str, int]]], source: str) -> dict[str, int]:
    pass # TODO`,
    testCases: [
      { id: 'tc-1', input: 'A->B(2), A->C(5), B->C(1)', expectedOutput: "{'A': 0, 'B': 2, 'C': 3}" },
    ],
    hints: ['Skip stale heap entries whenever popped_dist > dist[node].'],
    editorial:
      'Because Python heapq lacks decrease-key, pushing updated tuples and skipping outdated entries keeps the algorithm clean and O(E log V).',
    referenceSolution: `import heapq

def shortest_paths(graph: dict[str, list[tuple[str, int]]], source: str) -> dict[str, int]:
    dist: dict[str, int] = {source: 0}
    pq: list[tuple[int, str]] = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue
        for v, w in graph.get(u, []):
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return dist`,
  },
  {
    id: 'ch-matrix-convolution',
    slug: 'vectorized-2d-convolution',
    title: '2D Stride Window Convolution',
    difficulty: 'Expert',
    topic: 'Scientific Computing',
    acceptanceRate: 28,
    description:
      'Compute a valid 2D discrete cross-correlation between a 2D matrix and a 3x3 kernel without explicit Python nested pixel loops.',
    examples: [
      { input: '4x4 matrix with 3x3 Sobel kernel', output: '2x2 edge response matrix' },
    ],
    constraints: ['Avoid Python triple nested loops for large grids', 'Support arbitrary float64 inputs'],
    starterCode: `def convolve_valid_3x3(grid: list[list[float]], kernel: list[list[float]]) -> list[list[float]]:
    pass # TODO`,
    testCases: [
      { id: 'tc-1', input: '4x4 ones, 3x3 identity-sum kernel', expectedOutput: '[[9.0, 9.0], [9.0, 9.0]]' },
    ],
    hints: ['In NumPy, sliding_window_view(grid, (3, 3)) paired with np.einsum("ijab,ab->ij", windows, kernel) executes in C.'],
    editorial:
      'Using numpy.lib.stride_tricks.sliding_window_view creates a zero-copy 4D view over 2D patches so tensor contraction runs vectorized.',
    referenceSolution: `def convolve_valid_3x3(grid: list[list[float]], kernel: list[list[float]]) -> list[list[float]]:
    rows, cols = len(grid), len(grid[0])
    out = []
    for r in range(rows - 2):
        row_vals = []
        for c in range(cols - 2):
            acc = sum(grid[r + dr][c + dc] * kernel[dr][dc] for dr in range(3) for dc in range(3))
            row_vals.append(acc)
        out.append(row_vals)
    return out`,
  },
  {
    id: 'ch-async-scheduler',
    slug: 'async-semaphore-pool',
    title: 'Bounded Async Worker Pool',
    difficulty: 'Hard',
    topic: 'Asyncio & Concurrency',
    acceptanceRate: 41,
    description:
      'Given an iterable of async tasks and `max_concurrency`, execute all tasks while guaranteeing at most `max_concurrency` run simultaneously.',
    examples: [
      { input: '10 tasks, max_concurrency = 3', output: 'All 10 results in original order' },
    ],
    constraints: ['Preserve input order in returned list', 'Handle asyncio.Semaphore cleanly'],
    starterCode: `import asyncio

async def run_bounded(coro_fns, max_concurrency: int):
    pass # TODO`,
    testCases: [
      { id: 'tc-1', input: '5 jobs, max_concurrency=2', expectedOutput: '[0, 1, 2, 3, 4]' },
    ],
    hints: ['Wrap each task with `async with sem: return await fn()`.'],
    editorial:
      'Combining asyncio.Semaphore with asyncio.TaskGroup enforces strict backpressure while preserving input ordering.',
    referenceSolution: `import asyncio

async def run_bounded(coro_fns, max_concurrency: int):
    sem = asyncio.Semaphore(max_concurrency)
    async def run_one(fn):
        async with sem:
            return await fn()
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(run_one(fn)) for fn in coro_fns]
    return [t.result() for t in tasks]`,
  },
];

export const QUIZ_SETS: QuizSet[] = [
  {
    id: 'quiz-core-semantics',
    title: 'Python Object Model & Semantics',
    topic: 'Core Language',
    difficulty: 'Beginner',
    durationMinutes: 10,
    questions: [
      {
        id: 'q-1',
        prompt: 'What is the difference between `==` and `is` in Python?',
        options: [
          '`==` compares value equality; `is` compares object identity (memory address)',
          'They are identical for all types',
          '`is` compares strings faster than `==`',
          '`==` only works on numbers',
        ],
        correctIndex: 0,
        explanation: '`==` calls __eq__, whereas `is` checks `id(a) == id(b)`.',
      },
      {
        id: 'q-2',
        prompt: 'Which expression creates a single-element tuple?',
        options: ['(42)', '(42,)', '[42]', 'tuple(42)'],
        correctIndex: 1,
        explanation: 'A trailing comma defines a 1-tuple; `(42)` is just parenthesized integer 42.',
      },
      {
        id: 'q-3',
        prompt: 'What does `list("abc")` return?',
        options: ['["abc"]', "['a', 'b', 'c']", 'TypeError', '["a,b,c"]'],
        correctIndex: 1,
        explanation: 'Strings are iterable sequences of 1-character strings.',
      },
    ],
  },
  {
    id: 'quiz-internals',
    title: 'CPython Internals, Memory & GIL',
    topic: 'Python Internals',
    difficulty: 'Advanced',
    durationMinutes: 12,
    questions: [
      {
        id: 'q-int-1',
        prompt: 'What is CPython’s primary memory reclamation mechanism?',
        options: [
          'Mark-and-sweep only',
          'Reference counting supplemented by a generational cyclic garbage collector',
          'Manual malloc/free by the developer',
          'Stop-the-world JVM compaction',
        ],
        correctIndex: 1,
        explanation: 'CPython frees objects immediately when refcount reaches 0, and runs generational GC to collect reference cycles.',
      },
      {
        id: 'q-int-2',
        prompt: 'Which standard library module disassembles Python functions into bytecode instructions?',
        options: ['ast', 'inspect', 'dis', 'sys'],
        correctIndex: 2,
        explanation: '`dis.dis(fn)` prints human-readable CPython bytecode opcodes.',
      },
    ],
  },
];

export const ASSESSMENT_TRACKS: AssessmentTrack[] = [
  {
    id: 'assess-backend',
    title: 'Backend Python & API Readiness',
    roleAlignment: 'Backend Software Engineer (FastAPI / Async / Typing)',
    questionCount: 25,
    durationMinutes: 35,
    passingScore: 75,
    topics: ['Asyncio', 'Pydantic Validation', 'Testing with Pytest', 'SQLAlchemy Transactions'],
    sampleQuestions: [
      {
        id: 'as-1',
        prompt: 'Why use `yield` inside a FastAPI dependency?',
        options: [
          'To run setup before the route and guaranteed teardown (e.g. closing DB sessions) afterward',
          'To return streaming video frames only',
          'To disable OpenAPI schema generation',
          'To convert sync routes into multiprocessing',
        ],
        correctIndex: 0,
        explanation: 'Yield dependencies act as per-request context managers.',
      },
      {
        id: 'as-2',
        prompt: 'Which type hint expresses a mapping from string keys to integer values?',
        options: ['dict[str, int]', 'list[str, int]', 'tuple[str, int]', 'set[str, int]'],
        correctIndex: 0,
        explanation: 'Modern Python 3.9+ supports built-in generic `dict[str, int]`.',
      },
    ],
  },
  {
    id: 'assess-sci',
    title: 'Scientific & Data Engineering Evaluation',
    roleAlignment: 'Research Computing / Data Scientist',
    questionCount: 20,
    durationMinutes: 30,
    passingScore: 75,
    topics: ['NumPy Broadcasting', 'Pandas Grouping', 'Numerical Stability', 'Reproducible Seeds'],
    sampleQuestions: [
      {
        id: 'as-s1',
        prompt: 'Which NumPy operation returns a view rather than copying array memory?',
        options: ['Basic slicing like `arr[1:5]`', 'Fancy integer indexing `arr[[0, 2, 4]]`', 'Boolean mask indexing', 'arr.copy()'],
        correctIndex: 0,
        explanation: 'Basic slicing computes new strides over the same memory buffer.',
      },
    ],
  },
];

export const PLAYGROUND_EXAMPLES: PlaygroundExample[] = [
  {
    id: 'ex-hello-basics',
    title: 'Python Basics & Comprehensions',
    category: 'Fundamentals',
    description: 'Variables, f-strings, range loops, and built-in aggregation functions.',
    files: [
      {
        id: 'f-main',
        name: 'main.py',
        content: `# PythonVerse Interactive Preview
project = "PythonVerse"
release = 3.12

scores = [84, 91, 78, 96, 89]
print(f"Welcome to {project} (Python {release})")
print("Total samples:", len(scores))
print("Peak score:", max(scores))

for idx in range(1, 4):
    print("Checkpoint", idx, "-> squared:", idx * idx)`,
      },
      {
        id: 'f-utils',
        name: 'helpers.py',
        content: `def normalize(val: float, ceiling: float) -> float:
    return round(val / ceiling, 4)`,
      },
    ],
    simulatedOutput: `Welcome to PythonVerse (Python 3.12)
Total samples: 5
Peak score: 96
Checkpoint 1 -> squared: 1
Checkpoint 2 -> squared: 4
Checkpoint 3 -> squared: 9`,
  },
  {
    id: 'ex-numpy-orbit',
    title: 'NumPy Orbital Mechanics',
    category: 'Scientific Python',
    description: 'Vectorized orbital velocity computation across LEO and GEO altitudes.',
    files: [
      {
        id: 'f-orbit',
        name: 'orbital_sim.py',
        content: `import numpy as np

# Gravitational constant & Earth mass
G = 6.67430e-11
M_EARTH = 5.972e24

radii_m = np.array([6.771e6, 2.020e7, 4.2164e7])
velocities = np.sqrt(G * M_EARTH / radii_m)

for name, v in zip(["ISS (LEO)", "GPS (MEO)", "Geostationary"], velocities):
    print(f"{name:<15} -> {v:,.1f} m/s")`,
      },
    ],
    simulatedNote: 'Uses NumPy C-extension preset preview in browser simulation.',
    simulatedOutput: `ISS (LEO)       -> 7,672.6 m/s
GPS (MEO)       -> 3,873.4 m/s
Geostationary   -> 3,074.7 m/s`,
  },
  {
    id: 'ex-fastapi-endpoint',
    title: 'FastAPI Typed Service',
    category: 'Web & APIs',
    description: 'Pydantic v2 schema validation paired with an async FastAPI route.',
    files: [
      {
        id: 'f-api',
        name: 'app.py',
        content: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="PythonVerse API")

class TelemetrySample(BaseModel):
    sensor_id: str
    celsius: float

@app.post("/ingest")
async def ingest(sample: TelemetrySample):
    kelvin = round(sample.celsius + 273.15, 2)
    print(f"Accepted {sample.sensor_id}: {kelvin} K")
    return {"sensor": sample.sensor_id, "kelvin": kelvin}`,
      },
    ],
    simulatedNote: 'Uses FastAPI/Pydantic preset preview in browser simulation.',
    simulatedOutput: `INFO:     FastAPI schema validated (TelemetrySample)
Accepted probe-04: 295.45 K
{"sensor": "probe-04", "kelvin": 295.45}`,
  },
  {
    id: 'ex-pytorch-grad',
    title: 'PyTorch Autograd Step',
    category: 'AI & ML',
    description: 'Single-step gradient descent verification on a quadratic loss.',
    files: [
      {
        id: 'f-torch',
        name: 'train_step.py',
        content: `import torch

w = torch.tensor([2.5], requires_grad=True)
target = 10.0
loss = (w * 3.0 - target) ** 2
loss.backward()

print("Loss:", round(loss.item(), 3))
print("Gradient dL/dw:", round(w.grad.item(), 3))`,
      },
    ],
    simulatedNote: 'Uses PyTorch tensor preset preview in browser simulation.',
    simulatedOutput: `Loss: 6.25
Gradient dL/dw: -15.0`,
  },
];
