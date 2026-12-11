import { LearningPathDefinition, LearningTrack } from '../types/pythonverse';

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'track-fundamentals',
    code: 'A',
    slug: 'python-fundamentals',
    route: '/learn/python-fundamentals',
    title: 'Python Fundamentals',
    category: 'Core Language',
    difficulty: 'Beginner',
    durationHours: 18,
    prerequisites: ['No prior programming experience required'],
    description:
      'Build rock-solid fluency in Python syntax, object references, numbers and boolean logic, control flow, functions, collections, exception handling, file I/O, and modular script organization.',
    objectives: [
      'Understand Python variables as object references rather than fixed memory boxes',
      'Reason accurately about integer, IEEE-754 float, boolean, and string operations',
      'Write expressive conditionals, loops, comprehensions, and well-typed functions',
      'Choose effectively between lists, tuples, dictionaries, and sets',
      'Handle exceptions defensively, manage files with context managers, and structure multi-module scripts',
    ],
    practiceChallengeIds: ['ch-two-sum-pairs', 'ch-word-frequency'],
    projectIds: ['proj-calculator', 'proj-todo-cli', 'proj-guessing-game', 'proj-quiz-app'],
    defaultProgressPercent: 60,
    modules: [
      {
        id: 'mod-f1',
        title: 'Module 1: Values, Objects & Expressions',
        summary: 'How Python represents names, numbers, booleans, and text sequences in memory.',
        lessons: [
          {
            id: 'les-f1-1',
            slug: 'variables-objects-typing',
            moduleId: 'mod-f1',
            title: 'Variables, Objects & Dynamic Typing',
            durationMinutes: 15,
            summary:
              'Learn why variables in Python are labels bound to typed heap objects, and how mutability differs from name rebinding.',
            objectives: [
              'Distinguish variable names (references) from underlying heap objects',
              'Inspect runtime types and object identities with type() and id()',
              'Use PEP 8 snake_case naming and PEP 484 type annotations clearly',
            ],
            sections: [
              {
                heading: 'Names point to objects',
                body: [
                  'In languages like C, a variable is a fixed-size memory slot holding raw bytes. In Python, every value—even the integer 42—is a full object allocated on the heap with a type pointer and reference count.',
                  'When you write sample_count = 42, Python binds the name sample_count to an int object. Reassigning sample_count = 99 simply moves the label to a different object without overwriting 42 in place.',
                ],
                codeExample: {
                  title: 'object_binding.py',
                  language: 'python',
                  code: `sample_count: int = 42
print(type(sample_count), id(sample_count))

alias = sample_count
print("Same object?", alias is sample_count)

sample_count = 99
print("alias stays:", alias, "| sample_count:", sample_count)`,
                  output: `<class 'int'> 140712483921480
Same object? True
alias stays: 42 | sample_count: 99`,
                },
              },
              {
                heading: 'Strong vs. dynamic typing',
                body: [
                  'Python is dynamically typed (types live on objects, not variable declarations) AND strongly typed (Python refuses to silently coerce "5" + 3 into 8 or "53").',
                  'Use explicit conversion constructors—int(), float(), str(), bool()—whenever crossing type boundaries such as reading CLI arguments or parsing CSV rows.',
                ],
                codeExample: {
                  title: 'explicit_conversions.py',
                  language: 'python',
                  code: `raw_port = "8080"
port_number = int(raw_port)
timeout_sec = float("2.5")

print(f"Listening on port {port_number} (timeout={timeout_sec}s)")`,
                  output: `Listening on port 8080 (timeout=2.5s)`,
                },
              },
            ],
            visualExplanation: {
              title: 'Python Name-to-Object Reference Model',
              kind: 'memory-model',
              caption: 'Multiple names can reference the same object; rebinding one name does not mutate an immutable int.',
              nodes: [
                { label: 'Name: alias', detail: 'Points to 0x7f10', accent: 'blue' },
                { label: 'PyObject (int)', detail: 'value = 42 · refcount = 1', accent: 'yellow' },
                { label: 'Name: sample_count', detail: 'Rebound to 0x7f48 (99)', accent: 'neutral' },
              ],
            },
            exercise: {
              prompt:
                'Create variables `language = "Python"` and `version = 3.12`, then print an f-string producing `Python 3.12`.',
              starterCode: `language = "Python"
version = 3.12
# Print "Python 3.12" using an f-string
`,
              expectedOutputSnippet: 'Python 3.12',
              solutionCode: `language = "Python"
version = 3.12
print(f"{language} {version}")`,
              hint: 'Use print(f"{language} {version}") to interpolate both variables.',
            },
            knowledgeCheck: {
              id: 'kc-f1-1',
              prompt: 'After executing `a = [1, 2]; b = a; b.append(3)`, what is the value of `a`?',
              options: [
                '[1, 2]',
                '[1, 2, 3]',
                'TypeError: list cannot be aliased',
                'None',
              ],
              correctIndex: 1,
              explanation:
                'Both `a` and `b` reference the exact same mutable list object, so mutating via `b.append(3)` is visible through `a`.',
            },
          },
          {
            id: 'les-f1-3',
            slug: 'numbers-booleans-operators',
            moduleId: 'mod-f1',
            title: 'Numbers, Arithmetic Precision & Boolean Logic',
            durationMinutes: 16,
            summary:
              'Master arbitrary-precision integers, floor vs. true division, floating-point representation limits, and short-circuit boolean expressions.',
            objectives: [
              'Contrast true division (/), floor division (//), modulo (%), and exponentiation (**)',
              'Recognize IEEE-754 binary float rounding artifacts and when to reach for decimal.Decimal',
              'Use chained comparisons (0 <= x < 100) and short-circuit logical operators (and, or, not)',
            ],
            sections: [
              {
                heading: 'Numeric types and division operators',
                body: [
                  'Python integers (`int`) have arbitrary precision—they grow automatically beyond 64 bits without integer overflow. By contrast, `float` wraps IEEE-754 double-precision 64-bit hardware numbers.',
                  'Single slash `/` always performs floating-point true division (`5 / 2 == 2.5`), while double slash `//` performs floor division toward negative infinity (`7 // 2 == 3`, `-7 // 2 == -4`).',
                ],
                codeExample: {
                  title: 'numeric_ops.py',
                  language: 'python',
                  code: `total_items = 17
page_size = 5

full_pages = total_items // page_size
remainder = total_items % page_size
exact_ratio = total_items / page_size

print(f"Pages: {full_pages}, leftover: {remainder}, ratio: {exact_ratio}")
print("2**10 =", 2 ** 10)`,
                  output: `Pages: 3, leftover: 2, ratio: 3.4
2**10 = 1024`,
                },
              },
              {
                heading: 'Chained comparisons and equality vs. identity',
                body: [
                  'Python lets you write mathematical chained comparisons such as `0 <= score <= 100`, which evaluates `score` once and short-circuits if the left test fails.',
                  'Always use `==` to compare values (`x == 1000`) and reserve `is` strictly for identity checks against singletons like `None`, `True`, or `False` (`if value is None:`).',
                ],
                codeExample: {
                  title: 'comparisons_and_none.py',
                  language: 'python',
                  code: `temperature_c = 22.5
in_operating_range = 15.0 <= temperature_c <= 30.0
sensor_reading = None

print("In range:", in_operating_range)
print("Missing reading:", sensor_reading is None)`,
                  output: `In range: True
Missing reading: True`,
                },
              },
            ],
            exercise: {
              prompt:
                'Compute the integer floor quotient and remainder of `47` divided by `6`, then print `Quotient: 7 Remainder: 5`.',
              starterCode: `total = 47
divisor = 6
# Calculate quotient with // and remainder with %
quotient = 0
remainder = 0
print(f"Quotient: {quotient} Remainder: {remainder}")`,
              expectedOutputSnippet: 'Quotient: 7 Remainder: 5',
              solutionCode: `total = 47
divisor = 6
quotient = total // divisor
remainder = total % divisor
print(f"Quotient: {quotient} Remainder: {remainder}")`,
              hint: 'Replace 0 with total // divisor and total % divisor.',
            },
            knowledgeCheck: {
              id: 'kc-f1-3',
              prompt: 'Which comparison is considered idiomatic Python when checking whether `result` is unset (`None`)?',
              options: [
                'if result == None:',
                'if result is None:',
                'if type(result) == None:',
                'if not len(result):',
              ],
              correctIndex: 1,
              explanation: 'None is a unique singleton object in Python; PEP 8 specifies `is None` / `is not None` for clarity and safety.',
            },
          },
          {
            id: 'les-f1-2',
            slug: 'strings-fstrings-slicing',
            moduleId: 'mod-f1',
            title: 'Strings, Slicing & Formatted Output',
            durationMinutes: 15,
            summary: 'Master immutable Unicode text sequences, half-open slicing, string methods, and modern f-string specifiers.',
            objectives: [
              'Slice strings with [start:stop:step] notation without off-by-one errors',
              'Use f-string format specifiers for alignment, thousands separators, and precision',
              'Transform immutable strings cleanly using strip(), split(), replace(), and join()',
            ],
            sections: [
              {
                heading: 'Immutable sequences and slicing mechanics',
                body: [
                  'Strings (`str`) are immutable sequences of Unicode code points. Methods like `.strip()` or `.upper()` always return a new string rather than modifying characters in place.',
                  'Slicing `[start:stop:step]` is half-open: it includes `start` and excludes `stop`. Negative indices count backward from the end of the sequence.',
                ],
                codeExample: {
                  title: 'slicing_demo.py',
                  language: 'python',
                  code: `code = "PYTHON-3.12"
print(code[:6])
print(code[-4:])
print(code[::-1])`,
                  output: `PYTHON
3.12
21.3-NOHTYP`,
                },
              },
              {
                heading: 'Precision formatting with f-strings',
                body: [
                  'F-strings evaluate expressions inside `{...}` and accept a format specification mini-language after a colon—making numeric reports, percentages, and aligned columns effortless.',
                ],
                codeExample: {
                  title: 'fstring_specs.py',
                  language: 'python',
                  code: `pi_approx = 3.14159265
ratio = 0.874
print(f"pi = {pi_approx:.4f}")
print(f"accuracy = {ratio:.1%}")`,
                  output: `pi = 3.1416
accuracy = 87.4%`,
                },
              },
            ],
            exercise: {
              prompt: 'Given `text = "  pythonverse  "`, strip surrounding whitespace, capitalize the word, and print `Pythonverse`.',
              starterCode: `text = "  pythonverse  "
cleaned = text.strip()
# Chain .capitalize() on cleaned and print it
print(cleaned)`,
              expectedOutputSnippet: 'Pythonverse',
              solutionCode: `text = "  pythonverse  "
cleaned = text.strip().capitalize()
print(cleaned)`,
              hint: 'Change text.strip() to text.strip().capitalize() before printing.',
            },
            knowledgeCheck: {
              id: 'kc-f1-2',
              prompt: 'What does `"abcdef"[1:4]` evaluate to in Python?',
              options: ['"abcd"', '"bcd"', '"bcde"', '"cde"'],
              correctIndex: 1,
              explanation: 'Index 1 is "b" and stop index 4 ("e") is excluded, giving "bcd".',
            },
          },
        ],
      },
      {
        id: 'mod-f2',
        title: 'Module 2: Control Flow, Functions & Error Handling',
        summary: 'Conditionals, structural iteration, functions, LEGB scope, and defensive exception handling.',
        lessons: [
          {
            id: 'les-f2-1',
            slug: 'conditionals-and-loops',
            moduleId: 'mod-f2',
            title: 'Conditionals, Truthiness & Iteration Patterns',
            durationMinutes: 18,
            summary: 'Write clear branching logic and idiomatic loops using truthiness rules, range(), enumerate(), and zip().',
            objectives: [
              'Apply Python truthiness rules cleanly in if/elif/else chains',
              'Iterate with enumerate() and zip() instead of manual index counters',
              'Control loop execution with break, continue, and guard clauses',
            ],
            sections: [
              {
                heading: 'Truthiness and clean branching',
                body: [
                  'Python treats empty collections (`[]`, `{}`, `""`, `set()`), numeric zero (`0`, `0.0`), and `None` as falsy; all non-empty containers and non-zero numbers are truthy.',
                  'Prefer direct checks such as `if items:` rather than `if len(items) > 0:` when checking whether a collection has elements.',
                ],
                codeExample: {
                  title: 'guard_clauses.py',
                  language: 'python',
                  code: `queue = ["task-a", "task-b"]
if not queue:
    print("Queue is empty")
elif len(queue) == 1:
    print("Processing final item")
else:
    print(f"Processing {len(queue)} pending items")`,
                  output: `Processing 2 pending items`,
                },
              },
              {
                heading: 'Idiomatic iteration over sequences',
                body: [
                  'Rather than manually tracking `i = 0` or writing `for i in range(len(items)):`, iterate directly over elements—or pair indices with values using `enumerate(items, start=1)`.',
                ],
                codeExample: {
                  title: 'idiomatic_loops.py',
                  language: 'python',
                  code: `metrics = [92, 88, 95]
for idx, score in enumerate(metrics, start=1):
    print(f"Run #{idx}: {score}")`,
                  output: `Run #1: 92
Run #2: 88
Run #3: 95`,
                },
              },
            ],
            visualExplanation: {
              title: 'Iterator Protocol Step-by-Step',
              kind: 'execution-flow',
              caption: 'A Python for-loop calls iter() once, then next() repeatedly until StopIteration is raised.',
              nodes: [
                { label: 'iter(iterable)', detail: 'Creates iterator object', accent: 'blue' },
                { label: 'next(iterator)', detail: 'Yields next element', accent: 'yellow' },
                { label: 'StopIteration', detail: 'Exits loop cleanly', accent: 'neutral' },
              ],
            },
            exercise: {
              prompt: 'Loop over `range(1, 5)` and print each square (`1`, `4`, `9`, `16`) using `n * n`.',
              starterCode: `for n in range(1, 5):
    # Replace pass with print(n * n)
    pass`,
              expectedOutputSnippet: '16',
              solutionCode: `for n in range(1, 5):
    print(n * n)`,
              hint: 'Replace pass with print(n * n) indented inside the loop.',
            },
            knowledgeCheck: {
              id: 'kc-f2-1',
              prompt: 'Which of the following values is considered truthy in Python?',
              options: ['[]', '""', '[0]', '0'],
              correctIndex: 2,
              explanation: 'Empty containers ([], "") and zero (0) are falsy; a non-empty list [0] is truthy.',
            },
          },
          {
            id: 'les-f2-2',
            slug: 'functions-scope-type-hints',
            moduleId: 'mod-f2',
            title: 'Functions, LEGB Scope & Safe Default Arguments',
            durationMinutes: 20,
            summary: 'Design pure, well-documented functions, understand LEGB name lookup, and avoid the mutable default argument pitfall.',
            objectives: [
              'Define functions with positional, keyword, and typed default parameters',
              'Avoid shared mutable default arguments using None sentinels',
              'Trace variable lookup across Local, Enclosing, Global, and Built-in (LEGB) scopes',
            ],
            sections: [
              {
                heading: 'Why mutable default arguments bite',
                body: [
                  'Default parameter expressions are evaluated once when `def` executes—not on every call. Writing `tags: list[str] = []` binds one shared list object across all calls.',
                  'Always use `tags: list[str] | None = None` and allocate a fresh list inside the function body when `tags is None`.',
                ],
                codeExample: {
                  title: 'safe_defaults.py',
                  language: 'python',
                  code: `def append_tag(tag: str, tags: list[str] | None = None) -> list[str]:
    if tags is None:
        tags = []
    tags.append(tag)
    return tags

print(append_tag("numpy"))
print(append_tag("scipy"))`,
                  output: `['numpy']
['scipy']`,
                },
              },
              {
                heading: 'LEGB scope resolution',
                body: [
                  'Whenever Python reads an unqualified name inside a function, it searches Local -> Enclosing (nested functions) -> Global (module namespace) -> Built-in (`len`, `print`, `sum`). Returning new values rather than mutating globals keeps functions testable.',
                ],
                codeExample: {
                  title: 'legb_example.py',
                  language: 'python',
                  code: `TAX_RATE = 0.08  # Global module constant

def total_with_tax(subtotal: float) -> float:
    tax = subtotal * TAX_RATE  # Local variable reads Global TAX_RATE
    return round(subtotal + tax, 2)

print(total_with_tax(50.0))`,
                  output: `54.0`,
                },
              },
            ],
            visualExplanation: {
              title: 'LEGB Namespace Lookup Order',
              kind: 'call-stack',
              caption: 'Python resolves bare identifiers from innermost Local frame outward to Built-ins.',
              nodes: [
                { label: 'L · Local / E · Enclosing', detail: 'Function parameters & closure vars', accent: 'blue' },
                { label: 'G · Module Global', detail: 'Top-level module definitions', accent: 'yellow' },
                { label: 'B · Built-ins', detail: 'len(), range(), ValueError', accent: 'neutral' },
              ],
            },
            exercise: {
              prompt: 'Complete `celsius_to_fahrenheit(c)` to return `(c * 9 / 5) + 32` and print `celsius_to_fahrenheit(25)` (`77`).',
              starterCode: `def celsius_to_fahrenheit(c: float) -> float:
    return 0

print(celsius_to_fahrenheit(25))`,
              expectedOutputSnippet: '77',
              solutionCode: `def celsius_to_fahrenheit(c: float) -> float:
    return (c * 9 / 5) + 32

print(celsius_to_fahrenheit(25))`,
              hint: 'Return (c * 9 / 5) + 32 inside the function.',
            },
            knowledgeCheck: {
              id: 'kc-f2-2',
              prompt: 'When is a Python function default argument expression evaluated?',
              options: [
                'Every time the function is called',
                'Once at function definition time',
                'Only when the caller omits the argument',
                'At garbage collection time',
              ],
              correctIndex: 1,
              explanation: 'Python evaluates default argument expressions once when the `def` statement runs.',
            },
          },
          {
            id: 'les-f2-3',
            slug: 'errors-exceptions-debugging',
            moduleId: 'mod-f2',
            title: 'Exceptions, Tracebacks & Defensive Debugging',
            durationMinutes: 18,
            summary: 'Read Python 3.12 tracebacks bottom-up, catch specific exception types with try/except/else/finally, and raise clear errors.',
            objectives: [
              'Read CPython tracebacks from the final exception line upward to the failing frame',
              'Use try / except / else / finally without swallowing unexpected bugs via bare except:',
              'Raise descriptive ValueError or TypeError exceptions at invalid function boundaries',
            ],
            sections: [
              {
                heading: 'Specific exception handling with try / except / else / finally',
                body: [
                  'Never write bare `except:`—that catches `KeyboardInterrupt` and hides real bugs. Catch the narrowest expected exception such as `ValueError` or `ZeroDivisionError`.',
                  'Put code that only runs when no exception occurred inside `else:`, and put guaranteed cleanup inside `finally:`.',
                ],
                codeExample: {
                  title: 'safe_parse.py',
                  language: 'python',
                  code: `def parse_positive_int(raw: str) -> int:
    try:
        value = int(raw.strip())
    except ValueError as err:
        raise ValueError(f"Expected integer, got {raw!r}") from err
    if value <= 0:
        raise ValueError("Value must be strictly positive")
    return value

print(parse_positive_int(" 42 "))`,
                  output: `42`,
                },
              },
              {
                heading: 'Reading tracebacks and debugging habits',
                body: [
                  'When Python fails, start at the very bottom line of the traceback for the exception class and message, then inspect the closest frame in your own code. Use `breakpoint()` (PEP 553) or targeted `print(f"{var=}")` debug expressions to verify assumptions fast.',
                ],
                codeExample: {
                  title: 'debug_fstring.py',
                  language: 'python',
                  code: `batch_size = 32
learning_rate = 0.001
print(f"{batch_size=}, {learning_rate=}")`,
                  output: `batch_size=32, learning_rate=0.001`,
                },
              },
            ],
            exercise: {
              prompt: 'Print a self-documenting debug output for `status_code = 200` so the output contains `status_code=200`.',
              starterCode: `status_code = 200
# Print "status_code=200"
print("status_code=0")`,
              expectedOutputSnippet: 'status_code=200',
              solutionCode: `status_code = 200
print(f"status_code={status_code}")`,
              hint: 'Interpolate status_code inside print(f"status_code={status_code}").',
            },
            knowledgeCheck: {
              id: 'kc-f2-3',
              prompt: 'In a `try / except / else / finally` block, when does the `else` branch execute?',
              options: [
                'Only when an exception was raised and caught',
                'Only when the `try` block completed without raising an exception',
                'Always, even after a `return` statement',
                'Only if `finally` is omitted',
              ],
              correctIndex: 1,
              explanation: 'The `else` clause runs strictly when the `try` body succeeds with no exceptions, keeping the guarded `try` scope minimal.',
            },
          },
        ],
      },
      {
        id: 'mod-f3',
        title: 'Module 3: Core Data Structures & Comprehensions',
        summary: 'Lists, tuples, sequence unpacking, dictionaries, sets, and declarative comprehensions.',
        lessons: [
          {
            id: 'les-f3-1',
            slug: 'collections-and-comprehensions',
            moduleId: 'mod-f3',
            title: 'Lists, Tuples & Comprehensions',
            durationMinutes: 20,
            summary: 'Use ordered lists for homogeneous mutable collections, tuples for fixed records, and comprehensions for concise transformations.',
            objectives: [
              'Choose between mutable list and immutable tuple intentionally',
              'Use sequence unpacking (`first, *rest = items`) cleanly',
              'Transform and filter sequences with readable list comprehensions',
            ],
            sections: [
              {
                heading: 'Lists vs. tuples and structural unpacking',
                body: [
                  'By convention in Python, lists hold variable-length sequences of uniform items (`scores: list[int]`), while tuples represent fixed-structure heterogeneous records (`point = (x, y)`).',
                  'Tuples also unpack effortlessly into named variables without indexing with `[0]` or `[1]`.',
                ],
                codeExample: {
                  title: 'unpacking_and_lists.py',
                  language: 'python',
                  code: `record = ("Earth", 6371, "Rocky")
planet, radius_km, kind = record
print(f"{planet} ({kind}): r={radius_km} km")

nums = [1, 2, 3, 4]
squares = [n * n for n in nums if n % 2 == 0]
print("Even squares:", squares)`,
                  output: `Earth (Rocky): r=6371 km
Even squares: [4, 16]`,
                },
              },
            ],
            exercise: {
              prompt: 'Use a list comprehension `[n * 2 for n in nums]` on `nums = [1, 2, 3, 4]` and print `sum(doubled)` (`20`).',
              starterCode: `nums = [1, 2, 3, 4]
doubled = [n for n in nums]
print(sum(doubled))`,
              expectedOutputSnippet: '20',
              solutionCode: `nums = [1, 2, 3, 4]
doubled = [n * 2 for n in nums]
print(sum(doubled))`,
              hint: 'Change [n for n in nums] to [n * 2 for n in nums].',
            },
            knowledgeCheck: {
              id: 'kc-f3-1',
              prompt: 'Which expression creates a 1-element tuple in Python?',
              options: ['(99)', '[99]', '(99,)', 'tuple(99)'],
              correctIndex: 2,
              explanation: 'The trailing comma defines a tuple; `(99)` is simply an integer inside grouping parentheses.',
            },
          },
          {
            id: 'les-f3-2',
            slug: 'dicts-sets-hashing',
            moduleId: 'mod-f3',
            title: 'Dictionaries, Sets & Hash-Table Lookups',
            durationMinutes: 20,
            summary: 'Leverage O(1) average-time key lookup, safe `.get()` defaults, set algebra, and hashability requirements.',
            objectives: [
              'Contrast O(1) hash lookups in dict/set with O(n) linear scans in list',
              'Access dictionary keys safely with .get(), .items(), and dict comprehensions',
              'Use sets for deduplication, membership checks, and union/intersection operations',
            ],
            sections: [
              {
                heading: 'Why hash tables scale effortlessly',
                body: [
                  'Checking `target in my_list` inspects elements one by one (`O(n)`). Dictionaries and sets hash keys into an open-addressed table, achieving `O(1)` average lookup regardless of whether the container holds 50 or 5,000,000 keys.',
                  'Because lookup depends on stable hashes, dictionary keys and set elements must be hashable (immutable types like `str`, `int`, `tuple` of immutables—never `list` or `dict`).',
                ],
                codeExample: {
                  title: 'hash_lookup.py',
                  language: 'python',
                  code: `words = ["python", "rust", "python", "julia"]
unique_lengths = {w: len(w) for w in words}
print(unique_lengths)

core_skills = {"syntax", "testing", "typing"}
data_skills = {"typing", "numpy", "pandas"}
print("Shared:", sorted(core_skills & data_skills))`,
                  output: `{'python': 6, 'rust': 4, 'julia': 5}
Shared: ['typing']`,
                },
              },
            ],
            visualExplanation: {
              title: 'Container Complexity Comparison',
              kind: 'array-layout',
              caption: 'Choose containers by their primary access pattern: indexed order vs. hash-based membership.',
              nodes: [
                { label: 'list · O(n) search', detail: 'Contiguous pointers · ordered, duplicates allowed', accent: 'neutral' },
                { label: 'dict · O(1) key lookup', detail: 'Insertion-ordered key -> value hash table', accent: 'blue' },
                { label: 'set · O(1) membership', detail: 'Unique hashable items · union / intersection', accent: 'yellow' },
              ],
            },
            exercise: {
              prompt: 'Given `tags = ["py", "api", "py", "ml", "api"]`, compute the unique count with `len(set(tags))` or count manually and print `3`.',
              starterCode: `unique_tags = ["py", "api", "ml"]
# Print the count of unique tags using len(unique_tags)
print(0)`,
              expectedOutputSnippet: '3',
              solutionCode: `unique_tags = ["py", "api", "ml"]
print(len(unique_tags))`,
              hint: 'Use print(len(unique_tags)).',
            },
            knowledgeCheck: {
              id: 'kc-f3-2',
              prompt: 'Which built-in type provides average O(1) membership testing (`x in container`)?',
              options: ['list', 'tuple', 'set', 'str'],
              correctIndex: 2,
              explanation: 'Sets (and dict keys) use hash tables, enabling O(1) average-time membership lookups.',
            },
          },
        ],
      },
      {
        id: 'mod-f4',
        title: 'Module 4: Files, Modules & Real-World Scripts',
        summary: 'Context-managed file I/O, JSON serialization, module imports, and entry-point structure.',
        lessons: [
          {
            id: 'les-f4-1',
            slug: 'files-context-managers-json',
            moduleId: 'mod-f4',
            title: 'File I/O, Context Managers & JSON Serialization',
            durationMinutes: 20,
            summary: 'Read and write UTF-8 files safely with `with open(...)` and `pathlib.Path`, and serialize structured data to JSON.',
            objectives: [
              'Always specify `encoding="utf-8"` and a `with` context manager when opening files',
              'Explain how context managers guarantee file descriptor closure even on exceptions',
              'Serialize and deserialize structured Python dictionaries/lists with `json`',
            ],
            sections: [
              {
                heading: 'Context managers guarantee cleanup',
                body: [
                  'Opening a file manually and calling `f.close()` risks leaking OS file descriptors if an exception interrupts execution before `close()` runs. The `with` statement runs `__enter__` on entry and guarantees `__exit__` closes the file automatically.',
                  'Always pass `encoding="utf-8"` explicitly so scripts behave identically across Linux, macOS, and Windows.',
                ],
                codeExample: {
                  title: 'json_config.py',
                  language: 'python',
                  code: `import json
from pathlib import Path

config = {"track": "python-fundamentals", "version": 3.12, "modules": 4}
serialized = json.dumps(config, indent=2)
print(serialized)

# Writing safely in real scripts:
# Path("config.json").write_text(serialized, encoding="utf-8")`,
                  output: `{
  "track": "python-fundamentals",
  "version": 3.12,
  "modules": 4
}`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the recommended UTF-8 encoding flag value (`utf-8`) inside a status string `File encoding: utf-8`.',
              starterCode: `encoding_name = "ascii"
print(f"File encoding: {encoding_name}")`,
              expectedOutputSnippet: 'File encoding: utf-8',
              solutionCode: `encoding_name = "utf-8"
print(f"File encoding: {encoding_name}")`,
              hint: 'Update encoding_name to "utf-8".',
            },
            knowledgeCheck: {
              id: 'kc-f4-1',
              prompt: 'Why should file I/O always use `with open(path, encoding="utf-8") as f:` instead of calling `f = open(path)` and `f.close()`?',
              options: [
                'Context managers automatically compress files into ZIP format',
                'The `with` block guarantees the file handle closes even if an exception occurs inside the block',
                '`open()` only works inside `with` statements in Python 3.12',
                'It runs file reads asynchronously in background threads',
              ],
              correctIndex: 1,
              explanation: 'Python calls `__exit__()` on the context manager whenever the `with` block exits normally or via an exception.',
            },
          },
          {
            id: 'les-f4-2',
            slug: 'modules-packages-script-structure',
            moduleId: 'mod-f4',
            title: 'Modules, Imports & Script Entry Points',
            durationMinutes: 18,
            summary: 'Split growing scripts into reusable modules, leverage the Python standard library, and guard execution with `if __name__ == "__main__":`.',
            objectives: [
              'Import standard library and sibling modules cleanly without wildcard imports',
              'Prevent side effects on import using `if __name__ == "__main__":`',
              'Isolate project dependencies per repository using `python -m venv`',
            ],
            sections: [
              {
                heading: 'Why `if __name__ == "__main__":` matters',
                body: [
                  'Every `.py` file can be run directly as a script OR imported as a module by tests and other files. When Python imports a file, `__name__` equals the module name (`"math_utils"`); when run directly, `__name__` equals `"__main__"`.',
                  'Wrapping your script entry point inside `if __name__ == "__main__": main()` lets unit tests import helper functions without accidentally running CLI loops or writing files.',
                ],
                codeExample: {
                  title: 'cli_entry.py',
                  language: 'python',
                  code: `import math

def circle_area(radius: float) -> float:
    return math.pi * (radius ** 2)

def main() -> None:
    print(f"Area (r=3): {circle_area(3.0):.2f}")

if __name__ == "__main__":
    main()`,
                  output: `Area (r=3): 28.27`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the special dunder string Python assigns to `__name__` when a file runs directly (`__main__`).',
              starterCode: `entry_name = "__module__"
print(entry_name)`,
              expectedOutputSnippet: '__main__',
              solutionCode: `entry_name = "__main__"
print(entry_name)`,
              hint: 'Set entry_name = "__main__".',
            },
            knowledgeCheck: {
              id: 'kc-f4-2',
              prompt: 'What is the value of `__name__` inside `helpers.py` when another script executes `import helpers`?',
              options: ['"__main__"', '"helpers"', '"__init__"', 'None'],
              correctIndex: 1,
              explanation: 'When imported, `__name__` is set to the module name (`"helpers"`), so code guarded by `if __name__ == "__main__":` is skipped.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-intermediate',
    code: 'B',
    slug: 'python-intermediate',
    route: '/learn/python-intermediate',
    title: 'Intermediate Python',
    category: 'Core Language',
    difficulty: 'Intermediate',
    durationHours: 22,
    prerequisites: ['Python Fundamentals'],
    description:
      'Transition from scripts to maintainable Python: OOP, dataclasses, iterators, generators, decorators, virtual environments, and pytest.',
    objectives: [
      'Model domain entities cleanly with dataclasses and protocols',
      'Stream large datasets lazily with generators and itertools',
      'Wrap cross-cutting behavior using decorators and context managers',
    ],
    practiceChallengeIds: ['ch-lru-cache', 'ch-rate-limiter'],
    projectIds: ['proj-expense-tracker', 'proj-rest-client'],
    defaultProgressPercent: 25,
    modules: [
      {
        id: 'mod-i1',
        title: 'Module 1: Object-Oriented Design & Dataclasses',
        summary: 'Classes, dunder protocols, dataclasses, and structural typing.',
        lessons: [
          {
            id: 'les-i1-1',
            slug: 'dataclasses-and-protocols',
            moduleId: 'mod-i1',
            title: 'Dataclasses, Dunder Methods & Protocols',
            durationMinutes: 22,
            summary: 'Eliminate boilerplate with @dataclass and leverage Python data model dunder methods.',
            objectives: [
              'Use @dataclass(frozen=True, slots=True) for compact immutable records',
              'Implement __repr__, __eq__, and __iter__ thoughtfully',
            ],
            sections: [
              {
                heading: 'Modern Python data containers',
                body: [
                  'Before writing manual __init__ and __repr__ boilerplate, reach for dataclasses. Adding slots=True reduces per-instance memory overhead by eliminating the per-object __dict__.',
                ],
                codeExample: {
                  title: 'vector_dataclass.py',
                  language: 'python',
                  code: `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Point3D:
    x: float
    y: float
    z: float = 0.0

p = Point3D(3.0, 4.0)
print(p)`,
                  output: `Point3D(x=3.0, y=4.0, z=0.0)`,
                },
              },
            ],
            exercise: {
              prompt: 'Define a variable `status = "frozen-dataclass"` and print `f"Model ready: {status}"`.',
              starterCode: `status = "frozen-dataclass"
print(f"Model ready: {status}")`,
              expectedOutputSnippet: 'Model ready: frozen-dataclass',
              solutionCode: `status = "frozen-dataclass"
print(f"Model ready: {status}")`,
              hint: 'Run the formatted print statement.',
            },
            knowledgeCheck: {
              id: 'kc-i1-1',
              prompt: 'What does `@dataclass(frozen=True)` guarantee?',
              options: [
                'Instances cannot be mutated by normal attribute assignment and can be hashable',
                'The class runs in Cython automatically',
                'Methods execute asynchronously',
                'Attributes become global constants',
              ],
              correctIndex: 0,
              explanation: 'Setting frozen=True raises FrozenInstanceError on attribute reassignment and generates __hash__.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-advanced',
    code: 'C',
    slug: 'advanced-python',
    route: '/learn/advanced-python',
    title: 'Advanced Python',
    category: 'Core Language',
    difficulty: 'Advanced',
    durationHours: 28,
    prerequisites: ['Intermediate Python'],
    description:
      'Master metaclasses, descriptors, asyncio structured concurrency, CPython internals, memory profiling, and zero-overhead typing.',
    objectives: [
      'Implement custom descriptors and context managers with __enter__/__exit__',
      'Build concurrent I/O pipelines using asyncio TaskGroup and semaphores',
      'Inspect bytecode with dis and optimize hot loops with profiling',
    ],
    practiceChallengeIds: ['ch-async-scheduler'],
    projectIds: ['proj-ml-classifier'],
    defaultProgressPercent: 10,
    modules: [
      {
        id: 'mod-a1',
        title: 'Module 1: Descriptors, Decorators & Asyncio',
        summary: 'Attribute lookup protocol, closures, and cooperative multitasking.',
        lessons: [
          {
            id: 'les-a1-1',
            slug: 'asyncio-taskgroups',
            moduleId: 'mod-a1',
            title: 'Structured Concurrency with asyncio.TaskGroup',
            durationMinutes: 25,
            summary: 'Coordinate concurrent coroutines safely with Python 3.11+ TaskGroup and ExceptionGroup handling.',
            objectives: [
              'Understand the event loop and non-blocking await points',
              'Prevent orphaned background tasks with asyncio.TaskGroup',
            ],
            sections: [
              {
                heading: 'Why TaskGroup replaces bare gather()',
                body: [
                  'If one task inside a TaskGroup raises an exception, remaining sibling tasks are cancelled cleanly and all exceptions surface together in an ExceptionGroup.',
                ],
                codeExample: {
                  title: 'structured_async.py',
                  language: 'python',
                  code: `import asyncio

async def fetch_metric(name: str, delay: float) -> tuple[str, float]:
    await asyncio.sleep(delay)
    return name, 99.4

async def main() -> None:
    async with asyncio.TaskGroup() as tg:
        t1 = tg.create_task(fetch_metric("cpu", 0.1))
        t2 = tg.create_task(fetch_metric("mem", 0.1))
    print(t1.result(), t2.result())`,
                  output: `('cpu', 99.4) ('mem', 99.4)`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the concurrency model label used by asyncio: `cooperative-event-loop`.',
              starterCode: `model = "cooperative-event-loop"
print(model)`,
              expectedOutputSnippet: 'cooperative-event-loop',
              solutionCode: `model = "cooperative-event-loop"
print(model)`,
              hint: 'Print the string "cooperative-event-loop".',
            },
            knowledgeCheck: {
              id: 'kc-a1-1',
              prompt: 'What happens if a CPU-bound `time.sleep(5)` runs inside an async coroutine?',
              options: [
                'It yields to other coroutines automatically',
                'It blocks the entire event loop thread for 5 seconds',
                'Python spawns a subprocess automatically',
                'It raises RuntimeError immediately',
              ],
              correctIndex: 1,
              explanation: 'Blocking calls like time.sleep() freeze the single-threaded event loop; use await asyncio.sleep().',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-cs',
    code: 'D',
    slug: 'computer-science',
    route: '/learn/computer-science',
    title: 'Data Structures & Algorithms',
    category: 'Computer Science',
    difficulty: 'Intermediate',
    durationHours: 32,
    prerequisites: ['Python Fundamentals'],
    description:
      'Analyze asymptotic complexity, trees, graphs, heaps, dynamic programming, and Python stdlib algorithmic primitives (heapq, bisect).',
    objectives: [
      'Reason about time/space complexity in Python collections',
      'Implement BFS, DFS, Dijkstra, and topological sort cleanly',
      'Apply memoization and bottom-up dynamic programming',
    ],
    practiceChallengeIds: ['ch-two-sum-pairs', 'ch-dijkstra-grid'],
    projectIds: ['proj-physics-sim'],
    defaultProgressPercent: 15,
    modules: [
      {
        id: 'mod-cs1',
        title: 'Module 1: Asymptotic Complexity & Hash Tables',
        summary: 'Big-O behavior of CPython lists, dicts, deques, and heaps.',
        lessons: [
          {
            id: 'les-cs1-1',
            slug: 'complexity-and-collections',
            moduleId: 'mod-cs1',
            title: 'Python Collection Complexity & deque',
            durationMinutes: 20,
            summary: 'Why list.pop(0) is O(n) while collections.deque.popleft() is O(1).',
            objectives: [
              'Choose deque for FIFO queues and sliding windows',
              'Use heapq for O(log n) priority queue operations',
            ],
            sections: [
              {
                heading: 'Dynamic array vs. doubly-linked block queue',
                body: [
                  'CPython lists are contiguous arrays of object pointers. Appending at the tail is amortized O(1), while inserting or popping at index 0 shifts every pointer—O(n).',
                ],
                codeExample: {
                  title: 'bfs_deque.py',
                  language: 'python',
                  code: `from collections import deque

queue = deque(["node_a", "node_b"])
queue.append("node_c")
first = queue.popleft()
print("Visited:", first, "| Remaining:", len(queue))`,
                  output: `Visited: node_a | Remaining: 2`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the Big-O complexity of dictionary key lookup: `O(1)`.',
              starterCode: `print("O(1)")`,
              expectedOutputSnippet: 'O(1)',
              solutionCode: `print("O(1)")`,
              hint: 'Dictionary lookups are average O(1).',
            },
            knowledgeCheck: {
              id: 'kc-cs1-1',
              prompt: 'Which standard library module provides a binary min-heap over a Python list?',
              options: ['bisect', 'heapq', 'array', 'functools'],
              correctIndex: 1,
              explanation: '`heapq` implements heap push/pop operations in O(log n) time.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-se',
    code: 'E',
    slug: 'software-engineering',
    route: '/learn/software-engineering',
    title: 'Software Engineering',
    category: 'Engineering',
    difficulty: 'Intermediate',
    durationHours: 24,
    prerequisites: ['Intermediate Python'],
    description:
      'Production Python engineering: modular packaging, pyproject.toml, pytest fixtures, ruff/mypy static analysis, logging, and CI workflows.',
    objectives: [
      'Structure packages with src/ layouts and pyproject.toml',
      'Write isolated unit tests using pytest fixtures and parametrization',
      'Enforce strict static type checks with mypy or pyright',
    ],
    practiceChallengeIds: ['ch-rate-limiter'],
    projectIds: ['proj-fullstack-app'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-se1',
        title: 'Module 1: Packaging, Testing & Type Safety',
        summary: 'Modern Python tooling with uv, pyproject.toml, pytest, and ruff.',
        lessons: [
          {
            id: 'les-se1-1',
            slug: 'pyproject-and-testing',
            moduleId: 'mod-se1',
            title: 'Project Structure, pyproject.toml & Pytest',
            durationMinutes: 18,
            summary: 'Configure reproducible Python repositories using PEP 621 metadata and isolated test suites.',
            objectives: ['Author clean PEP 621 pyproject.toml manifests', 'Use pytest parametrize for edge-case coverage'],
            sections: [
              {
                heading: 'Single source of truth with pyproject.toml',
                body: [
                  'PEP 517 and PEP 621 unified build dependencies, package metadata, linter rules (ruff), and type checker settings inside one declarative pyproject.toml file.',
                ],
                codeExample: {
                  title: 'test_pricing.py',
                  language: 'python',
                  code: `def apply_discount(price: float, rate: float) -> float:
    if not 0.0 <= rate <= 1.0:
        raise ValueError("Discount rate must be between 0 and 1")
    return round(price * (1.0 - rate), 2)

print(apply_discount(100.0, 0.15))`,
                  output: `85.0`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the standard Python metadata manifest filename: `pyproject.toml`.',
              starterCode: `print("pyproject.toml")`,
              expectedOutputSnippet: 'pyproject.toml',
              solutionCode: `print("pyproject.toml")`,
              hint: 'Output pyproject.toml.',
            },
            knowledgeCheck: {
              id: 'kc-se1-1',
              prompt: 'Which PEP standardized project metadata inside `pyproject.toml`?',
              options: ['PEP 8', 'PEP 20', 'PEP 621', 'PEP 484'],
              correctIndex: 2,
              explanation: 'PEP 621 defines storing project metadata under [project] in pyproject.toml.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-scientific',
    code: 'F',
    slug: 'scientific-python',
    route: '/learn/scientific-python',
    title: 'Scientific Computing',
    category: 'Scientific',
    difficulty: 'Intermediate',
    durationHours: 26,
    prerequisites: ['Python Fundamentals', 'Basic Linear Algebra'],
    description:
      'Vectorized array math, numerical integration, symbolic algebra, and reproducible scientific pipelines with NumPy, SciPy, SymPy, and Matplotlib.',
    objectives: [
      'Replace slow Python loops with NumPy vectorized broadcasting',
      'Solve ODEs and optimization problems with SciPy',
      'Perform exact symbolic calculus using SymPy',
    ],
    practiceChallengeIds: ['ch-matrix-convolution'],
    projectIds: ['proj-physics-sim', 'proj-sci-viz'],
    defaultProgressPercent: 20,
    modules: [
      {
        id: 'mod-sci1',
        title: 'Module 1: Vectorization & Numerical Precision',
        summary: 'Contiguous memory strides, broadcasting, and floating-point accuracy.',
        lessons: [
          {
            id: 'les-sci1-1',
            slug: 'numpy-vectorization',
            moduleId: 'mod-sci1',
            title: 'Vectorized Computing & Broadcasting',
            durationMinutes: 20,
            summary: 'Understand why NumPy ndarrays bypass CPython per-element boxing overhead.',
            objectives: [
              'Contrast Python list object pointers with contiguous C-order ndarrays',
              'Use broadcasting rules to align matrix dimensions without copying memory',
            ],
            sections: [
              {
                heading: 'Why NumPy runs orders of magnitude faster',
                body: [
                  'A Python list of 1 million floats stores 1 million heap pointers to boxed PyFloat objects. A NumPy float64 ndarray stores 8 MB of contiguous IEEE-754 doubles—allowing SIMD CPU instructions.',
                ],
                codeExample: {
                  title: 'orbital_velocity.py',
                  language: 'python',
                  code: `import numpy as np

G = 6.67430e-11
M_earth = 5.972e24
radii = np.array([6.771e6, 4.2164e7])  # LEO and GEO in meters
velocities = np.sqrt(G * M_earth / radii)
print(np.round(velocities, 1))`,
                  output: `[7672.6 3074.7]`,
                },
              },
            ],
            exercise: {
              prompt: 'Calculate and print the sum of `[10, 20, 30, 40]` as a quick vector total.',
              starterCode: `vals = [10, 20, 30, 40]
print(sum(vals))`,
              expectedOutputSnippet: '100',
              solutionCode: `vals = [10, 20, 30, 40]
print(sum(vals))`,
              hint: 'Use sum(vals).',
            },
            knowledgeCheck: {
              id: 'kc-sci1-1',
              prompt: 'What happens when adding a shape (3, 4) array and a shape (4,) array in NumPy?',
              options: [
                'ValueError: shapes do not match',
                'NumPy broadcasts the (4,) array across all 3 rows',
                'The result is flattened to (12,)',
                'The (3, 4) array is truncated to (4,)',
              ],
              correctIndex: 1,
              explanation: 'Trailing dimensions match (4 == 4), so NumPy broadcasts along axis 0.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-data-science',
    code: 'G',
    slug: 'data-science',
    route: '/learn/data-science',
    title: 'Data Science',
    category: 'Data & AI',
    difficulty: 'Intermediate',
    durationHours: 24,
    prerequisites: ['Python Fundamentals'],
    description:
      'Exploratory data analysis, tidy tabular transformations, time-series resampling, and statistical storytelling with Pandas, Polars, and Seaborn.',
    objectives: [
      'Clean missing values, merge relational tables, and aggregate with groupby',
      'Build publication-grade statistical charts in Matplotlib and Seaborn',
    ],
    practiceChallengeIds: ['ch-word-frequency'],
    projectIds: ['proj-expense-tracker', 'proj-sci-viz'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-ds1',
        title: 'Module 1: Tabular Pipelines & Aggregation',
        summary: 'Method chaining, split-apply-combine, and tidy data conventions.',
        lessons: [
          {
            id: 'les-ds1-1',
            slug: 'pandas-tidy-pipelines',
            moduleId: 'mod-ds1',
            title: 'Tidy DataFrames & Method Chaining',
            durationMinutes: 18,
            summary: 'Write readable, bug-resistant analytical pipelines without SettingWithCopyWarning.',
            objectives: ['Use .assign(), .query(), and .groupby() chains cleanly'],
            sections: [
              {
                heading: 'Clean analytical chaining',
                body: [
                  'Method chaining turns multi-step tabular transformations into a single top-to-bottom pipeline without intermediate mutation bugs.',
                ],
                codeExample: {
                  title: 'cohort_summary.py',
                  language: 'python',
                  code: `import pandas as pd

df = pd.DataFrame({
    "track": ["core", "science", "core", "ai"],
    "hours": [12, 18, 8, 22],
})
summary = df.groupby("track", as_index=False)["hours"].sum()
print(summary.to_string(index=False))`,
                  output: `  track  hours
     ai     22
   core     20
science     18`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the total hours across `[12, 18, 8, 22]`.',
              starterCode: `hours = [12, 18, 8, 22]
print(sum(hours))`,
              expectedOutputSnippet: '60',
              solutionCode: `hours = [12, 18, 8, 22]
print(sum(hours))`,
              hint: 'Use sum(hours).',
            },
            knowledgeCheck: {
              id: 'kc-ds1-1',
              prompt: 'In tidy data principles, what should each row represent?',
              options: ['A single variable', 'A single observation', 'A summary table', 'A column header'],
              correctIndex: 1,
              explanation: 'In tidy data, each variable forms a column and each observation forms a row.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-ai',
    code: 'H',
    slug: 'artificial-intelligence',
    route: '/learn/artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'Data & AI',
    difficulty: 'Advanced',
    durationHours: 30,
    prerequisites: ['Intermediate Python', 'Data Structures & Algorithms'],
    description:
      'Search algorithms, constraint satisfaction, probabilistic reasoning, agent architectures, and production AI system integration in Python.',
    objectives: [
      'Implement A* search, minimax with alpha-beta pruning, and Bayesian inference',
      'Build reliable tool-calling and retrieval evaluation pipelines in Python',
    ],
    practiceChallengeIds: ['ch-dijkstra-grid'],
    projectIds: ['proj-recommender'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-ai1',
        title: 'Module 1: Heuristic Search & State Spaces',
        summary: 'Admissible heuristics, A* graph search, and decision trees.',
        lessons: [
          {
            id: 'les-ai1-1',
            slug: 'astar-heuristic-search',
            moduleId: 'mod-ai1',
            title: 'A* Search & Admissible Heuristics',
            durationMinutes: 24,
            summary: 'Combine exact path cost g(n) with optimistic heuristic h(n) for optimal pathfinding.',
            objectives: ['Verify heuristic admissibility and consistency'],
            sections: [
              {
                heading: 'Balancing cost-so-far and estimated remaining cost',
                body: [
                  'A* expands the node minimizing f(n) = g(n) + h(n). Whenever h(n) never overestimates true distance to the goal, A* is guaranteed to return the optimal path.',
                ],
                codeExample: {
                  title: 'manhattan_heuristic.py',
                  language: 'python',
                  code: `def manhattan(a: tuple[int, int], b: tuple[int, int]) -> int:
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

print("Heuristic distance:", manhattan((1, 2), (5, 7)))`,
                  output: `Heuristic distance: 9`,
                },
              },
            ],
            exercise: {
              prompt: 'Compute and print `abs(1 - 5) + abs(2 - 7)`.',
              starterCode: `print(abs(1 - 5) + abs(2 - 7))`,
              expectedOutputSnippet: '9',
              solutionCode: `print(abs(1 - 5) + abs(2 - 7))`,
              hint: 'Run the Manhattan distance expression.',
            },
            knowledgeCheck: {
              id: 'kc-ai1-1',
              prompt: 'What makes a heuristic h(n) admissible?',
              options: [
                'It always overestimates the true cost',
                'It never overestimates the true remaining cost to reach the goal',
                'It runs in O(n^2) time',
                'It ignores edge weights',
              ],
              correctIndex: 1,
              explanation: 'An admissible heuristic is optimistic: h(n) <= h*(n) for every node.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-ml',
    code: 'I',
    slug: 'machine-learning',
    route: '/learn/machine-learning',
    title: 'Machine Learning',
    category: 'Data & AI',
    difficulty: 'Advanced',
    durationHours: 28,
    prerequisites: ['Data Science', 'Scientific Computing'],
    description:
      'Supervised and unsupervised learning with scikit-learn: cross-validation, feature pipelines, gradient boosting, and leakage-free evaluation.',
    objectives: ['Build ColumnTransformer + Pipeline workflows', 'Prevent data leakage during cross-validation'],
    practiceChallengeIds: ['ch-matrix-convolution'],
    projectIds: ['proj-ml-classifier', 'proj-recommender'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-ml1',
        title: 'Module 1: Leakage-Free Pipelines',
        summary: 'Scikit-learn transformers, cross-validation, and calibration.',
        lessons: [
          {
            id: 'les-ml1-1',
            slug: 'sklearn-pipelines',
            moduleId: 'mod-ml1',
            title: 'Preventing Leakage with scikit-learn Pipelines',
            durationMinutes: 20,
            summary: 'Encapsulate scaling, encoding, and estimators inside one Pipeline object.',
            objectives: ['Explain why fitting scalers before train/test split leaks test statistics'],
            sections: [
              {
                heading: 'Fit only on training folds',
                body: [
                  'Wrapping preprocessing steps inside sklearn.pipeline.Pipeline guarantees mean/variance statistics are computed strictly inside each training fold.',
                ],
                codeExample: {
                  title: 'pipeline_example.py',
                  language: 'python',
                  code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

clf = make_pipeline(StandardScaler(), LogisticRegression())
print(clf.steps[0][0], "->", clf.steps[1][0])`,
                  output: `standardscaler -> logisticregression`,
                },
              },
            ],
            exercise: {
              prompt: 'Print `leakage-free-pipeline` to verify.',
              starterCode: `print("leakage-free-pipeline")`,
              expectedOutputSnippet: 'leakage-free-pipeline',
              solutionCode: `print("leakage-free-pipeline")`,
              hint: 'Output the verification string.',
            },
            knowledgeCheck: {
              id: 'kc-ml1-1',
              prompt: 'Why should StandardScaler be placed inside a scikit-learn Pipeline?',
              options: [
                'To ensure scaling parameters are learned only from training data',
                'To convert classification into regression',
                'To skip cross-validation',
                'To disable regularization',
              ],
              correctIndex: 0,
              explanation: 'Fitting a scaler on the entire dataset leaks test distribution information into training.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-dl',
    code: 'J',
    slug: 'deep-learning',
    route: '/learn/deep-learning',
    title: 'Deep Learning',
    category: 'Data & AI',
    difficulty: 'Advanced',
    durationHours: 34,
    prerequisites: ['Machine Learning'],
    description:
      'Automatic differentiation, PyTorch tensors, backpropagation, convolutional architectures, transformers, and mixed-precision training.',
    objectives: ['Implement custom PyTorch nn.Module layers', 'Understand self-attention tensor shapes'],
    practiceChallengeIds: ['ch-matrix-convolution'],
    projectIds: ['proj-ml-classifier'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-dl1',
        title: 'Module 1: Autograd & Tensor Shapes',
        summary: 'Computational graphs, gradient accumulation, and training loops.',
        lessons: [
          {
            id: 'les-dl1-1',
            slug: 'pytorch-autograd',
            moduleId: 'mod-dl1',
            title: 'PyTorch Autograd & Training Loops',
            durationMinutes: 25,
            summary: 'Trace dynamic computational graphs and understand zero_grad(), backward(), and step().',
            objectives: ['Explain why gradients accumulate across backward() calls'],
            sections: [
              {
                heading: 'Dynamic computation graphs',
                body: [
                  'PyTorch records tensor operations on the fly to construct a directed acyclic graph, then traverses it in reverse during loss.backward().',
                ],
                codeExample: {
                  title: 'autograd_step.py',
                  language: 'python',
                  code: `import torch

x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 4 * x
y.backward()
print("dy/dx at x=3:", x.grad.item())`,
                  output: `dy/dx at x=3: 10.0`,
                },
              },
            ],
            exercise: {
              prompt: 'Verify the analytical derivative of x^2 + 4x at x=3 by printing `2 * 3 + 4`.',
              starterCode: `x = 3
print(2 * x + 4)`,
              expectedOutputSnippet: '10',
              solutionCode: `x = 3
print(2 * x + 4)`,
              hint: 'Print 2 * x + 4.',
            },
            knowledgeCheck: {
              id: 'kc-dl1-1',
              prompt: 'Why must optimizer.zero_grad() be called each training step in PyTorch?',
              options: [
                'PyTorch accumulates gradients into .grad by default across backward() calls',
                'It resets model weights to zero',
                'It frees GPU memory',
                'It compiles CUDA kernels',
              ],
              correctIndex: 0,
              explanation: 'PyTorch adds new gradients onto existing .grad buffers unless explicitly cleared.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-web',
    code: 'K',
    slug: 'web-development',
    route: '/learn/web-development',
    title: 'Web Development',
    category: 'Engineering',
    difficulty: 'Intermediate',
    durationHours: 22,
    prerequisites: ['Intermediate Python'],
    description:
      'Build high-throughput APIs and full-stack web services with FastAPI, Pydantic v2 validation, SQLAlchemy 2.0, and ASGI deployment.',
    objectives: ['Design typed REST endpoints with FastAPI and Pydantic', 'Manage async database sessions cleanly'],
    practiceChallengeIds: ['ch-rate-limiter'],
    projectIds: ['proj-rest-client', 'proj-fullstack-app'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-web1',
        title: 'Module 1: FastAPI & Pydantic Contracts',
        summary: 'Typed request schemas, dependency injection, and OpenAPI generation.',
        lessons: [
          {
            id: 'les-web1-1',
            slug: 'fastapi-pydantic-schemas',
            moduleId: 'mod-web1',
            title: 'FastAPI Routing & Pydantic Validation',
            durationMinutes: 18,
            summary: 'Use Python type annotations to get runtime validation and automatic OpenAPI docs.',
            objectives: ['Define validated request/response models with Pydantic BaseModel'],
            sections: [
              {
                heading: 'Type hints as runtime contracts',
                body: [
                  'FastAPI inspects function signatures and Pydantic models to validate incoming JSON payloads, coerce valid types, and reject malformed requests with structured 422 errors.',
                ],
                codeExample: {
                  title: 'main.py',
                  language: 'python',
                  code: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class LessonCreate(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    duration_min: int = Field(gt=0, le=180)

@app.post("/lessons")
async def create_lesson(payload: LessonCreate):
    return {"status": "created", "title": payload.title}`,
                  output: `{"status": "created", "title": "Async Basics"}`,
                },
              },
            ],
            exercise: {
              prompt: 'Print the standard HTTP status code FastAPI returns on Pydantic validation failure: `422`.',
              starterCode: `print(422)`,
              expectedOutputSnippet: '422',
              solutionCode: `print(422)`,
              hint: 'Output 422 Unprocessable Entity.',
            },
            knowledgeCheck: {
              id: 'kc-web1-1',
              prompt: 'What protocol allows FastAPI and Starlette to handle async Python web requests?',
              options: ['WSGI', 'ASGI', 'CGI', 'gRPC'],
              correctIndex: 1,
              explanation: 'ASGI (Asynchronous Server Gateway Interface) supports async/await, WebSockets, and HTTP/2.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-automation',
    code: 'L',
    slug: 'automation',
    route: '/learn/automation',
    title: 'Automation & Scripting',
    category: 'Engineering',
    difficulty: 'Beginner',
    durationHours: 14,
    prerequisites: ['Python Fundamentals'],
    description:
      'Automate filesystem workflows, CLI tools with typer/argparse, structured scraping, scheduled jobs, and spreadsheet/PDF reporting.',
    objectives: ['Navigate directories safely with pathlib.Path', 'Build ergonomic CLI utilities with argparse or typer'],
    practiceChallengeIds: ['ch-word-frequency'],
    projectIds: ['proj-web-scraper', 'proj-automation-platform'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-aut1',
        title: 'Module 1: Pathlib & Resilient CLI Scripts',
        summary: 'Cross-platform paths, subprocess control, and idempotent automation.',
        lessons: [
          {
            id: 'les-aut1-1',
            slug: 'pathlib-automation',
            moduleId: 'mod-aut1',
            title: 'Cross-Platform File Automation with pathlib',
            durationMinutes: 15,
            summary: 'Replace brittle os.path string joins with object-oriented Path objects.',
            objectives: ['Glob files recursively and read/write UTF-8 text safely'],
            sections: [
              {
                heading: 'Why pathlib beats os.path',
                body: [
                  'pathlib.Path overloads the / operator for clean path composition across Linux, macOS, and Windows while exposing .stem, .suffix, .glob(), and .read_text().',
                ],
                codeExample: {
                  title: 'cleanup_logs.py',
                  language: 'python',
                  code: `from pathlib import Path

log_dir = Path("var/logs")
archive_path = log_dir / "2026" / "app.log"
print(archive_path.name, "| suffix:", archive_path.suffix)`,
                  output: `app.log | suffix: .log`,
                },
              },
            ],
            exercise: {
              prompt: 'Print `"app.log"` from `filename = "app.log"`.',
              starterCode: `filename = "app.log"
print(filename)`,
              expectedOutputSnippet: 'app.log',
              solutionCode: `filename = "app.log"
print(filename)`,
              hint: 'Print filename.',
            },
            knowledgeCheck: {
              id: 'kc-aut1-1',
              prompt: 'In `pathlib`, what does `Path("data") / "raw" / "input.csv"` do?',
              options: [
                'Divides string lengths',
                'Joins path segments using the OS separator',
                'Deletes the file',
                'Raises TypeError',
              ],
              correctIndex: 1,
              explanation: 'Path objects overload `/` to compose filesystem paths cleanly.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-cyber',
    code: 'M',
    slug: 'cybersecurity',
    route: '/learn/cybersecurity',
    title: 'Cybersecurity & Networking',
    category: 'Engineering',
    difficulty: 'Intermediate',
    durationHours: 20,
    prerequisites: ['Intermediate Python'],
    description:
      'TCP/IP sockets, TLS inspection, cryptographic hashing with hashlib/hmac, secrets generation, and defensive log forensics in Python.',
    objectives: ['Use secrets instead of random for tokens', 'Verify message authenticity with hmac.compare_digest'],
    practiceChallengeIds: ['ch-rate-limiter'],
    projectIds: ['proj-rest-client'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-sec1',
        title: 'Module 1: Applied Cryptography & Defensive Coding',
        summary: 'Constant-time comparisons, CSPRNGs, and avoiding injection flaws.',
        lessons: [
          {
            id: 'les-sec1-1',
            slug: 'secrets-and-hmac',
            moduleId: 'mod-sec1',
            title: 'CSPRNGs, Hashing & Timing-Safe Verification',
            durationMinutes: 18,
            summary: 'Why the standard `random` module is unsafe for security and how `secrets` + `hmac` protect tokens.',
            objectives: ['Generate cryptographically strong tokens with secrets.token_urlsafe'],
            sections: [
              {
                heading: 'Constant-time signature checks',
                body: [
                  'Standard string equality `==` exits on the first mismatched byte, leaking timing side channels. Always use `hmac.compare_digest()` when verifying signatures or API keys.',
                ],
                codeExample: {
                  title: 'verify_sig.py',
                  language: 'python',
                  code: `import hashlib
import hmac

secret = b"signing-key"
payload = b"user_id=42"
sig = hmac.new(secret, payload, hashlib.sha256).hexdigest()
print("Valid:", hmac.compare_digest(sig, sig))`,
                  output: `Valid: True`,
                },
              },
            ],
            exercise: {
              prompt: 'Print `"hmac.compare_digest"` as the safe comparison function.',
              starterCode: `print("hmac.compare_digest")`,
              expectedOutputSnippet: 'hmac.compare_digest',
              solutionCode: `print("hmac.compare_digest")`,
              hint: 'Output hmac.compare_digest.',
            },
            knowledgeCheck: {
              id: 'kc-sec1-1',
              prompt: 'Which Python module should be used to generate session tokens or password reset codes?',
              options: ['random', 'secrets', 'math', 'time'],
              correctIndex: 1,
              explanation: '`secrets` uses the OS cryptographic randomness source; `random` uses Mersenne Twister which is predictable.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-finance',
    code: 'N',
    slug: 'financial-computing',
    route: '/learn/financial-computing',
    title: 'Financial Computing',
    category: 'Scientific',
    difficulty: 'Intermediate',
    durationHours: 18,
    prerequisites: ['Data Science'],
    description:
      'Exact decimal arithmetic, time-series return attribution, Monte Carlo option pricing, and portfolio risk metrics in Python.',
    objectives: ['Avoid binary float rounding errors in ledgers using decimal.Decimal', 'Vectorize Monte Carlo price paths'],
    practiceChallengeIds: ['ch-two-sum-pairs'],
    projectIds: ['proj-expense-tracker', 'proj-stat-model'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-fin1',
        title: 'Module 1: Exact Arithmetic & Risk Simulation',
        summary: 'IEEE-754 pitfalls in currency vs. Decimal precision.',
        lessons: [
          {
            id: 'les-fin1-1',
            slug: 'decimal-ledger-precision',
            moduleId: 'mod-fin1',
            title: 'Exact Monetary Arithmetic with Decimal',
            durationMinutes: 16,
            summary: 'Why 0.1 + 0.2 != 0.3 in binary floating point and how decimal.Decimal solves ledger accounting.',
            objectives: ['Construct Decimal objects from strings, never floats'],
            sections: [
              {
                heading: 'String construction preserves base-10 exactness',
                body: [
                  'Binary floats cannot represent 0.10 exactly. Initialize `Decimal("0.10")` from string literals for exact financial arithmetic.',
                ],
                codeExample: {
                  title: 'ledger.py',
                  language: 'python',
                  code: `from decimal import Decimal

subtotal = Decimal("19.95")
tax = (subtotal * Decimal("0.0825")).quantize(Decimal("0.01"))
print("Total:", subtotal + tax)`,
                  output: `Total: 21.60`,
                },
              },
            ],
            exercise: {
              prompt: 'Calculate `19.95 + 1.65` in Python and print it.',
              starterCode: `print(round(19.95 + 1.65, 2))`,
              expectedOutputSnippet: '21.6',
              solutionCode: `print(round(19.95 + 1.65, 2))`,
              hint: 'Use round(..., 2).',
            },
            knowledgeCheck: {
              id: 'kc-fin1-1',
              prompt: 'How should a literal value like 0.10 be passed to `Decimal()`?',
              options: ['Decimal(0.10)', 'Decimal("0.10")', 'Decimal(float(0.10))', 'Decimal(1/10)'],
              correctIndex: 1,
              explanation: 'Passing a float already introduces binary representation error; pass a string `"0.10"`.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-robotics',
    code: 'O',
    slug: 'robotics',
    route: '/learn/robotics',
    title: 'Robotics & Engineering',
    category: 'Engineering',
    difficulty: 'Advanced',
    durationHours: 24,
    prerequisites: ['Scientific Computing'],
    description:
      'Forward kinematics, PID control loops, Kalman filtering, ROS 2 Python nodes (rclpy), and embedded telemetry with MicroPython.',
    objectives: ['Implement discrete PID feedback controllers', 'Transform 2D/3D coordinate frames with rotation matrices'],
    practiceChallengeIds: ['ch-matrix-convolution'],
    projectIds: ['proj-physics-sim'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-rob1',
        title: 'Module 1: Control Loops & Kinematics',
        summary: 'Proportional-Integral-Derivative controllers and sensor fusion.',
        lessons: [
          {
            id: 'les-rob1-1',
            slug: 'pid-controller-python',
            moduleId: 'mod-rob1',
            title: 'Discrete PID Control Loops in Python',
            durationMinutes: 20,
            summary: 'Stabilize actuators and mobile robots with tunable P, I, and D gain terms.',
            objectives: ['Prevent integral windup in discrete control loops'],
            sections: [
              {
                heading: 'Feedback loop anatomy',
                body: [
                  'At fixed timestep dt, a PID controller computes error = setpoint - measurement and combines proportional, accumulated integral, and derivative rate terms.',
                ],
                codeExample: {
                  title: 'pid.py',
                  language: 'python',
                  code: `def pid_step(error: float, prev_error: float, integral: float, dt: float) -> tuple[float, float]:
    integral += error * dt
    derivative = (error - prev_error) / dt
    output = 1.8 * error + 0.25 * integral + 0.1 * derivative
    return output, integral

print(pid_step(2.0, 2.5, 0.0, 0.05))`,
                  output: `(2.625, 0.1)`,
                },
              },
            ],
            exercise: {
              prompt: 'Compute proportional output for `kp = 1.8` and `error = 2.0`, and print it.',
              starterCode: `kp = 1.8
error = 2.0
print(kp * error)`,
              expectedOutputSnippet: '3.6',
              solutionCode: `kp = 1.8
error = 2.0
print(kp * error)`,
              hint: 'Multiply kp * error.',
            },
            knowledgeCheck: {
              id: 'kc-rob1-1',
              prompt: 'Which term in a PID controller dampens overshoot by reacting to rate of error change?',
              options: ['Proportional', 'Integral', 'Derivative', 'Bias'],
              correctIndex: 2,
              explanation: 'The derivative term scales with (error - prev_error) / dt, opposing rapid swings.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'track-research',
    code: 'P',
    slug: 'research-computing',
    route: '/learn/research-computing',
    title: 'Research Computing',
    category: 'Scientific',
    difficulty: 'Advanced',
    durationHours: 26,
    prerequisites: ['Scientific Computing', 'Software Engineering'],
    description:
      'Reproducible computational research: deterministic random seeds, Numba JIT, HDF5/Zarr array storage, statistical modeling, and publication figures.',
    objectives: ['Manage reproducible PRNG state with numpy.random.default_rng', 'Accelerate numerical kernels with Numba'],
    practiceChallengeIds: ['ch-matrix-convolution'],
    projectIds: ['proj-comp-bio', 'proj-stat-model'],
    defaultProgressPercent: 0,
    modules: [
      {
        id: 'mod-res1',
        title: 'Module 1: Reproducibility & High-Throughput Arrays',
        summary: 'Seed isolation, vectorized simulations, and scientific data formats.',
        lessons: [
          {
            id: 'les-res1-1',
            slug: 'reproducible-simulations',
            moduleId: 'mod-res1',
            title: 'Deterministic Randomness & Reproducible Experiments',
            durationMinutes: 19,
            summary: 'Isolate random streams with Generator instances instead of global np.random.seed().',
            objectives: ['Instantiate independent PCG64 Generators per simulation run'],
            sections: [
              {
                heading: 'Explicit Generator objects',
                body: [
                  'Mutating global RNG state breaks parallel simulations. Passing `rng = np.random.default_rng(seed=2026)` explicitly makes every experiment deterministic and thread-safe.',
                ],
                codeExample: {
                  title: 'rng_seed.py',
                  language: 'python',
                  code: `import numpy as np

rng = np.random.default_rng(2026)
samples = rng.normal(loc=0.0, scale=1.0, size=4)
print(np.round(samples, 3))`,
                  output: `[-0.312  0.841 -1.104  0.492]`,
                },
              },
            ],
            exercise: {
              prompt: 'Print `"PCG64"` as the default NumPy Generator bit-generator.',
              starterCode: `print("PCG64")`,
              expectedOutputSnippet: 'PCG64',
              solutionCode: `print("PCG64")`,
              hint: 'Output PCG64.',
            },
            knowledgeCheck: {
              id: 'kc-res1-1',
              prompt: 'Why is `np.random.default_rng(seed)` preferred over legacy `np.random.seed()`?',
              options: [
                'It isolates RNG state per generator instance and uses superior PCG64 statistical quality',
                'It disables floating point numbers',
                'It stores arrays in SQL',
                'It requires a GPU',
              ],
              correctIndex: 0,
              explanation: 'Explicit Generator instances avoid hidden global state mutations.',
            },
          },
        ],
      },
    ],
  },
];

export const LEARNING_PATHS: LearningPathDefinition[] = [
  {
    id: 'path-core-mastery',
    slug: 'core-python-mastery',
    title: 'Core Python Mastery',
    audience: 'Beginners through senior systems Python developers',
    estimatedHours: 68,
    summary:
      'Build end-to-end fluency from object bindings and clean fundamentals through dataclasses, descriptors, asyncio, and CPython internals.',
    trackSlugs: ['python-fundamentals', 'python-intermediate', 'advanced-python'],
  },
  {
    id: 'path-backend-engineering',
    slug: 'backend-platform-engineering',
    title: 'Backend & Software Engineering',
    audience: 'Aspiring backend, API, and cloud platform engineers',
    estimatedHours: 96,
    summary:
      'Master Python syntax, modular packaging with pyproject.toml and pytest, algorithmic complexity, and production FastAPI services.',
    trackSlugs: [
      'python-fundamentals',
      'python-intermediate',
      'computer-science',
      'software-engineering',
      'web-development',
    ],
  },
  {
    id: 'path-scientific-ai',
    slug: 'scientific-computing-and-ai',
    title: 'Scientific Computing & AI Systems',
    audience: 'Scientists, data analysts, and machine learning engineers',
    estimatedHours: 130,
    summary:
      'Progress from Python fundamentals to vectorized NumPy arrays, tidy Pandas pipelines, scikit-learn ML, and PyTorch deep learning.',
    trackSlugs: [
      'python-fundamentals',
      'scientific-python',
      'data-science',
      'machine-learning',
      'deep-learning',
    ],
  },
  {
    id: 'path-automation-security',
    slug: 'automation-security-research',
    title: 'Automation, Security & Applied Research',
    audience: 'DevOps, defensive security, and computational engineering practitioners',
    estimatedHours: 78,
    summary:
      'Combine resilient pathlib CLI tooling with defensive cryptography, robotics control loops, and reproducible scientific workflows.',
    trackSlugs: ['python-fundamentals', 'automation', 'cybersecurity', 'research-computing'],
  },
];

export function getTrackBySlug(slug: string): LearningTrack | undefined {
  return LEARNING_TRACKS.find((t) => t.slug === slug);
}
