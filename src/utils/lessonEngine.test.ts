import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assembleFillInCode,
  evaluateFillInCode,
  evaluatePredictOutput,
  getLessonCheckpointSummary,
  normalizeVisualExplanation,
  parseTemplateLineSegments,
} from './lessonEngine';
import { LEARNING_TRACKS } from '../data/curriculum';
import { simulatePythonExecution } from './pythonEngine';

test('parseTemplateLineSegments splits inline blanks accurately', () => {
  const segments = parseTemplateLineSegments('{{var_name}} = int({{arg}})');
  assert.deepEqual(segments, [
    { kind: 'blank', value: 'var_name' },
    { kind: 'code', value: ' = int(' },
    { kind: 'blank', value: 'arg' },
    { kind: 'code', value: ')' },
  ]);
});

test('assembleFillInCode substitutes provided values and marks missing blanks', () => {
  const assembled = assembleFillInCode('print({{fn}}(x))', { fn: 'len' });
  assert.equal(assembled, 'print(len(x))');

  const partial = assembleFillInCode('print({{fn}}(x))', {});
  assert.equal(partial, 'print(___(x))');
});

test('evaluateFillInCode validates blanks and executes assembled Python code', () => {
  const sampleFill = {
    id: 'fill-test',
    prompt: 'Compute floor division quotient.',
    codeTemplate: 'q = 17 {{op}} 5\nprint(f"Quotient={q}")',
    blanks: [{ id: 'op', label: 'floor operator', expected: '//' }],
    expectedOutputSnippet: 'Quotient=3',
    hint: 'Use // for floor division.',
    explanation: '17 // 5 evaluates to 3.',
  };

  const failResult = evaluateFillInCode(sampleFill, { op: '/' });
  assert.equal(failResult.passed, false);
  assert.equal(failResult.allBlanksValid, false);

  const passResult = evaluateFillInCode(sampleFill, { op: '//' });
  assert.equal(passResult.passed, true);
  assert.equal(passResult.allBlanksValid, true);
  assert.equal(passResult.outputMatched, true);
  assert.deepEqual(passResult.execution.stdout, ['Quotient=3']);
});

test('evaluatePredictOutput runs snippet and validates normalized output', () => {
  const predictionQ = {
    id: 'pred-test',
    prompt: 'Predict the output.',
    code: 'a = 10\nb = a\na = 20\nprint(b, a)',
    expectedOutput: '10 20',
    hint: 'Rebinding a does not mutate 10.',
    explanation: 'b still references 10 while a is rebound to 20.',
  };

  const wrong = evaluatePredictOutput(predictionQ, '20 20');
  assert.equal(wrong.passed, false);
  assert.equal(wrong.actualOutput, '10 20');

  const right = evaluatePredictOutput(predictionQ, '  10 20  \n');
  assert.equal(right.passed, true);
});

test('normalizeVisualExplanation produces interactive steps even from legacy nodes', () => {
  const legacySteps = normalizeVisualExplanation({
    title: 'Sample Model',
    kind: 'memory-model',
    caption: 'Model caption',
    nodes: [
      { label: 'Step A', detail: 'Detail A', accent: 'blue' },
      { label: 'Step B', detail: 'Detail B', accent: 'yellow' },
    ],
  });
  assert.equal(legacySteps.length, 2);
  assert.equal(legacySteps[0].bindings.length, 2);
  assert.equal(legacySteps[0].bindings[0].value, 'Active');
  assert.equal(legacySteps[0].bindings[1].value, 'Pending');
});

test('All 25 lessons across all 16 tracks support every interactive engine capability', () => {
  assert.equal(LEARNING_TRACKS.length, 16);
  const allLessons = LEARNING_TRACKS.flatMap((t) => t.modules.flatMap((m) => m.lessons));
  assert.equal(allLessons.length, 25);

  for (const lesson of allLessons) {
    assert.ok(lesson.visualExplanation, `${lesson.id} should define visualExplanation`);
    const steps = normalizeVisualExplanation(lesson.visualExplanation!);
    assert.ok(steps.length >= 2, `${lesson.id} visualExplanation should have at least 2 steps`);

    assert.ok(lesson.predictOutput, `${lesson.id} should define predictOutput`);
    const predRes = evaluatePredictOutput(
      lesson.predictOutput!,
      lesson.predictOutput!.expectedOutput
    );
    assert.equal(
      predRes.passed,
      true,
      `${lesson.id} predictOutput failed: actual="${predRes.actualOutput}" expected="${lesson.predictOutput!.expectedOutput}" stderr="${predRes.execution.stderr ?? ''}"`
    );

    assert.ok(lesson.fillInCode, `${lesson.id} should define fillInCode`);
    const solvedValues: Record<string, string> = {};
    for (const blank of lesson.fillInCode!.blanks) {
      solvedValues[blank.id] = blank.expected;
    }
    const fillRes = evaluateFillInCode(lesson.fillInCode!, solvedValues);
    assert.equal(
      fillRes.passed,
      true,
      `${lesson.id} fillInCode failed: stdout="${fillRes.execution.stdout.join('|')}" stderr="${fillRes.execution.stderr ?? ''}"`
    );

    assert.ok(lesson.exercise, `${lesson.id} should define exercise`);
    const exRes = simulatePythonExecution(lesson.exercise!.solutionCode);
    assert.equal(exRes.stderr, null, `${lesson.id} exercise solution produced stderr: ${exRes.stderr}`);
    assert.ok(
      exRes.stdout.join('\n').includes(lesson.exercise!.expectedOutputSnippet),
      `${lesson.id} exercise output "${exRes.stdout.join('\n')}" did not include "${lesson.exercise!.expectedOutputSnippet}"`
    );

    assert.ok(lesson.knowledgeCheck, `${lesson.id} should define knowledgeCheck`);
    assert.ok(
      lesson.knowledgeCheck.hint && lesson.knowledgeCheck.hint.trim().length > 0,
      `${lesson.id} knowledgeCheck should include a hint`
    );
    assert.ok(
      lesson.knowledgeCheck.correctIndex >= 0 &&
        lesson.knowledgeCheck.correctIndex < lesson.knowledgeCheck.options.length,
      `${lesson.id} knowledgeCheck correctIndex out of range`
    );

    for (const section of lesson.sections) {
      if (section.codeExample?.output) {
        const snippetRes = simulatePythonExecution(
          section.codeExample.code,
          section.codeExample.output
        );
        assert.equal(
          snippetRes.stderr,
          null,
          `${lesson.id} codeExample "${section.codeExample.title}" failed: ${snippetRes.stderr}`
        );
        assert.equal(
          snippetRes.stdout.join('\n').trim(),
          section.codeExample.output.trim(),
          `${lesson.id} codeExample "${section.codeExample.title}" output mismatch`
        );
      }
    }

    const summary = getLessonCheckpointSummary(lesson, ['predict', 'fill'], false);
    assert.equal(summary.totalCount, 4);
    assert.equal(summary.completedCount, 2);
    assert.equal(summary.percent, 50);
  }
});
