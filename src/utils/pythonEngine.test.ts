import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCourseProgress,
  evaluateChallengeTests,
  searchCatalog,
  simulatePythonExecution,
  tokenizePythonLine,
} from './pythonEngine';
import { CODING_CHALLENGES } from '../data/practice';
import { buildGlobalSearchIndex } from '../data/ecosystem';

test('tokenizePythonLine identifies keywords, builtins, strings, and comments', () => {
  const tokens = tokenizePythonLine('def greet(): print("hi") # note');
  assert.equal(tokens.some((t) => t.type === 'keyword' && t.value === 'def'), true);
  assert.equal(tokens.some((t) => t.type === 'builtin' && t.value === 'print'), true);
  assert.equal(tokens.some((t) => t.type === 'string' && t.value === '"hi"'), true);
  assert.equal(tokens.some((t) => t.type === 'comment' && t.value === '# note'), true);
});

test('simulatePythonExecution executes variables, f-strings, and range loops', () => {
  const code = `
name = "PythonVerse"
print(f"Hello {name}")
for i in range(1, 4):
    print("n:", i * i)
`;
  const result = simulatePythonExecution(code);
  assert.equal(result.stderr, null);
  assert.deepEqual(result.stdout, ['Hello PythonVerse', 'n: 1', 'n: 4', 'n: 9']);
});

test('simulatePythonExecution catches unbalanced parentheses as SyntaxError', () => {
  const result = simulatePythonExecution('print("unclosed"');
  assert.ok(result.stderr?.includes('SyntaxError'));
});

test('evaluateChallengeTests validates starter placeholder vs reference solution', () => {
  const wordChallenge = CODING_CHALLENGES.find((c) => c.id === 'ch-word-frequency')!;
  const failRes = evaluateChallengeTests(wordChallenge, wordChallenge.starterCode);
  assert.equal(failRes.allPassed, false);

  const passRes = evaluateChallengeTests(wordChallenge, wordChallenge.referenceSolution);
  assert.equal(passRes.allPassed, true);
  assert.equal(passRes.passedCount, wordChallenge.testCases.length);
});

test('searchCatalog ranks matching courses and scientific libraries', () => {
  const index = buildGlobalSearchIndex();
  const numpyResults = searchCatalog(index, 'numpy');
  assert.ok(numpyResults.length > 0);
  assert.equal(numpyResults[0].title, 'NumPy');
});

test('calculateCourseProgress returns accurate integer percentage', () => {
  assert.equal(calculateCourseProgress(['a', 'b', 'c', 'd'], ['a', 'c']), 50);
  assert.equal(calculateCourseProgress([], ['a']), 0);
});
