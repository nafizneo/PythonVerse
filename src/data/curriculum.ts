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
                  runnable: true,
                },
                callout: {
                  title: 'Mental model: labels vs. boxes',
                  body: 'Assigning `b = a` never copies the underlying object—it binds a second label to the exact same object in memory. Mutating a mutable object via `b` affects `a`, whereas rebinding `a = 99` only moves the `a` label.',
                  tone: 'tip',
                },
              },
            ],
            visualExplanation: {
              title: 'Python Name-to-Object Reference Model',
              kind: 'memory-model',
              caption: 'Step through how Python binds names to heap objects and rebinds them without mutating immutable integers.',
              nodes: [
                { label: 'Name: alias', detail: 'Points to 0x7f10', accent: 'blue' },
                { label: 'PyObject (int)', detail: 'value = 42 · refcount = 1', accent: 'yellow' },
                { label: 'Name: sample_count', detail: 'Rebound to 0x7f48 (99)', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Allocate 42 and bind sample_count',
                  caption: 'Python creates an immutable int(42) on the heap and attaches the label sample_count.',
                  codeLine: 'sample_count = 42',
                  bindings: [
                    { label: 'sample_count', value: '-> 0x7f10 (int: 42)', note: 'Reference count = 1', accent: 'blue' },
                    { label: 'PyObject @ 0x7f10', value: 'int(42)', note: 'Immutable heap object', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Alias binds a second label',
                  caption: 'alias = sample_count creates no copy; both names point to the identical object 0x7f10.',
                  codeLine: 'alias = sample_count',
                  bindings: [
                    { label: 'sample_count', value: '-> 0x7f10 (int: 42)', note: 'alias is sample_count == True', accent: 'blue' },
                    { label: 'alias', value: '-> 0x7f10 (int: 42)', note: 'PyObject refcount = 2', accent: 'yellow' },
                  ],
                },
                {
                  title: '3. Rebind sample_count to 99',
                  caption: 'sample_count moves to a new object int(99) while alias stays bound to 42.',
                  codeLine: 'sample_count = 99',
                  bindings: [
                    { label: 'sample_count', value: '-> 0x7f48 (int: 99)', note: 'New object bound', accent: 'blue' },
                    { label: 'alias', value: '-> 0x7f10 (int: 42)', note: 'Unchanged (refcount = 1)', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f1-1',
              prompt: 'What does Python print when `x` is aliased to `y` and then rebound to `25`?',
              code: `x = 10
y = x
x = 25
print(y, x)`,
              options: ['25 25', '10 25', '10 10', 'TypeError'],
              expectedOutput: '10 25',
              hint: 'Integers are immutable; reassigning `x = 25` moves `x` without changing `y`.',
              explanation: '`y` keeps referencing the `10` object while `x` is rebound to `25`, printing `10 25`.',
            },
            fillInCode: {
              id: 'fill-f1-1',
              prompt: 'Convert the string `"8080"` to an integer before adding `1` so stdout prints `<class \'int\'> 8081`.',
              codeTemplate: `port_str = "8080"
port = {{conv}}(port_str)
print(type(port), port + 1)`,
              blanks: [
                { id: 'conv', label: 'conversion function', expected: 'int' },
              ],
              expectedOutputSnippet: '8081',
              hint: 'Use the built-in `int(...)` constructor to parse integer strings.',
              explanation: 'Calling `int("8080")` converts text to an integer object so `port + 1` evaluates to `8081`.',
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
              hint: 'Notice `.append(3)` mutates the list in place rather than rebinding `b`.',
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
                  runnable: true,
                },
                callout: {
                  title: 'Watch binary float rounding in currency',
                  body: 'Because 0.1 has no exact finite binary representation, `0.1 + 0.2 == 0.30000000000000004`. Reach for `decimal.Decimal("0.1")` whenever exact base-10 rounding is mandatory.',
                  tone: 'warning',
                },
              },
            ],
            visualExplanation: {
              title: 'Division Operators & Short-Circuit Evaluation',
              kind: 'execution-flow',
              caption: 'Compare exact division (/), integer floor division (//), modulo (%), and chained comparison bounds.',
              nodes: [
                { label: '17 / 5 = 3.4', detail: 'True IEEE-754 float division', accent: 'blue' },
                { label: '17 // 5 = 3', detail: 'Floor quotient toward -inf', accent: 'yellow' },
                { label: '17 % 5 = 2', detail: 'Division remainder', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. True division vs. floor quotient',
                  caption: 'Single slash `/` always returns a `float`; double slash `//` discards the fractional remainder.',
                  codeLine: 'full_pages = 17 // 5',
                  bindings: [
                    { label: '17 / 5', value: '3.4 (float)', accent: 'blue' },
                    { label: '17 // 5', value: '3 (int)', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Modulo captures the leftover',
                  caption: 'Modulo `%` satisfies `(a // b) * b + (a % b) == a`, returning remainder `2`.',
                  codeLine: 'remainder = 17 % 5',
                  bindings: [
                    { label: 'remainder', value: '2', note: '3 * 5 + 2 == 17', accent: 'yellow' },
                    { label: 'is_even check', value: 'n % 2 == 0', accent: 'blue' },
                  ],
                },
                {
                  title: '3. Chained comparison short-circuits',
                  caption: '`70 <= score <= 100` evaluates `score` once and stops early if the first bound fails.',
                  codeLine: 'passed = 70 <= score <= 100',
                  bindings: [
                    { label: 'score', value: '84', accent: 'neutral' },
                    { label: 'passed', value: 'True', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f1-3',
              prompt: 'Predict the output of floor division (`//`), modulo (`%`), and the chained comparison.',
              code: `score = 84
passed = 70 <= score <= 100
print(17 // 5, 17 % 5, passed)`,
              options: ['3.4 2 True', '3 2 True', '3 2 False', '4 2 True'],
              expectedOutput: '3 2 True',
              hint: '17 divided by 5 gives quotient 3 with remainder 2, and 84 lies between 70 and 100.',
              explanation: 'Floor division `17 // 5` is `3`, remainder `17 % 5` is `2`, and `70 <= 84 <= 100` evaluates to `True`.',
            },
            fillInCode: {
              id: 'fill-f1-3',
              prompt: 'Complete the PEP 8 identity check for `None` so the message prints.',
              codeTemplate: `reading = None
if reading {{op}} None:
    print("No sensor reading")`,
              blanks: [
                { id: 'op', label: 'identity operator', expected: 'is', acceptedValues: ['is', '=='] },
              ],
              expectedOutputSnippet: 'No sensor reading',
              hint: 'PEP 8 recommends `is` (not `==`) when comparing against the `None` singleton.',
              explanation: '`reading is None` checks identity against the single `None` object in Python.',
            },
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
              hint: 'Compare singleton objects like `None` by object identity rather than equality.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Half-Open String Slicing Layout',
              kind: 'array-layout',
              caption: 'Step through how `[start:stop:step]` maps positive and negative character offsets without mutating the original `str`.',
              nodes: [
                { label: 'word[0:6]', detail: 'Includes 0..5 -> "PYTHON"', accent: 'blue' },
                { label: 'word[-4:]', detail: 'Last 4 chars -> "3.12"', accent: 'yellow' },
                { label: 'word[::-1]', detail: 'Negative stride reverses copy', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Positive half-open slice',
                  caption: '`code[:6]` begins at index `0` and stops before index `6`, yielding length `6 - 0 = 6`.',
                  codeLine: 'prefix = code[:6]',
                  bindings: [
                    { label: 'code', value: '"PYTHON-3.12"', accent: 'neutral' },
                    { label: 'prefix', value: '"PYTHON"', note: 'Indices 0..5 included', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Negative offset from tail',
                  caption: 'Negative indices count backward from the end (`-1` is `"2"`, `-4` is `"3"`).',
                  codeLine: 'version = code[-4:]',
                  bindings: [
                    { label: 'version', value: '"3.12"', note: 'From -4 to end', accent: 'yellow' },
                    { label: 'original code', value: 'Unchanged (immutable)', accent: 'neutral' },
                  ],
                },
                {
                  title: '3. Reverse traversal with step=-1',
                  caption: 'Setting `step = -1` walks right-to-left and allocates a reversed copy.',
                  codeLine: 'rev = code[::-1]',
                  bindings: [
                    { label: 'rev', value: '"21.3-NOHTYP"', accent: 'blue' },
                    { label: 'stride', value: '-1', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f1-2',
              prompt: 'Trace the half-open slice `word[1:4]` and negative index `word[-1]`.',
              code: `word = "PYTHON-3"
print(word[1:4], word[-1])`,
              options: ['PYT 3', 'YTH 3', 'YTHO 3', 'YTH -'],
              expectedOutput: 'YTH 3',
              hint: 'Index 0 is "P", so `word[1:4]` starts at "Y" and stops before index 4 ("O").',
              explanation: '`word[1:4]` takes indices 1, 2, 3 (`"YTH"`), and `word[-1]` selects the final character `"3"`.',
            },
            fillInCode: {
              id: 'fill-f1-2',
              prompt: 'Fill in the two string methods to trim whitespace and convert `"  data  "` to `"DATA"`.',
              codeTemplate: `label = "  data  "
clean = label.{{m1}}().{{m2}}()
print(clean)`,
              blanks: [
                { id: 'm1', label: 'trim method', expected: 'strip' },
                { id: 'm2', label: 'uppercase method', expected: 'upper' },
              ],
              expectedOutputSnippet: 'DATA',
              hint: 'Chain `.strip()` to remove outer spaces and `.upper()` for uppercase.',
              explanation: 'String methods return new strings, allowing fluent chaining: `label.strip().upper()` produces `"DATA"`.',
            },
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
              hint: 'Remember Python slices are half-open `[start, stop)`: start is included, stop is excluded.',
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
              caption: 'Step through how Python executes a `for` loop under the hood using iter() and next().',
              nodes: [
                { label: 'iter(iterable)', detail: 'Creates iterator object', accent: 'blue' },
                { label: 'next(iterator)', detail: 'Yields next element', accent: 'yellow' },
                { label: 'StopIteration', detail: 'Exits loop cleanly', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Obtain iterator',
                  caption: 'Python calls `iter(metrics)` once when entering the loop header.',
                  codeLine: 'for score in metrics:',
                  bindings: [
                    { label: 'iterable', value: '[92, 88, 95]', accent: 'neutral' },
                    { label: 'iterator cursor', value: 'index = 0', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Fetch items via next()',
                  caption: 'Each iteration calls `next(it)` and binds the loop target variable until exhausted.',
                  codeLine: 'print(score)',
                  bindings: [
                    { label: 'score', value: '92 -> 88 -> 95', accent: 'yellow' },
                    { label: 'iterator state', value: 'Yielding elements', accent: 'blue' },
                  ],
                },
                {
                  title: '3. Handle StopIteration',
                  caption: 'Once no elements remain, `StopIteration` terminates the loop cleanly without an error.',
                  codeLine: '# loop exits',
                  bindings: [
                    { label: 'signal', value: 'StopIteration', accent: 'yellow' },
                    { label: 'loop status', value: 'Completed', accent: 'neutral' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f2-1',
              prompt: 'Sum only the even integers in `range(1, 5)` and predict the final `total`.',
              code: `total = 0
for n in range(1, 5):
    if n % 2 == 0:
        total += n
print(total)`,
              options: ['4', '6', '10', '2'],
              expectedOutput: '6',
              hint: '`range(1, 5)` yields 1, 2, 3, 4. Which ones satisfy `n % 2 == 0`?',
              explanation: 'Only `2` and `4` are even, so `total` becomes `2 + 4 = 6`.',
            },
            fillInCode: {
              id: 'fill-f2-1',
              prompt: 'Use the idiomatic built-in function to yield `(index, item)` pairs starting at `1`.',
              codeTemplate: `items = ["alpha", "beta"]
for idx, name in {{iter_fn}}(items, start=1):
    print(f"{idx}: {name}")`,
              blanks: [
                { id: 'iter_fn', label: 'iteration helper', expected: 'enumerate' },
              ],
              expectedOutputSnippet: '2: beta',
              hint: 'PEP 8 prefers `enumerate(items, start=1)` over manual counter variables.',
              explanation: '`enumerate(items, start=1)` yields `(1, "alpha")` and `(2, "beta")`.',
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
              hint: 'Non-empty collections evaluate to True even if they contain falsy elements.',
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

print(total_with_tax(55.0))`,
                  output: `59.4`,
                },
              },
            ],
            visualExplanation: {
              title: 'LEGB Namespace Lookup Order',
              kind: 'call-stack',
              caption: 'Step outward through Python’s four lexical scopes when resolving an unqualified identifier.',
              nodes: [
                { label: 'L · Local / E · Enclosing', detail: 'Function parameters & closure vars', accent: 'blue' },
                { label: 'G · Module Global', detail: 'Top-level module definitions', accent: 'yellow' },
                { label: 'B · Built-ins', detail: 'len(), range(), ValueError', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Search Local & Enclosing frames',
                  caption: 'Python inspects parameters and local bindings inside `total_with_tax` first (`subtotal`, `tax`).',
                  codeLine: 'tax = subtotal * TAX_RATE',
                  bindings: [
                    { label: 'L · subtotal', value: '50.0', note: 'Found in local frame', accent: 'blue' },
                    { label: 'L · TAX_RATE', value: 'Not found -> check G', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Fall back to Module Global scope',
                  caption: 'Because `TAX_RATE` is not local, Python reads the module-level constant `0.08`.',
                  codeLine: 'TAX_RATE = 0.08',
                  bindings: [
                    { label: 'G · TAX_RATE', value: '0.08', note: 'Resolved in module globals', accent: 'yellow' },
                    { label: 'L · tax', value: '4.0', accent: 'blue' },
                  ],
                },
                {
                  title: '3. Built-ins scope as final lookup',
                  caption: 'Built-in functions like `round()` and `len()` live in the outermost `builtins` namespace.',
                  codeLine: 'return round(subtotal + tax, 2)',
                  bindings: [
                    { label: 'B · round', value: '<built-in function round>', accent: 'neutral' },
                    { label: 'Return value', value: '54.0', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f2-2',
              prompt: 'Predict the output when calling `scale` with default and explicit `factor` arguments.',
              code: `def scale(value, factor=2):
    return value * factor

print(scale(5), scale(5, 3))`,
              options: ['10 15', '15 15', '5 15', 'None 15'],
              expectedOutput: '10 15',
              hint: 'The first call omits `factor`, so Python uses `factor=2`; the second passes `3`.',
              explanation: '`scale(5)` computes `5 * 2 = 10` and `scale(5, 3)` computes `5 * 3 = 15`.',
            },
            fillInCode: {
              id: 'fill-f2-2',
              prompt: 'Complete the early-return guard inside `clamp_min` so negative numbers clamp up to `floor`.',
              codeTemplate: `def clamp_min(val: int, floor: int = 0) -> int:
    if val < floor:
        {{kw}} floor
    return val

print(clamp_min(-4))`,
              blanks: [
                { id: 'kw', label: 'return keyword', expected: 'return' },
              ],
              expectedOutputSnippet: '0',
              hint: 'Use the `return` keyword to exit the function immediately with `floor`.',
              explanation: 'Returning `floor` inside the guard avoids mutating state and immediately yields `0`.',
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
              hint: 'That is why a mutable default like `=[]` gets shared across multiple calls.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'try / except / else / finally Flow',
              kind: 'execution-flow',
              caption: 'Trace how control jumps between guarded execution, exception handlers, success-only `else`, and guaranteed `finally` cleanup.',
              nodes: [
                { label: 'try block', detail: 'Minimal risky operation', accent: 'blue' },
                { label: 'except / else', detail: 'Error branch OR clean-path branch', accent: 'yellow' },
                { label: 'finally', detail: 'Runs unconditionally', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Execute narrow try block',
                  caption: 'Keep only the operation that might raise (`int(raw)`) inside `try:` so unrelated bugs are not masked.',
                  codeLine: 'value = int(raw.strip())',
                  bindings: [
                    { label: 'raw', value: '" 42 "' , accent: 'neutral' },
                    { label: 'try status', value: 'Succeeded (no error)', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Branch to except or else',
                  caption: 'If an exception occurs, `except ValueError:` runs; if `try:` succeeds, `else:` runs cleanly.',
                  codeLine: 'else: result = value',
                  bindings: [
                    { label: 'except branch', value: 'Skipped', accent: 'neutral' },
                    { label: 'else branch', value: 'Executed', accent: 'yellow' },
                  ],
                },
                {
                  title: '3. Guarantee cleanup in finally',
                  caption: '`finally:` runs regardless of whether `try:` raised, succeeded, or returned.',
                  codeLine: 'finally: cleanup()',
                  bindings: [
                    { label: 'finally', value: 'Always executed', accent: 'blue' },
                    { label: 'return', value: '42', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f2-3',
              prompt: 'Predict the output of the self-documenting debug f-string `{status=}`.',
              code: `status = 404
ok = status == 200
if not ok:
    print(f"error: {status=}")`,
              options: ['error: 404', 'error: status=404', 'status=200', 'False'],
              expectedOutput: 'error: status=404',
              hint: 'Adding `=` inside `{status=}` prints both the variable name and its value.',
              explanation: 'Python 3.8+ f-string `=` specifier expands `{status=}` into `status=404`.',
            },
            fillInCode: {
              id: 'fill-f2-3',
              prompt: 'Fill in the comparison operator to catch zero or negative inputs before division.',
              codeTemplate: `value = -3
if value {{cmp}} 0:
    print("Rejected non-positive input")`,
              blanks: [
                { id: 'cmp', label: 'comparison operator', expected: '<=', acceptedValues: ['<=', '<'] },
              ],
              expectedOutputSnippet: 'Rejected non-positive input',
              hint: 'Check whether `value <= 0` at the function boundary.',
              explanation: 'Validating inputs early (`if value <= 0:`) prevents subtle downstream errors.',
            },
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
              hint: 'Think of `else:` as the "no exception occurred" continuation of `try:`.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'List Comprehension Evaluation Pipeline',
              kind: 'execution-flow',
              caption: 'Step through how `[n * n for n in nums if n % 2 == 0]` iterates, filters, and builds a new list.',
              nodes: [
                { label: 'for n in nums', detail: 'Iterate source elements', accent: 'blue' },
                { label: 'if n % 2 == 0', detail: 'Filter predicate', accent: 'yellow' },
                { label: 'n * n -> list', detail: 'Transform & append', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Draw items from iterable',
                  caption: 'Each integer from `[1, 2, 3, 4]` binds temporarily to `n` inside the comprehension scope.',
                  codeLine: 'for n in [1, 2, 3, 4]',
                  bindings: [
                    { label: 'source', value: '[1, 2, 3, 4]', accent: 'neutral' },
                    { label: 'n', value: '1 -> 2 -> 3 -> 4', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Apply optional filter guard',
                  caption: 'Only items passing `n % 2 == 0` (`2` and `4`) advance to the output expression.',
                  codeLine: 'if n % 2 == 0',
                  bindings: [
                    { label: 'kept', value: '2, 4', accent: 'yellow' },
                    { label: 'skipped', value: '1, 3', accent: 'neutral' },
                  ],
                },
                {
                  title: '3. Transform and collect output',
                  caption: 'The expression `n * n` evaluates for each kept item, returning `[4, 16]`.',
                  codeLine: 'squares = [4, 16]',
                  bindings: [
                    { label: 'squares', value: '[4, 16]', accent: 'blue' },
                    { label: 'nums (original)', value: '[1, 2, 3, 4]', accent: 'neutral' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f3-1',
              prompt: 'Predict the list produced by the filtered list comprehension.',
              code: `nums = [1, 2, 3, 4]
evens = [n * 10 for n in nums if n % 2 == 0]
print(evens)`,
              options: ['[10, 20, 30, 40]', '[20, 40]', '[2, 4]', '[40]'],
              expectedOutput: '[20, 40]',
              hint: 'Only even numbers (`n % 2 == 0`) pass the filter, and each is multiplied by `10`.',
              explanation: 'The comprehension filters to `2` and `4` and scales each by `10`, producing `[20, 40]`.',
            },
            fillInCode: {
              id: 'fill-f3-1',
              prompt: 'Unpack the 3-element tuple into `city, lat, lon` without indexing.',
              codeTemplate: `point = ("NYC", 40.71, -74.00)
city, lat, lon = {{src}}
print(f"{city}: {lat}")`,
              blanks: [
                { id: 'src', label: 'tuple variable', expected: 'point' },
              ],
              expectedOutputSnippet: 'NYC: 40.71',
              hint: 'Assign `city, lat, lon = point` on the right-hand side.',
              explanation: 'Sequence unpacking assigns each tuple position directly to its named target.',
            },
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
              hint: 'Parentheses alone only group arithmetic expressions; a comma creates a tuple.',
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
              caption: 'Inspect how CPython stores lists, dicts, and sets and why lookup costs differ.',
              nodes: [
                { label: 'list · O(n) search', detail: 'Contiguous pointers · ordered, duplicates allowed', accent: 'neutral' },
                { label: 'dict · O(1) key lookup', detail: 'Insertion-ordered key -> value hash table', accent: 'blue' },
                { label: 'set · O(1) membership', detail: 'Unique hashable items · union / intersection', accent: 'yellow' },
              ],
              steps: [
                {
                  title: '1. list: contiguous pointer array',
                  caption: 'Index access `items[i]` is O(1), but `x in items` scans element by element in O(n).',
                  codeLine: 'items = ["a", "b", "c"]',
                  bindings: [
                    { label: 'Index [0..2]', value: 'Contiguous slots', note: 'Direct offset arithmetic', accent: 'neutral' },
                    { label: 'Membership', value: 'O(n) linear scan', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. dict: hash-table key mapping',
                  caption: 'Keys are hashed directly to table slots, giving O(1) average lookup and insertion order preservation.',
                  codeLine: 'counts = {"py": 3, "rs": 1}',
                  bindings: [
                    { label: 'hash("py")', value: 'Slot -> value 3', note: 'O(1) average lookup', accent: 'blue' },
                    { label: 'Key constraint', value: 'Must be hashable', accent: 'yellow' },
                  ],
                },
                {
                  title: '3. set: deduplicated hash membership',
                  caption: 'Sets drop duplicates automatically and support fast `&` intersection and `|` union.',
                  codeLine: 'unique = {"a", "b"}',
                  bindings: [
                    { label: 'x in unique', value: 'O(1) average time', accent: 'yellow' },
                    { label: 'Algebra', value: 'a & b, a | b, a - b', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f3-2',
              prompt: 'Predict the output of `counts.get("go", 0)` and `len(set(["a", "b", "a"]))`.',
              code: `counts = {"py": 3, "rs": 1}
print(counts.get("go", 0), len(set(["a", "b", "a"])))`,
              options: ['None 3', '0 2', '0 3', 'KeyError'],
              expectedOutput: '0 2',
              hint: '`.get("go", 0)` returns default `0` for missing keys, and `set(...)` removes duplicates.',
              explanation: 'Missing key `"go"` returns `0`, and `set(["a", "b", "a"])` contains 2 unique elements (`"a"`, `"b"`).',
            },
            fillInCode: {
              id: 'fill-f3-2',
              prompt: 'Safely read `"timeout"` with fallback `30` instead of risking a `KeyError`.',
              codeTemplate: `config = {"retries": 3}
timeout = config.{{method}}("timeout", 30)
print(f"timeout={timeout}")`,
              blanks: [
                { id: 'method', label: 'dict lookup method', expected: 'get' },
              ],
              expectedOutputSnippet: 'timeout=30',
              hint: 'Dictionaries expose `.get(key, default)` for safe lookups.',
              explanation: '`config.get("timeout", 30)` returns `30` when `"timeout"` is absent.',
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
              hint: 'Sequence types scan linearly O(n), whereas hash-based containers jump straight to the slot.',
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
            visualExplanation: {
              title: 'Context Manager Lifecycle (`with`)',
              kind: 'execution-flow',
              caption: 'Step through how `__enter__` acquires the file handle and `__exit__` closes it safely even when errors happen.',
              nodes: [
                { label: '__enter__()', detail: 'Opens file & binds `as f`', accent: 'blue' },
                { label: 'Body block', detail: 'Reads or writes UTF-8 data', accent: 'yellow' },
                { label: '__exit__()', detail: 'Guaranteed close()', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Acquire resource via __enter__',
                  caption: '`with open(..., encoding="utf-8") as f:` opens the file descriptor and binds it to `f`.',
                  codeLine: 'with open("config.json", encoding="utf-8") as f:',
                  bindings: [
                    { label: 'f.closed', value: 'False', accent: 'blue' },
                    { label: 'encoding', value: '"utf-8"', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Execute indented I/O block',
                  caption: 'Read or write JSON data while the handle stays open inside the `with` suite.',
                  codeLine: 'data = json.load(f)',
                  bindings: [
                    { label: 'data', value: 'dict[str, Any]', accent: 'yellow' },
                    { label: 'f.closed', value: 'False (active)', accent: 'blue' },
                  ],
                },
                {
                  title: '3. Automatic __exit__ cleanup',
                  caption: 'As soon as execution leaves the block—normally or via an exception—Python closes `f`.',
                  codeLine: '# outside with block',
                  bindings: [
                    { label: 'f.closed', value: 'True', accent: 'blue' },
                    { label: 'leaked descriptors', value: '0', accent: 'neutral' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f4-1',
              prompt: 'Predict the values extracted from the configuration dictionary.',
              code: `record = {"mode": "utf-8", "lines": 12}
print(record.get("mode"), record["lines"] * 2)`,
              options: ['utf-8 24', 'None 24', 'utf-8 12', 'KeyError'],
              expectedOutput: 'utf-8 24',
              hint: '`record.get("mode")` returns `"utf-8"` and `record["lines"] * 2` doubles `12`.',
              explanation: 'Reading `"mode"` returns `"utf-8"` and doubling `12` yields `24`, printing `utf-8 24`.',
            },
            fillInCode: {
              id: 'fill-f4-1',
              prompt: 'Set the explicit cross-platform UTF-8 encoding string literal.',
              codeTemplate: `encoding = {{enc}}
print(f"safe-{encoding}")`,
              blanks: [
                { id: 'enc', label: 'UTF-8 string literal', expected: '"utf-8"', acceptedValues: ['"utf-8"', "'utf-8'"] },
              ],
              expectedOutputSnippet: 'safe-utf-8',
              hint: 'Pass the quoted string `"utf-8"` (including quotes).',
              explanation: 'Explicitly setting `encoding="utf-8"` avoids OS locale mismatches across Windows, macOS, and Linux.',
            },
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
              hint: 'Consider what happens if an error happens between `open()` and `f.close()`.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Module Import vs. Direct Script Execution',
              kind: 'execution-flow',
              caption: 'Compare how Python sets `__name__` when running a file directly versus importing it from tests or another module.',
              nodes: [
                { label: 'python cli_entry.py', detail: '__name__ == "__main__"', accent: 'blue' },
                { label: 'import cli_entry', detail: '__name__ == "cli_entry"', accent: 'yellow' },
                { label: 'Guard check', detail: 'Runs main() only on direct execution', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Imported as a reusable module',
                  caption: 'When tests execute `import cli_entry`, Python loads `circle_area` and sets `__name__ = "cli_entry"`.',
                  codeLine: 'import cli_entry',
                  bindings: [
                    { label: '__name__', value: '"cli_entry"', accent: 'yellow' },
                    { label: 'main() called?', value: 'Skipped safely', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Run directly from the CLI',
                  caption: 'Running `python cli_entry.py` sets `__name__ = "__main__"`, triggering the guarded entry point.',
                  codeLine: 'if __name__ == "__main__": main()',
                  bindings: [
                    { label: '__name__', value: '"__main__"', accent: 'blue' },
                    { label: 'main() called?', value: 'Executed', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-f4-2',
              prompt: 'Trace the guarded script entry point and predict the printed number.',
              code: `def area(r):
    return 3 * r * r

module_name = "__main__"
if module_name == "__main__":
    print(area(4))`,
              options: ['12', '48', 'None', '__main__'],
              expectedOutput: '48',
              hint: 'When `module_name == "__main__"`, `area(4)` runs `3 * 4 * 4`.',
              explanation: 'Because the guard evaluates to True, `area(4)` executes and prints `48`.',
            },
            fillInCode: {
              id: 'fill-f4-2',
              prompt: 'Complete the special module variable name used in Python’s script entry-point guard.',
              codeTemplate: `current_module = "__main__"
if {{lhs}} == "__main__":
    print("Entry point ready")`,
              blanks: [
                { id: 'lhs', label: 'module variable', expected: 'current_module', acceptedValues: ['current_module', '__name__'] },
              ],
              expectedOutputSnippet: 'Entry point ready',
              hint: 'Check `current_module` against `"__main__"` (just like `if __name__ == "__main__":`).',
              explanation: 'Guarding `main()` behind `if __name__ == "__main__":` lets tests import functions safely without side effects.',
            },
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
              hint: 'Only the top-level entry script receives `"__main__"`; imported modules receive their module name.',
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
                  runnable: true,
                },
                callout: {
                  title: 'Why slots=True + frozen=True pairs well',
                  body: '`frozen=True` prevents accidental field mutation and synthesizes `__hash__`, while `slots=True` removes the per-instance `__dict__` hash map.',
                  tone: 'tip',
                },
              },
            ],
            visualExplanation: {
              title: 'Dataclass Memory Layout: __dict__ vs. __slots__',
              kind: 'memory-model',
              caption: 'Compare how standard class instances allocate a dynamic dictionary versus compact slotted descriptors.',
              nodes: [
                { label: 'Standard Class', detail: 'Allocates per-object __dict__', accent: 'neutral' },
                { label: '@dataclass(slots=True)', detail: 'Fixed C-struct field offsets', accent: 'blue' },
                { label: 'frozen=True', detail: 'Read-only + generated __hash__', accent: 'yellow' },
              ],
              steps: [
                {
                  title: '1. Class body parsed with field annotations',
                  caption: '`@dataclass` inspects `x: float`, `y: float`, `z: float = 0.0` at decoration time.',
                  codeLine: '@dataclass(frozen=True, slots=True)',
                  bindings: [
                    { label: 'Generated methods', value: '__init__, __repr__, __eq__, __hash__', accent: 'blue' },
                    { label: 'Default field', value: 'z = 0.0', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Instantiate slotted Point3D',
                  caption: 'Each instance stores `x`, `y`, `z` directly in fixed descriptor slots instead of a per-instance `__dict__`.',
                  codeLine: 'p = Point3D(3.0, 4.0)',
                  bindings: [
                    { label: 'p', value: 'Point3D(x=3.0, y=4.0, z=0.0)', accent: 'yellow' },
                    { label: 'hasattr(p, "__dict__")', value: 'False', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-i1-1',
              prompt: 'Trace the helper computing squared Euclidean norm for a 3D point and predict stdout.',
              code: `def norm_sq(x, y, z=0):
    return x * x + y * y + z * z

print(norm_sq(3, 4))`,
              options: ['7', '25', '5', '12'],
              expectedOutput: '25',
              hint: '`z` defaults to `0`, so `3*3 + 4*4 + 0*0` runs.',
              explanation: 'Using default `z=0`, `3**2 + 4**2 = 9 + 16 = 25`.',
            },
            fillInCode: {
              id: 'fill-i1-1',
              prompt: 'Provide the default z-coordinate `0` and compute the Manhattan distance sum `x + y + z`.',
              codeTemplate: `def coord_sum(x, y, z={{z_def}}):
    return x + y + z

print(coord_sum(3, 4))`,
              blanks: [
                { id: 'z_def', label: 'default z value', expected: '0', acceptedValues: ['0', '0.0'] },
              ],
              expectedOutputSnippet: '7',
              hint: 'Default `z` to `0` so 2D calls omit the third coordinate cleanly.',
              explanation: 'Defaulting `z=0` lets callers construct 2D points while preserving 3D support.',
            },
            exercise: {
              prompt: 'Define `status = "frozen-dataclass"` and print `Model ready: frozen-dataclass`.',
              starterCode: `status = "mutable"
print(f"Model ready: {status}")`,
              expectedOutputSnippet: 'Model ready: frozen-dataclass',
              solutionCode: `status = "frozen-dataclass"
print(f"Model ready: {status}")`,
              hint: 'Update `status` to `"frozen-dataclass"`.',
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
              hint: 'Immutability allows dataclass instances to be stored safely as dictionary keys or set items.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Structured Concurrency TaskGroup Lifecycle',
              kind: 'execution-flow',
              caption: 'Track how `async with asyncio.TaskGroup()` bounds sibling task lifetimes and propagates failures cleanly.',
              nodes: [
                { label: 'Enter TaskGroup', detail: 'Schedules t1 & t2 on loop', accent: 'blue' },
                { label: 'Suspend at await', detail: 'Cooperative yield between tasks', accent: 'yellow' },
                { label: 'Exit TaskGroup', detail: 'All sibling tasks settled', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Spawn tasks inside the TaskGroup block',
                  caption: 'Both `t1` and `t2` register with the active TaskGroup scope rather than floating detached.',
                  codeLine: 't1 = tg.create_task(fetch_metric("cpu", 0.1))',
                  bindings: [
                    { label: 't1 ("cpu")', value: 'Scheduled', accent: 'blue' },
                    { label: 't2 ("mem")', value: 'Scheduled', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Concurrent I/O waiting',
                  caption: 'While `t1` awaits, the event loop switches immediately to advance `t2`.',
                  codeLine: 'await asyncio.sleep(delay)',
                  bindings: [
                    { label: 'Event loop', value: 'Running t2 while t1 waits', accent: 'yellow' },
                    { label: 'Wall-clock time', value: '~0.1s (overlapped)', accent: 'blue' },
                  ],
                },
                {
                  title: '3. Structured join or group cancellation',
                  caption: 'Exiting `async with tg:` waits until every task completes (or cancels siblings on error).',
                  codeLine: 'print(t1.result(), t2.result())',
                  bindings: [
                    { label: 't1.result()', value: "('cpu', 99.4)", accent: 'yellow' },
                    { label: 't2.result()', value: "('mem', 99.4)", accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-a1-1',
              prompt: 'Suppose two tasks each take 100ms. Predict overlapped async latency vs sequential total.',
              code: `t1_ms = 100
t2_ms = 100
overlapped = max(t1_ms, t2_ms)
print(overlapped, t1_ms + t2_ms)`,
              options: ['100 100', '100 200', '200 200', '50 200'],
              expectedOutput: '100 200',
              hint: 'Concurrent I/O tasks run while others await, taking `max(t1, t2)` instead of summing.',
              explanation: 'Overlapping two 100ms I/O waits completes in `100` ms rather than `200` ms.',
            },
            fillInCode: {
              id: 'fill-a1-1',
              prompt: 'Complete the elapsed concurrent time calculation using Python’s built-in `max` function.',
              codeTemplate: `latencies = [120, 85, 140]
wall_ms = {{agg}}(latencies)
print(f"Concurrent wall time: {wall_ms}ms")`,
              blanks: [
                { id: 'agg', label: 'built-in function', expected: 'max' },
              ],
              expectedOutputSnippet: '140ms',
              hint: 'Non-blocking tasks overlap, so total wall time tracks the slowest task (`max`).',
              explanation: 'Overlapping independent I/O awaits reduces wall-clock latency from the sum (`345ms`) to `max` (`140ms`).',
            },
            exercise: {
              prompt: 'Print the concurrency model label used by asyncio: `cooperative-event-loop`.',
              starterCode: `model = "thread-pool"
print(model)`,
              expectedOutputSnippet: 'cooperative-event-loop',
              solutionCode: `model = "cooperative-event-loop"
print(model)`,
              hint: 'Set `model = "cooperative-event-loop"`.',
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
              hint: '`time.sleep` is synchronous—it never hits an `await` suspension point.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'list.pop(0) vs. deque.popleft()',
              kind: 'array-layout',
              caption: 'Contrast O(n) contiguous pointer shifting against O(1) doubly-linked block head advancement.',
              nodes: [
                { label: 'list.pop(0) · O(n)', detail: 'Shifts all trailing pointers left', accent: 'yellow' },
                { label: 'deque.popleft() · O(1)', detail: 'Advances head pointer directly', accent: 'blue' },
                { label: 'heapq · O(log n)', detail: 'Binary min-heap priority queue', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Enqueue tail items',
                  caption: 'Both `list.append()` and `deque.append()` append at the tail in O(1) time.',
                  codeLine: 'queue.append("node_c")',
                  bindings: [
                    { label: 'queue', value: '["node_a", "node_b", "node_c"]', accent: 'blue' },
                    { label: 'append cost', value: 'O(1)', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Dequeue from front',
                  caption: '`deque.popleft()` pops `"node_a"` by moving the head block cursor without copying `"node_b"` or `"node_c"`.',
                  codeLine: 'first = queue.popleft()',
                  bindings: [
                    { label: 'first', value: '"node_a"', accent: 'yellow' },
                    { label: 'Remaining', value: '["node_b", "node_c"] (len=2)', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-cs1-1',
              prompt: 'Trace two tail appends and inspect slice `items[1:]` after removing index 0.',
              code: `items = ["a", "b"]
items.append("c")
rest = items[1:]
print(items[0], len(rest))`,
              options: ['a 2', 'b 2', 'a 3', 'c 1'],
              expectedOutput: 'a 2',
              hint: '`items` grows to `["a", "b", "c"]`, and `items[1:]` contains `["b", "c"]`.',
              explanation: '`items[0]` is `"a"` and `items[1:]` has length `2`.',
            },
            fillInCode: {
              id: 'fill-cs1-1',
              prompt: 'Pop the last element of the stack in O(1) time using `.pop()` on `stack`.',
              codeTemplate: `stack = [10, 20, 30]
tail = stack[-1]
prefix = stack[:{{stop_idx}}]
print(tail, len(prefix))`,
              blanks: [
                { id: 'stop_idx', label: 'slice stop index', expected: '-1', acceptedValues: ['-1', '2'] },
              ],
              expectedOutputSnippet: '30 2',
              hint: 'Slice `stack[:-1]` to keep every item except the popped tail.',
              explanation: 'Negative slice `stack[:-1]` yields `[10, 20]` while `stack[-1]` reads `30`.',
            },
            exercise: {
              prompt: 'Print the Big-O complexity of dictionary key lookup: `O(1)`.',
              starterCode: `complexity = "O(n)"
print(complexity)`,
              expectedOutputSnippet: 'O(1)',
              solutionCode: `complexity = "O(1)"
print(complexity)`,
              hint: 'Change `complexity` to `"O(1)"`.',
            },
            knowledgeCheck: {
              id: 'kc-cs1-1',
              prompt: 'Which standard library module provides a binary min-heap over a Python list?',
              options: ['bisect', 'heapq', 'array', 'functools'],
              correctIndex: 1,
              hint: 'Look for the module whose name combines "heap" and "queue".',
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

print(apply_discount(99.0, 0.15))`,
                  output: `84.15`,
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Pytest Isolation & CI Quality Gate',
              kind: 'execution-flow',
              caption: 'See how `pyproject.toml` configures linting (`ruff`), type checks (`mypy`), and isolated `pytest` fixtures.',
              nodes: [
                { label: 'ruff check', detail: 'Fast style & lint verification', accent: 'blue' },
                { label: 'mypy / pyright', detail: 'Static type contract check', accent: 'yellow' },
                { label: 'pytest', detail: 'Parametrized unit tests', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Configure unified tool rules in pyproject.toml',
                  caption: 'Dependencies, ruff rules, and pytest options live in one PEP 621 file.',
                  codeLine: '[project] name = "pricing-engine"',
                  bindings: [
                    { label: 'Metadata', value: 'PEP 621 [project]', accent: 'blue' },
                    { label: 'Build backend', value: 'PEP 517', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Validate boundary guards with pytest',
                  caption: 'Parametrized test cases verify both nominal discounts and invalid negative rates.',
                  codeLine: 'assert apply_discount(99.0, 0.15) == 84.15',
                  bindings: [
                    { label: 'Nominal (0.15)', value: '84.15 -> Pass', accent: 'yellow' },
                    { label: 'Invalid (-0.1)', value: 'ValueError -> Pass', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-se1-1',
              prompt: 'Trace `apply_discount(200, 0.25)` and predict the printed price.',
              code: `def apply_discount(price, rate):
    return round(price * (1 - rate), 2)

print(apply_discount(200, 0.25))`,
              options: ['50', '150', '175', '250'],
              expectedOutput: '150',
              hint: 'A 25% discount leaves `75%` (`0.75`) of `200`.',
              explanation: '`200 * (1 - 0.25) = 150`.',
            },
            fillInCode: {
              id: 'fill-se1-1',
              prompt: 'Complete the range guard checking whether `rate` stays inside `[0.0, 1.0]`.',
              codeTemplate: `rate = 0.2
valid = 0.0 <= {{var}} <= 1.0
print("Valid rate?", valid)`,
              blanks: [
                { id: 'var', label: 'variable name', expected: 'rate' },
              ],
              expectedOutputSnippet: 'Valid rate? True',
              hint: 'Use a chained comparison `0.0 <= rate <= 1.0`.',
              explanation: 'Chained boundary checks verify `rate` lies cleanly inside the unit interval.',
            },
            exercise: {
              prompt: 'Print the standard Python metadata manifest filename: `pyproject.toml`.',
              starterCode: `manifest = "setup.py"
print(manifest)`,
              expectedOutputSnippet: 'pyproject.toml',
              solutionCode: `manifest = "pyproject.toml"
print(manifest)`,
              hint: 'Update `manifest` to `"pyproject.toml"`.',
            },
            knowledgeCheck: {
              id: 'kc-se1-1',
              prompt: 'Which PEP standardized project metadata inside `pyproject.toml`?',
              options: ['PEP 8', 'PEP 20', 'PEP 621', 'PEP 484'],
              correctIndex: 2,
              hint: 'PEP 8 is style, PEP 484 is type hints, and PEP 621 governs `[project]` metadata.',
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
                  runnable: true,
                },
                callout: {
                  title: 'Contiguous memory unlocks SIMD speed',
                  body: 'Unlike Python lists of boxed `PyFloat` heap objects, a NumPy `float64` `ndarray` packs raw 8-byte IEEE-754 floats contiguously so C/SIMD loops vectorize without Python bytecode dispatch.',
                  tone: 'tip',
                },
              },
            ],
            visualExplanation: {
              title: 'NumPy Broadcasting Alignment',
              kind: 'array-layout',
              caption: 'Inspect how NumPy aligns trailing dimensions right-to-left when adding a `(4,)` bias vector to a `(3, 4)` matrix.',
              nodes: [
                { label: 'Matrix A (3, 4)', detail: '3 rows × 4 columns', accent: 'blue' },
                { label: 'Vector b (4,)', detail: 'Broadcast to (1, 4) -> (3, 4)', accent: 'yellow' },
                { label: 'Result (3, 4)', detail: 'Zero data copy on b', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Align shapes from the trailing axis',
                  caption: 'NumPy pads leading missing dimensions with `1`: `(4,)` aligns as `(1, 4)` under `(3, 4)`.',
                  codeLine: 'A.shape == (3, 4); b.shape == (4,)',
                  bindings: [
                    { label: 'Axis 1 (cols)', value: '4 == 4 (Match)', accent: 'blue' },
                    { label: 'Axis 0 (rows)', value: '3 vs 1 (Stretch)', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Virtual stride-0 broadcast across rows',
                  caption: 'Instead of duplicating `b` 3 times in RAM, NumPy sets stride=0 along axis 0 and computes `A + b` directly.',
                  codeLine: 'C = A + b  # shape (3, 4)',
                  bindings: [
                    { label: 'C.shape', value: '(3, 4)', accent: 'blue' },
                    { label: 'Extra memory for b', value: '0 bytes', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-sci1-1',
              prompt: 'Trace element-wise vector scaling `[x * 2 + 1 for x in vec]` and predict stdout.',
              code: `vec = [1, 3, 5]
scaled = [x * 2 + 1 for x in vec]
print(scaled, sum(scaled))`,
              options: ['[2, 6, 10] 18', '[3, 7, 11] 21', '[3, 7, 11] 9', '[1, 3, 5] 9'],
              expectedOutput: '[3, 7, 11] 21',
              hint: 'Apply `x * 2 + 1` to 1, 3, 5, then sum the resulting values.',
              explanation: 'Scaling produces `[3, 7, 11]`, whose sum is `21`.',
            },
            fillInCode: {
              id: 'fill-sci1-1',
              prompt: 'Complete the element-wise broadcast shift subtracting the mean `mu = 4` from every reading.',
              codeTemplate: `readings = [2, 4, 6]
mu = 4
centered = [x {{op}} mu for x in readings]
print(centered)`,
              blanks: [
                { id: 'op', label: 'subtraction operator', expected: '-' },
              ],
              expectedOutputSnippet: '[-2, 0, 2]',
              hint: 'Subtract `mu` from each `x` (`x - mu`).',
              explanation: 'Centering subtracts the mean `4` from `[2, 4, 6]`, yielding `[-2, 0, 2]`.',
            },
            exercise: {
              prompt: 'Given `vals = [10, 20, 30, 40]`, compute and print the mean (`sum(vals) / len(vals)` -> `25`).',
              starterCode: `vals = [10, 20, 30, 40]
mean_val = 0
print(mean_val)`,
              expectedOutputSnippet: '25',
              solutionCode: `vals = [10, 20, 30, 40]
mean_val = sum(vals) / len(vals)
print(mean_val)`,
              hint: 'Divide `sum(vals)` by `len(vals)`.',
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
              hint: 'Compare dimensions from right to left (`4` matches `4`).',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Split-Apply-Combine Pipeline',
              kind: 'execution-flow',
              caption: 'Trace how `groupby("track")["hours"].sum()` partitions rows, aggregates groups, and recombines one tidy table.',
              nodes: [
                { label: 'Split by key', detail: 'Partition rows by "track"', accent: 'blue' },
                { label: 'Apply .sum()', detail: 'Sum hours per bucket', accent: 'yellow' },
                { label: 'Combine table', detail: 'One summary row per track', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Split observations into groups',
                  caption: 'Rows sharing `"core"` (`12`, `8`), `"science"` (`18`), and `"ai"` (`22`) form separate buckets.',
                  codeLine: 'df.groupby("track")',
                  bindings: [
                    { label: 'core bucket', value: '[12, 8]', accent: 'blue' },
                    { label: 'science / ai', value: '[18] / [22]', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Apply reduction & combine',
                  caption: '`.sum()` collapses each group to a scalar and emits one clean tidy row per track.',
                  codeLine: 'summary = ...["hours"].sum()',
                  bindings: [
                    { label: 'ai', value: '22', accent: 'yellow' },
                    { label: 'core / science', value: '20 / 18', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-ds1-1',
              prompt: 'Trace aggregating total study hours for `"core"` records and predict stdout.',
              code: `tracks = ["core", "science", "core"]
hours = [12, 18, 8]
core_total = 0
for i in range(len(tracks)):
    if tracks[i] == "core":
        core_total += hours[i]
print("core:", core_total)`,
              options: ['core: 12', 'core: 20', 'core: 38', 'core: 8'],
              expectedOutput: 'core: 20',
              hint: 'Only rows matching `tracks[i] == "core"` (`12` and `8`) contribute to `core_total`.',
              explanation: 'Split-apply-combine sums the matching `"core"` observations (`12 + 8 = 20`).',
            },
            fillInCode: {
              id: 'fill-ds1-1',
              prompt: 'Complete the analytical accumulator to sum `hours` across cohort rows.',
              codeTemplate: `hours = [12, 18, 8, 22]
total_hours = {{fn}}(hours)
print(f"Total: {total_hours}")`,
              blanks: [
                { id: 'fn', label: 'aggregation function', expected: 'sum' },
              ],
              expectedOutputSnippet: 'Total: 60',
              hint: 'Use Python’s built-in `sum(...)` reduction on the list of numeric values.',
              explanation: '`sum([12, 18, 8, 22])` totals `60` hours across all tracks.',
            },
            exercise: {
              prompt: 'Sum the cohort hours `[12, 18, 8, 22]` and print `Total: 60`.',
              starterCode: `hours = [12, 18, 8, 22]
total = 0
print(f"Total: {total}")`,
              expectedOutputSnippet: 'Total: 60',
              solutionCode: `hours = [12, 18, 8, 22]
total = sum(hours)
print(f"Total: {total}")`,
              hint: 'Replace `0` with `sum(hours)`.',
            },
            knowledgeCheck: {
              id: 'kc-ds1-1',
              prompt: 'What problem does method chaining with .assign() prevent in Pandas?',
              options: [
                'Chained-assignment SettingWithCopyWarning ambiguity',
                'CSV file encoding errors',
                'Missing Python type annotations',
                'Slow integer division',
              ],
              correctIndex: 0,
              hint: 'Chaining avoids mutating views of slices in place.',
              explanation: '.assign() returns a clear derived DataFrame copy instead of mutating ambiguous slices.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'A* Priority Evaluation f(n) = g(n) + h(n)',
              kind: 'execution-flow',
              caption: 'Track how exact path cost `g(n)` combines with admissible estimate `h(n)` to prioritize grid nodes.',
              nodes: [
                { label: 'g(n) · Known cost', detail: 'Exact steps from start', accent: 'blue' },
                { label: 'h(n) · Heuristic', detail: 'Optimistic Manhattan lower bound', accent: 'yellow' },
                { label: 'f(n) = g + h', detail: 'Min-heap priority score', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Measure exact distance traveled g(n)',
                  caption: 'Each orthogonal step from `(0, 0)` increments exact path cost `g(n)` by `1`.',
                  codeLine: 'g_score = 3',
                  bindings: [
                    { label: 'Current cell', value: '(1, 2)', accent: 'blue' },
                    { label: 'g(n)', value: '3', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Add optimistic remaining distance h(n)',
                  caption: 'Manhattan distance `|1-5| + |2-7| = 9` never overestimates grid movement.',
                  codeLine: 'f_score = g_score + manhattan((1, 2), (5, 7))',
                  bindings: [
                    { label: 'h(n)', value: '9', accent: 'yellow' },
                    { label: 'f(n)', value: '12', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-ai1-1',
              prompt: 'Compute total A* priority `f = g + h` with Manhattan heuristic on a grid.',
              code: `g = 4
h = abs(2 - 5) + abs(1 - 6)
f = g + h
print(h, f)`,
              options: ['8 12', '7 11', '8 8', '2 6'],
              expectedOutput: '8 12',
              hint: '`abs(2 - 5) = 3` and `abs(1 - 6) = 5`, so `h = 8`.',
              explanation: 'Manhattan `h = 3 + 5 = 8`, and total priority `f = 4 + 8 = 12`.',
            },
            fillInCode: {
              id: 'fill-ai1-1',
              prompt: 'Complete the Manhattan distance helper using `abs` for both coordinate axes.',
              codeTemplate: `dx = {{fn}}(1 - 5)
dy = abs(2 - 7)
print("Manhattan:", dx + dy)`,
              blanks: [
                { id: 'fn', label: 'absolute value function', expected: 'abs' },
              ],
              expectedOutputSnippet: 'Manhattan: 9',
              hint: 'Use Python’s built-in `abs(...)` to measure unsigned grid differences.',
              explanation: '`abs(-4) + abs(-5)` equals `9`.',
            },
            exercise: {
              prompt: 'Compute and print `abs(1 - 5) + abs(2 - 7)` as `Distance: 9`.',
              starterCode: `dist = 0
print(f"Distance: {dist}")`,
              expectedOutputSnippet: 'Distance: 9',
              solutionCode: `dist = abs(1 - 5) + abs(2 - 7)
print(f"Distance: {dist}")`,
              hint: 'Assign `dist = abs(1 - 5) + abs(2 - 7)`.',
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
              hint: 'A* guarantees optimality only when the estimate is optimistic (lower bound).',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Leakage-Free Cross-Validation Fold Flow',
              kind: 'execution-flow',
              caption: 'Verify why scaler parameters (`mean`, `std`) are fit strictly on training folds and only applied via `.transform()` to validation folds.',
              nodes: [
                { label: 'Train fold (4/5)', detail: 'fit_transform() learns mu, sigma', accent: 'blue' },
                { label: 'Validation fold (1/5)', detail: 'transform() reuses train mu, sigma', accent: 'yellow' },
                { label: 'Unbiased CV score', detail: 'Zero validation leakage', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Fit preprocessing strictly on train fold',
                  caption: '`Pipeline.fit(X_train, y_train)` computes `mu` and `sigma` using training samples alone.',
                  codeLine: 'scaler.fit_transform(X_train)',
                  bindings: [
                    { label: 'Train mean (mu)', value: 'Learned from X_train', accent: 'blue' },
                    { label: 'X_val touched?', value: 'No (isolated)', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Transform validation fold with frozen stats',
                  caption: 'Validation features are scaled using training `mu` and `sigma` without peeking at `X_val` distribution.',
                  codeLine: 'scaler.transform(X_val)',
                  bindings: [
                    { label: 'Applied mu / sigma', value: 'Frozen from train', accent: 'yellow' },
                    { label: 'Leakage risk', value: 'Eliminated', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-ml1-1',
              prompt: 'Trace standardizing a single test observation `x_val = 20` using train statistics `mu = 10`, `sigma = 5`.',
              code: `train_mu = 10
train_sigma = 5
x_val = 20
z_val = (x_val - train_mu) / train_sigma
print("z_score:", z_val)`,
              options: ['z_score: 1', 'z_score: 2', 'z_score: 4', 'z_score: 10'],
              expectedOutput: 'z_score: 2',
              hint: 'Compute `(20 - 10) / 5`.',
              explanation: 'Standardization scales `(20 - 10) / 5 = 2`.',
            },
            fillInCode: {
              id: 'fill-ml1-1',
              prompt: 'Complete the min-max feature normalization formula `(x - x_min) / (x_max - x_min)`.',
              codeTemplate: `x_min = 10
x_max = 50
x = 30
scaled = (x - x_min) / (x_max {{op}} x_min)
print("scaled:", scaled)`,
              blanks: [
                { id: 'op', label: 'range operator', expected: '-' },
              ],
              expectedOutputSnippet: '0.5',
              hint: 'Divide by the training span `x_max - x_min`.',
              explanation: '`(30 - 10) / (50 - 10) = 20 / 40 = 0.5`.',
            },
            exercise: {
              prompt: 'Print `leakage-free-pipeline` to confirm pipeline isolation.',
              starterCode: `status = "unverified"
print(status)`,
              expectedOutputSnippet: 'leakage-free-pipeline',
              solutionCode: `status = "leakage-free-pipeline"
print(status)`,
              hint: 'Set `status = "leakage-free-pipeline"`.',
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
              hint: 'Think about what leaks if you compute the global mean and standard deviation before splitting.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'PyTorch Training Step Lifecycle',
              kind: 'execution-flow',
              caption: 'Follow one forward-backward-update iteration across computation graph construction and gradient clearing.',
              nodes: [
                { label: '1. zero_grad()', detail: 'Clear previous .grad buffers', accent: 'neutral' },
                { label: '2. loss.backward()', detail: 'Backprop gradients along DAG', accent: 'blue' },
                { label: '3. optimizer.step()', detail: 'Update weights w -= lr * grad', accent: 'yellow' },
              ],
              steps: [
                {
                  title: '1. Forward pass builds dynamic graph',
                  caption: 'Computing `y = x ** 2 + 4 * x` at `x = 3.0` evaluates `y = 21.0` while recording backward ops.',
                  codeLine: 'y = x ** 2 + 4 * x',
                  bindings: [
                    { label: 'x', value: '3.0 (requires_grad=True)', accent: 'blue' },
                    { label: 'y', value: '21.0', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Backward pass populates .grad',
                  caption: '`y.backward()` evaluates `dy/dx = 2x + 4 = 10.0` and adds it to `x.grad`.',
                  codeLine: 'y.backward()',
                  bindings: [
                    { label: 'x.grad', value: '10.0', accent: 'yellow' },
                    { label: 'Next step rule', value: 'Call zero_grad() before next batch', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-dl1-1',
              prompt: 'Simulate gradient descent parameter update `w = w - lr * grad` over 1 step.',
              code: `w = 5.0
lr = 0.1
grad = 10.0
w = w - lr * grad
print("updated w:", w)`,
              options: ['updated w: 4', 'updated w: 6', 'updated w: 4.9', 'updated w: 5'],
              expectedOutput: 'updated w: 4',
              hint: '`0.1 * 10.0 = 1.0`, subtracted from `5.0`.',
              explanation: '`5.0 - 0.1 * 10.0 = 4.0`.',
            },
            fillInCode: {
              id: 'fill-dl1-1',
              prompt: 'Apply the gradient descent sign (`-` or `+`) to move weight `w` downhill against the positive gradient.',
              codeTemplate: `w = 2.0
lr = 0.5
grad = 2.0
w_next = w {{sign}} lr * grad
print(f"w_next={w_next}")`,
              blanks: [
                { id: 'sign', label: 'descent operator', expected: '-' },
              ],
              expectedOutputSnippet: 'w_next=1',
              hint: 'Gradient descent subtracts `lr * grad` from `w`.',
              explanation: 'Stepping opposite the gradient (`w - lr * grad`) reduces loss.',
            },
            exercise: {
              prompt: 'Compute the analytical derivative `2 * x + 4` at `x = 3` and print `dy/dx: 10`.',
              starterCode: `x = 3
grad = 0
print(f"dy/dx: {grad}")`,
              expectedOutputSnippet: 'dy/dx: 10',
              solutionCode: `x = 3
grad = 2 * x + 4
print(f"dy/dx: {grad}")`,
              hint: 'Assign `grad = 2 * x + 4`.',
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
              hint: 'Accumulating gradients is intentional for micro-batching, so you clear `.grad` manually per step.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'FastAPI Request Validation Pipeline',
              kind: 'execution-flow',
              caption: 'See how ASGI dispatches JSON payloads through Pydantic schema validation before executing route handlers.',
              nodes: [
                { label: 'HTTP JSON Request', detail: 'Raw payload via ASGI', accent: 'neutral' },
                { label: 'Pydantic BaseModel', detail: 'Validates types & Field constraints', accent: 'blue' },
                { label: '200 Handler / 422 Error', detail: 'Typed model or structured rejection', accent: 'yellow' },
              ],
              steps: [
                {
                  title: '1. Parse & validate incoming schema',
                  caption: 'Pydantic checks `len(title) >= 3` and `0 < duration_min <= 180` automatically.',
                  codeLine: 'payload = LessonCreate(title="Async", duration_min=18)',
                  bindings: [
                    { label: 'title check', value: 'len("Async") == 5 >= 3', accent: 'blue' },
                    { label: 'duration_min', value: '18 in (0, 180]', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Dispatch to async route handler',
                  caption: 'Valid models enter `create_lesson(payload)`; invalid payloads short-circuit with HTTP `422`.',
                  codeLine: 'return {"status": "created", "title": payload.title}',
                  bindings: [
                    { label: 'Valid response', value: 'HTTP 200 / 201 JSON', accent: 'blue' },
                    { label: 'Invalid response', value: 'HTTP 422 Validation Error', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-web1-1',
              prompt: 'Trace the validation helper matching `LessonCreate` field constraints and predict stdout.',
              code: `title = "Async"
duration = 18
ok = len(title) >= 3 and 0 < duration <= 180
if ok:
    status = 201
else:
    status = 422
print(ok, status)`,
              options: ['False 422', 'True 201', 'True 422', 'False 201'],
              expectedOutput: 'True 201',
              hint: '`"Async"` has length 5 (`>= 3`) and `18` is between 0 and 180.',
              explanation: 'Both `Field` rules pass, so `ok` is `True` and the handler returns HTTP `201`.',
            },
            fillInCode: {
              id: 'fill-web1-1',
              prompt: 'Complete the FastAPI/Pydantic constraint ensuring `duration_min` is strictly positive.',
              codeTemplate: `duration_min = 18
valid = duration_min {{cmp}} 0 and duration_min <= 180
print("valid:", valid)`,
              blanks: [
                { id: 'cmp', label: 'strict positive operator', expected: '>' },
              ],
              expectedOutputSnippet: 'valid: True',
              hint: '`gt=0` means strictly greater than `0` (`>`).',
              explanation: 'Pydantic `Field(gt=0)` enforces `duration_min > 0`.',
            },
            exercise: {
              prompt: 'Validate `title_len = 2` (must be `>= 3`) and print `status_code = 422` when invalid, else `200`.',
              starterCode: `title_len = 2
status_code = 200
print("status_code =", status_code)`,
              expectedOutputSnippet: 'status_code = 422',
              solutionCode: `title_len = 2
if title_len < 3:
    status_code = 422
else:
    status_code = 200
print("status_code =", status_code)`,
              hint: 'Check `if title_len < 3:` and assign `status_code = 422`.',
            },
            knowledgeCheck: {
              id: 'kc-web1-1',
              prompt: 'What HTTP status code does FastAPI return automatically when a request fails Pydantic validation?',
              options: ['404 Not Found', '422 Unprocessable Entity', '500 Internal Server Error', '302 Found'],
              correctIndex: 1,
              hint: 'It is a 4xx client error specifically for semantically invalid payloads.',
              explanation: 'FastAPI responds with 422 Unprocessable Entity and structured field error details.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'pathlib.Path Composition & Parts',
              kind: 'array-layout',
              caption: 'Inspect how `/` composes `Path("var/logs/2026/app.log")` and exposes `.parent`, `.stem`, and `.suffix`.',
              nodes: [
                { label: '.parent', detail: 'var/logs/2026', accent: 'neutral' },
                { label: '.stem', detail: 'app', accent: 'blue' },
                { label: '.suffix', detail: '.log', accent: 'yellow' },
              ],
              steps: [
                {
                  title: '1. Join segments cross-platform with /',
                  caption: '`Path("var/logs") / "2026" / "app.log"` adapts automatically to POSIX `/` or Windows `\\`.',
                  codeLine: 'archive_path = Path("var/logs") / "2026" / "app.log"',
                  bindings: [
                    { label: 'archive_path.name', value: '"app.log"', accent: 'blue' },
                    { label: 'archive_path.parent', value: 'var/logs/2026', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Extract filename stem and suffix',
                  caption: 'Read `.stem` and `.suffix` without fragile `str.split(".")` edge-case bugs.',
                  codeLine: 'print(archive_path.stem, archive_path.suffix)',
                  bindings: [
                    { label: '.stem', value: '"app"', accent: 'yellow' },
                    { label: '.suffix', value: '".log"', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-aut1-1',
              prompt: 'Trace splitting a log path into directory segments and inspecting the filename.',
              code: `parts = ["var", "logs", "app.log"]
joined = "/".join(parts)
print(joined, parts[-1])`,
              options: ['var/logs/app.log app.log', 'var/logs app.log', 'app.log var', 'var.logs.app.log'],
              expectedOutput: 'var/logs/app.log app.log',
              hint: '`"/" .join(parts)` joins all three parts with `/` and `parts[-1]` is `"app.log"`.',
              explanation: 'Joining the segments outputs `var/logs/app.log` alongside `parts[-1]` (`app.log`).',
            },
            fillInCode: {
              id: 'fill-aut1-1',
              prompt: 'Join path segments into `"var/logs/2026"` using the string `.join()` method.',
              codeTemplate: `segments = ["var", "logs", "2026"]
rel_path = "/".{{fn}}(segments)
print(rel_path)`,
              blanks: [
                { id: 'fn', label: 'string join method', expected: 'join' },
              ],
              expectedOutputSnippet: 'var/logs/2026',
              hint: 'Call `"/".join(segments)` on the separator string.',
              explanation: '`"/".join(segments)` produces `"var/logs/2026"`.',
            },
            exercise: {
              prompt: 'Update `filename` to `"app.log"` and print `Target: app.log`.',
              starterCode: `filename = "temp.txt"
print(f"Target: {filename}")`,
              expectedOutputSnippet: 'Target: app.log',
              solutionCode: `filename = "app.log"
print(f"Target: {filename}")`,
              hint: 'Set `filename = "app.log"`.',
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
              hint: '`Path` overloads the division operator exclusively for filesystem path composition.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Constant-Time vs. Early-Exit Comparison',
              kind: 'execution-flow',
              caption: 'Compare standard `==` byte short-circuiting against constant-time `hmac.compare_digest()`.',
              nodes: [
                { label: 'Naive a == b', detail: 'Returns early on first mismatch', accent: 'yellow' },
                { label: 'hmac.compare_digest', detail: 'Inspects all digest bytes uniformly', accent: 'blue' },
                { label: 'secrets CSPRNG', detail: 'Unpredictable OS entropy tokens', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Early exit leaks prefix match length',
                  caption: 'Naive `==` stops immediately on byte 0 vs byte 5, allowing timing attacks to guess signatures byte-by-byte.',
                  codeLine: 'if sig == expected:  # leaky timing side-channel',
                  bindings: [
                    { label: 'Byte 0 mismatch', value: 'Fast return (~1 ns)', accent: 'yellow' },
                    { label: 'Byte 31 mismatch', value: 'Slower return', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Constant-time XOR accumulator',
                  caption: '`hmac.compare_digest(a, b)` folds every character comparison in fixed time regardless of where differences occur.',
                  codeLine: 'hmac.compare_digest(sig, expected)',
                  bindings: [
                    { label: 'Execution time', value: 'Constant across inputs', accent: 'blue' },
                    { label: 'Timing leak', value: 'Mitigated', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-sec1-1',
              prompt: 'Trace a normalized constant-time length + equality helper and predict stdout.',
              code: `expected = "a9f2"
provided = "a9f2"
match = len(expected) == len(provided) and expected == provided
print("digest_ok:", match)`,
              options: ['digest_ok: False', 'digest_ok: True', 'a9f2', '4'],
              expectedOutput: 'digest_ok: True',
              hint: 'Both strings have length 4 and identical characters.',
              explanation: 'Length matches (`4 == 4`) and string content matches, printing `digest_ok: True`.',
            },
            fillInCode: {
              id: 'fill-sec1-1',
              prompt: 'Check that the security token meets the minimum length of `16` characters using `>=`.',
              codeTemplate: `token = "9d8a7b6c5e4f3a2b"
strong = len(token) {{cmp}} 16
print("Strong token:", strong)`,
              blanks: [
                { id: 'cmp', label: 'comparison operator', expected: '>=', acceptedValues: ['>=', '=='] },
              ],
              expectedOutputSnippet: 'Strong token: True',
              hint: 'Verify `len(token) >= 16`.',
              explanation: 'Checking `len(token) >= 16` ensures short tokens are rejected.',
            },
            exercise: {
              prompt: 'Set `safe_fn = "hmac.compare_digest"` and print `Use: hmac.compare_digest`.',
              starterCode: `safe_fn = "=="
print(f"Use: {safe_fn}")`,
              expectedOutputSnippet: 'Use: hmac.compare_digest',
              solutionCode: `safe_fn = "hmac.compare_digest"
print(f"Use: {safe_fn}")`,
              hint: 'Assign `safe_fn = "hmac.compare_digest"`.',
            },
            knowledgeCheck: {
              id: 'kc-sec1-1',
              prompt: 'Which Python module should be used to generate session tokens or password reset codes?',
              options: ['random', 'secrets', 'math', 'time'],
              correctIndex: 1,
              hint: 'Choose the module backed by the OS cryptographic entropy pool (`os.urandom`).',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'IEEE-754 Binary Float vs. Base-10 Decimal',
              kind: 'memory-model',
              caption: 'Contrast why `0.1 + 0.2` drifts in binary floating point while `Decimal("0.1") + Decimal("0.2")` remains exact.',
              nodes: [
                { label: 'float(0.1)', detail: 'Repeating binary fraction', accent: 'yellow' },
                { label: 'Decimal("0.1")', detail: 'Exact base-10 coefficient + scale', accent: 'blue' },
                { label: '.quantize("0.01")', detail: 'Banker rounding to cents', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Construct from string literal',
                  caption: '`Decimal("19.95")` stores coefficient `1995` and exponent `-2` with zero binary rounding error.',
                  codeLine: 'subtotal = Decimal("19.95")',
                  bindings: [
                    { label: 'Base-10 digits', value: '1995 * 10^-2', accent: 'blue' },
                    { label: 'Exactness', value: '100% lossless', accent: 'neutral' },
                  ],
                },
                {
                  title: '2. Quantize tax to exact cents',
                  caption: '`.quantize(Decimal("0.01"))` rounds `1.645875` cleanly to `1.65` before summing `21.60`.',
                  codeLine: 'total = subtotal + tax',
                  bindings: [
                    { label: 'tax', value: 'Decimal("1.65")', accent: 'yellow' },
                    { label: 'total', value: 'Decimal("21.60")', accent: 'blue' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-fin1-1',
              prompt: 'Trace integer-cents ledger arithmetic (`1995 + 165` cents) formatted back to dollars.',
              code: `subtotal_cents = 1995
tax_cents = 165
total = (subtotal_cents + tax_cents) / 100
print(f"Total: {total:.2f}")`,
              options: ['Total: 21.6', 'Total: 21.60', 'Total: 2160', 'Total: 20.60'],
              expectedOutput: 'Total: 21.60',
              hint: '`:.2f` formats `21.6` with two decimal places (`21.60`).',
              explanation: '`2160 / 100 = 21.6`, and `:.2f` displays `21.60`.',
            },
            fillInCode: {
              id: 'fill-fin1-1',
              prompt: 'Divide integer cents by `100` to print exact dollars (`12.50`).',
              codeTemplate: `cents = 1250
dollars = cents / {{divisor}}
print(f"{dollars:.2f}")`,
              blanks: [
                { id: 'divisor', label: 'cents per dollar', expected: '100', acceptedValues: ['100', '100.0'] },
              ],
              expectedOutputSnippet: '12.50',
              hint: '100 cents equal 1 dollar.',
              explanation: '`1250 / 100` yields `12.5`, formatted as `12.50`.',
            },
            exercise: {
              prompt: 'Calculate `19.95 + 1.65` rounded to 2 decimals and print `Total: 21.6`.',
              starterCode: `total = 0
print(f"Total: {total}")`,
              expectedOutputSnippet: 'Total: 21.6',
              solutionCode: `total = round(19.95 + 1.65, 2)
print(f"Total: {total}")`,
              hint: 'Assign `total = round(19.95 + 1.65, 2)`.',
            },
            knowledgeCheck: {
              id: 'kc-fin1-1',
              prompt: 'How should a literal value like 0.10 be passed to `Decimal()`?',
              options: ['Decimal(0.10)', 'Decimal("0.10")', 'Decimal(float(0.10))', 'Decimal(1/10)'],
              correctIndex: 1,
              hint: 'Passing a float already converts `0.10` into imprecise IEEE-754 bits before `Decimal` ever sees it.',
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

out, integ = pid_step(2.0, 2.5, 0.0, 0.05)
print(f"output={out}, integral={integ}")`,
                  output: `output=2.625, integral=0.1`,
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Discrete PID Control Terms',
              kind: 'execution-flow',
              caption: 'Step through how P, I, and D gain contributions combine each control cycle `dt`.',
              nodes: [
                { label: 'P · Present error', detail: 'kp * error drives correction', accent: 'blue' },
                { label: 'I · Accumulated history', detail: 'ki * sum(error * dt)', accent: 'yellow' },
                { label: 'D · Rate damping', detail: 'kd * (error - prev) / dt', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Accumulate integral & compute derivative',
                  caption: 'Over `dt = 0.05`, `integral` grows by `2.0 * 0.05 = 0.1` and `derivative = -0.5 / 0.05 = -10.0`.',
                  codeLine: 'derivative = (error - prev_error) / dt',
                  bindings: [
                    { label: 'integral', value: '0.1', accent: 'yellow' },
                    { label: 'derivative', value: '-10.0 (damping)', accent: 'blue' },
                  ],
                },
                {
                  title: '2. Sum weighted P + I + D output',
                  caption: 'Combining `1.8*(2.0) + 0.25*(0.1) + 0.1*(-10.0)` gives `2.625`.',
                  codeLine: 'output = 3.6 + 0.025 - 1.0',
                  bindings: [
                    { label: 'output', value: '2.625', accent: 'blue' },
                    { label: 'integral', value: '0.1', accent: 'yellow' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-rob1-1',
              prompt: 'Trace one proportional + integral update (`dt = 0.1`) and predict stdout.',
              code: `error = 2.0
dt = 0.1
integral = error * dt
output = 1.5 * error + 2.0 * integral
print(output, integral)`,
              options: ['3 0.2', '3.4 0.2', '3.2 0.1', '3.4 2'],
              expectedOutput: '3.4 0.2',
              hint: '`integral = 0.2`, so `1.5 * 2.0 + 2.0 * 0.2 = 3.0 + 0.4`.',
              explanation: 'Proportional `3.0` plus integral `0.4` yields `3.4` with `integral = 0.2`.',
            },
            fillInCode: {
              id: 'fill-rob1-1',
              prompt: 'Compute discrete derivative `(error - prev_error) / dt` by filling in the time divisor `dt`.',
              codeTemplate: `error = 1.0
prev_error = 1.5
dt = 0.1
deriv = (error - prev_error) / {{dt_var}}
print("deriv:", round(deriv, 1))`,
              blanks: [
                { id: 'dt_var', label: 'timestep variable', expected: 'dt' },
              ],
              expectedOutputSnippet: '-5',
              hint: 'Divide error delta by the control timestep `dt`.',
              explanation: '`(1.0 - 1.5) / 0.1 = -5.0`, providing negative damping as error shrinks.',
            },
            exercise: {
              prompt: 'Compute proportional output `kp * error` for `kp = 1.8` and `error = 2.0`, printing `3.6`.',
              starterCode: `kp = 1.8
error = 2.0
p_term = 0
print(p_term)`,
              expectedOutputSnippet: '3.6',
              solutionCode: `kp = 1.8
error = 2.0
p_term = kp * error
print(p_term)`,
              hint: 'Multiply `kp * error`.',
            },
            knowledgeCheck: {
              id: 'kc-rob1-1',
              prompt: 'Which term in a PID controller dampens overshoot by reacting to rate of error change?',
              options: ['Proportional', 'Integral', 'Derivative', 'Bias'],
              correctIndex: 2,
              hint: 'Think of calculus: velocity/rate of change corresponds to the derivative.',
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
                  runnable: true,
                },
              },
            ],
            visualExplanation: {
              title: 'Isolated PRNG Streams vs. Global Seed',
              kind: 'memory-model',
              caption: 'See why passing an explicit `Generator` object isolates parallel simulation trials from cross-thread interference.',
              nodes: [
                { label: 'Global seed()', detail: 'Shared mutable global state', accent: 'yellow' },
                { label: 'default_rng(2026)', detail: 'Isolated PCG64 stream A', accent: 'blue' },
                { label: 'default_rng(2027)', detail: 'Independent PCG64 stream B', accent: 'neutral' },
              ],
              steps: [
                {
                  title: '1. Instantiate independent PCG64 Generators',
                  caption: 'Each experiment receives its own `rng` object rather than sharing a process-wide global generator.',
                  codeLine: 'rng = np.random.default_rng(2026)',
                  bindings: [
                    { label: 'BitGenerator', value: 'PCG64', accent: 'blue' },
                    { label: 'Global state touched?', value: 'No (isolated)', accent: 'yellow' },
                  ],
                },
                {
                  title: '2. Reproduce identical draws across runs',
                  caption: 'Re-running with seed `2026` guarantees identical floating-point streams even alongside other concurrent jobs.',
                  codeLine: 'samples = rng.normal(0.0, 1.0, size=4)',
                  bindings: [
                    { label: 'samples[0..3]', value: 'Deterministic float64 array', accent: 'blue' },
                    { label: 'Reproducibility', value: 'Bit-exact across runs', accent: 'neutral' },
                  ],
                },
              ],
            },
            predictOutput: {
              id: 'pred-res1-1',
              prompt: 'Trace summarizing Monte Carlo sample residuals across 4 deterministic trials.',
              code: `residuals = [2, 4, 4, 6]
mean_res = sum(residuals) / len(residuals)
print("mean:", mean_res, "count:", len(residuals))`,
              options: ['mean: 4 count: 4', 'mean: 16 count: 4', 'mean: 3.5 count: 4', 'mean: 4 count: 3'],
              expectedOutput: 'mean: 4 count: 4',
              hint: '`sum([2, 4, 4, 6]) = 16`, divided by `4`.',
              explanation: '`16 / 4 = 4` across `4` trials, printing `mean: 4 count: 4`.',
            },
            fillInCode: {
              id: 'fill-res1-1',
              prompt: 'Pass the explicit deterministic seed `2026` to lock experiment metadata.',
              codeTemplate: `seed = {{seed_val}}
print(f"Generator: PCG64 (seed={seed})")`,
              blanks: [
                { id: 'seed_val', label: 'deterministic seed', expected: '2026' },
              ],
              expectedOutputSnippet: 'seed=2026',
              hint: 'Set `seed = 2026`.',
              explanation: 'Recording explicit seeds alongside code versions enables full scientific reproducibility.',
            },
            exercise: {
              prompt: 'Set `bitgen = "PCG64"` and print `BitGenerator: PCG64`.',
              starterCode: `bitgen = "MT19937"
print(f"BitGenerator: {bitgen}")`,
              expectedOutputSnippet: 'BitGenerator: PCG64',
              solutionCode: `bitgen = "PCG64"
print(f"BitGenerator: {bitgen}")`,
              hint: 'Update `bitgen` to `"PCG64"`.',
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
              hint: 'Global state mutates unexpectedly when third-party libraries or multiple threads also draw random numbers.',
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
