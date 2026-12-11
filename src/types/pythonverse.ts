export type DifficultyLevel = 'Beginner' | 'Easy' | 'Intermediate' | 'Medium' | 'Advanced' | 'Hard' | 'Expert' | 'Research';

export interface CodeBlockExample {
  title: string;
  language: 'python' | 'bash' | 'text';
  code: string;
  output?: string;
  caption?: string;
  runnable?: boolean;
}

export interface KnowledgeCheckQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

export interface LessonExercise {
  prompt: string;
  starterCode: string;
  expectedOutputSnippet: string;
  solutionCode: string;
  hint: string;
}

export interface PredictOutputQuestion {
  id: string;
  prompt: string;
  code: string;
  options?: string[];
  expectedOutput: string;
  hint: string;
  explanation: string;
}

export interface FillInBlankItem {
  id: string;
  label: string;
  expected: string;
  acceptedValues?: string[];
}

export interface FillInCodeExercise {
  id: string;
  prompt: string;
  codeTemplate: string;
  blanks: FillInBlankItem[];
  expectedOutputSnippet: string;
  hint: string;
  explanation: string;
}

export interface VisualExplanationBinding {
  label: string;
  value: string;
  note?: string;
  accent?: 'blue' | 'yellow' | 'neutral';
}

export interface VisualExplanationStep {
  title: string;
  caption: string;
  codeLine?: string;
  bindings: VisualExplanationBinding[];
}

export interface VisualExplanation {
  title: string;
  kind: 'memory-model' | 'execution-flow' | 'array-layout' | 'call-stack';
  caption: string;
  nodes: { label: string; detail: string; accent?: 'blue' | 'yellow' | 'neutral' }[];
  steps?: VisualExplanationStep[];
}

export interface LessonCallout {
  title: string;
  body: string;
  tone?: 'tip' | 'warning' | 'note';
}

export interface LessonSection {
  heading: string;
  body: string[];
  codeExample?: CodeBlockExample;
  callout?: LessonCallout;
  keyPoints?: string[];
}

export interface Lesson {
  id: string;
  slug: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  visualExplanation?: VisualExplanation;
  predictOutput?: PredictOutputQuestion;
  fillInCode?: FillInCodeExercise;
  exercise: LessonExercise;
  knowledgeCheck: KnowledgeCheckQuestion;
}

export interface CourseModule {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface LearningTrack {
  id: string;
  code: string; // A..P
  slug: string;
  route: string;
  title: string;
  category: 'Core Language' | 'Computer Science' | 'Data & AI' | 'Scientific' | 'Engineering';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Specialized';
  durationHours: number;
  prerequisites: string[];
  description: string;
  objectives: string[];
  modules: CourseModule[];
  practiceChallengeIds: string[];
  projectIds: string[];
  defaultProgressPercent: number;
}

export interface LearningPathDefinition {
  id: string;
  slug: string;
  title: string;
  audience: string;
  estimatedHours: number;
  summary: string;
  trackSlugs: string[];
}

export interface ChallengeTestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface CodingChallenge {
  id: string;
  slug: string;
  title: string;
  difficulty: 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Expert';
  topic: string;
  acceptanceRate: number;
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  starterCode: string;
  testCases: ChallengeTestCase[];
  hints: string[];
  editorial: string;
  referenceSolution: string;
}

export interface QuizSet {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  questions: KnowledgeCheckQuestion[];
}

export interface AssessmentTrack {
  id: string;
  title: string;
  roleAlignment: string;
  questionCount: number;
  durationMinutes: number;
  passingScore: number;
  topics: string[];
  sampleQuestions: KnowledgeCheckQuestion[];
}

export interface PlaygroundFile {
  id: string;
  name: string;
  content: string;
}

export interface PlaygroundExample {
  id: string;
  title: string;
  category: string;
  description: string;
  files: PlaygroundFile[];
  simulatedNote?: string;
  simulatedOutput: string;
}

export interface DocSection {
  id: string;
  slug: string;
  route: string;
  title: string;
  subtitle: string;
  summary: string;
  officialRefUrl: string;
  entries: {
    id: string;
    title: string;
    signature?: string;
    summary: string;
    details: string[];
    codeExample?: CodeBlockExample;
    officialUrl?: string;
  }[];
}

export interface ScientificTopic {
  id: string;
  slug: string;
  name: string;
  domain: 'Core Numerical' | 'Data & Visualization' | 'Domain Sciences' | 'Applications';
  tagline: string;
  summary: string;
  keyCapabilities: string[];
  codeExample: CodeBlockExample;
  officialUrl: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tier: 'beginner' | 'intermediate' | 'advanced' | 'research';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Research';
  estimatedHours: number;
  overview: string;
  requiredSkills: string[];
  technologies: string[];
  steps: { title: string; detail: string; code?: string }[];
  expectedResult: string;
  extensionChallenges: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  definition: string;
  exampleCode?: string;
  relatedTerms: string[];
}

export interface PythonPerson {
  id: string;
  name: string;
  role: string;
  era: string;
  contributions: string[];
  bio: string;
}

export interface RoadmapPath {
  id: string;
  title: string;
  audience: string;
  totalWeeks: number;
  stages: { stage: string; focus: string; route: string; skills: string[] }[];
}

export interface CareerPath {
  id: string;
  title: string;
  demandSummary: string;
  coreStack: string[];
  interviewFocus: string[];
  recommendedTrackRoute: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  category: 'Discussion' | 'Project Showcase' | 'Open Source' | 'Study Group';
  repliesCount: number;
  likesCount: number;
  timestamp: string;
  excerpt: string;
  codeSnippet?: string;
}

export interface SearchableItem {
  id: string;
  title: string;
  category: 'Course' | 'Lesson' | 'Documentation' | 'Project' | 'Challenge' | 'Glossary' | 'Scientific' | 'Resource';
  subtitle: string;
  route: string;
  keywords: string[];
}

export interface CMSDraftRecord {
  id: string;
  entityType: 'course' | 'module' | 'lesson' | 'exercise' | 'doc' | 'project';
  title: string;
  author: string;
  status: 'Published' | 'In Review' | 'Draft';
  updatedAt: string;
}

export interface UserState {
  name: string;
  handle: string;
  role: string;
  theme: 'dark' | 'light';
  completedLessonIds: string[];
  completedCheckpointsByLesson?: Record<string, string[]>;
  solvedChallengeIds: string[];
  bookmarkedRoutes: { route: string; title: string; category: string }[];
  enrolledTrackIds: string[];
  recentActivity: { id: string; title: string; type: string; timestamp: string; route: string }[];
  achievements: { id: string; title: string; description: string; earned: boolean }[];
}
