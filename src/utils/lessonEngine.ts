import {
  FillInCodeExercise,
  Lesson,
  PredictOutputQuestion,
  VisualExplanation,
  VisualExplanationStep,
} from '../types/pythonverse';
import { SimulatedExecutionResult, simulatePythonExecution } from './pythonEngine';

export interface TemplateSegment {
  kind: 'code' | 'blank';
  value: string;
}

export interface BlankCheckResult {
  id: string;
  label: string;
  entered: string;
  expected: string;
  isValid: boolean;
}

export interface FillInEvaluationResult {
  blankResults: BlankCheckResult[];
  allBlanksValid: boolean;
  assembledCode: string;
  execution: SimulatedExecutionResult;
  outputMatched: boolean;
  passed: boolean;
}

export interface PredictEvaluationResult {
  passed: boolean;
  normalizedPrediction: string;
  actualOutput: string;
  execution: SimulatedExecutionResult;
}

export interface LessonCheckpointItem {
  id: 'predict' | 'fill' | 'exercise' | 'quiz';
  label: string;
  completed: boolean;
}

export interface LessonMasterySummary {
  completedCount: number;
  totalCount: number;
  percent: number;
  items: LessonCheckpointItem[];
}

export function parseTemplateLineSegments(line: string): TemplateSegment[] {
  const segments: TemplateSegment[] = [];
  const pattern = /\{\{([A-Za-z0-9_-]+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'code', value: line.slice(lastIndex, match.index) });
    }
    segments.push({ kind: 'blank', value: match[1] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < line.length) {
    segments.push({ kind: 'code', value: line.slice(lastIndex) });
  }

  return segments;
}

export function assembleFillInCode(
  codeTemplate: string,
  values: Record<string, string>
): string {
  return codeTemplate.replace(/\{\{([A-Za-z0-9_-]+)\}\}/g, (_, id: string) => {
    const val = (values[id] ?? '').trim();
    return val.length > 0 ? val : '___';
  });
}

export function evaluateFillInCode(
  exercise: FillInCodeExercise,
  values: Record<string, string>
): FillInEvaluationResult {
  const blankResults: BlankCheckResult[] = exercise.blanks.map((blank) => {
    const entered = (values[blank.id] ?? '').trim();
    const accepted = [blank.expected, ...(blank.acceptedValues || [])].map((v) => v.trim());
    return {
      id: blank.id,
      label: blank.label,
      entered,
      expected: blank.expected,
      isValid: accepted.includes(entered),
    };
  });

  const allBlanksValid = blankResults.every((b) => b.isValid);
  const assembledCode = assembleFillInCode(exercise.codeTemplate, values);
  const execution = allBlanksValid
    ? simulatePythonExecution(assembledCode)
    : {
        stdout: [],
        stderr: assembledCode.includes('___')
          ? 'SyntaxError: fill in all missing blanks before running the snippet.'
          : simulatePythonExecution(assembledCode).stderr ||
            'Check the highlighted blanks and run again.',
        executionMode: 'simulated-interpreter' as const,
        runtimeLabel: 'Simulated Python 3.12 Browser Preview',
        durationMs: 4,
      };

  const stdoutJoined = execution.stdout.join('\n');
  const outputMatched =
    !execution.stderr && stdoutJoined.includes(exercise.expectedOutputSnippet);

  return {
    blankResults,
    allBlanksValid,
    assembledCode,
    execution,
    outputMatched,
    passed: allBlanksValid && outputMatched,
  };
}

export function normalizePythonOutput(output: string): string {
  return output
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join('\n');
}

export function evaluatePredictOutput(
  question: PredictOutputQuestion,
  userPrediction: string
): PredictEvaluationResult {
  const execution = simulatePythonExecution(question.code, question.expectedOutput);
  const actualOutput =
    execution.stdout.length > 0 &&
    !execution.stdout[0].startsWith('[Program executed with exit code 0')
      ? execution.stdout.join('\n')
      : question.expectedOutput;

  const normalizedPrediction = normalizePythonOutput(userPrediction);
  const normalizedExpected = normalizePythonOutput(question.expectedOutput);
  const normalizedActual = normalizePythonOutput(actualOutput);

  const passed =
    normalizedPrediction.length > 0 &&
    (normalizedPrediction === normalizedExpected || normalizedPrediction === normalizedActual);

  return {
    passed,
    normalizedPrediction,
    actualOutput,
    execution,
  };
}

export function normalizeVisualExplanation(
  visual: VisualExplanation
): VisualExplanationStep[] {
  if (visual.steps && visual.steps.length > 0) {
    return visual.steps;
  }

  return visual.nodes.map((node, stepIdx) => ({
    title: node.label,
    caption: node.detail,
    bindings: visual.nodes.map((n, nodeIdx) => ({
      label: n.label,
      value: nodeIdx <= stepIdx ? 'Active' : 'Pending',
      note: n.detail,
      accent: nodeIdx === stepIdx ? n.accent || 'blue' : nodeIdx < stepIdx ? 'neutral' : undefined,
    })),
  }));
}

export function resolvePredictQuestion(lesson: Lesson): PredictOutputQuestion {
  if (lesson.predictOutput) {
    return lesson.predictOutput;
  }

  const snippet = lesson.sections.find((s) => s.codeExample?.output && !s.codeExample.code.includes('import '))
    ?.codeExample;
  if (snippet && snippet.output) {
    return {
      id: `predict-${lesson.id}`,
      prompt: 'Trace the snippet line by line and predict what stdout will print before running it.',
      code: snippet.code,
      expectedOutput: snippet.output,
      hint: `Read the print(...) statements inside ${snippet.title} carefully from top to bottom.`,
      explanation: `Running ${snippet.title} produces:\n${snippet.output}`,
    };
  }

  const fallbackRes = simulatePythonExecution(lesson.exercise.solutionCode);
  return {
    id: `predict-${lesson.id}`,
    prompt: 'Trace the Python snippet below and predict the exact printed output.',
    code: lesson.exercise.solutionCode,
    expectedOutput: fallbackRes.stdout.join('\n') || lesson.exercise.expectedOutputSnippet,
    hint: lesson.exercise.hint,
    explanation: `Executing the code prints ${fallbackRes.stdout.join('\n') || lesson.exercise.expectedOutputSnippet}.`,
  };
}

export function getLessonCheckpointSummary(
  lesson: Lesson,
  completedCheckpointIds: string[],
  isLessonCompleted: boolean
): LessonMasterySummary {
  const completedSet = new Set(completedCheckpointIds);
  const items: LessonCheckpointItem[] = [
    {
      id: 'predict',
      label: 'Predict output',
      completed: isLessonCompleted || completedSet.has('predict'),
    },
    ...(lesson.fillInCode
      ? [
          {
            id: 'fill' as const,
            label: 'Fill in the code',
            completed: isLessonCompleted || completedSet.has('fill'),
          },
        ]
      : []),
    {
      id: 'exercise',
      label: 'Coding exercise',
      completed: isLessonCompleted || completedSet.has('exercise'),
    },
    {
      id: 'quiz',
      label: 'Knowledge check',
      completed: isLessonCompleted || completedSet.has('quiz'),
    },
  ];

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percent,
    items,
  };
}
