/**
 * Typed API Contract Layer for future FastAPI + PostgreSQL + Redis backend integration.
 * In this standalone frontend architecture, client state persists via localStorage and
 * deterministic educational datasets without pretending simulated code runs remotely.
 */

export interface ExecutionRequestPayload {
  files: { name: string; content: string }[];
  entrypoint: string;
  stdin?: string;
  runtimeVersion: '3.12';
}

export interface ExecutionResponsePayload {
  jobId: string;
  status: 'completed' | 'timeout' | 'error';
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  sandboxMode: 'isolated-container' | 'browser-simulation';
}

export const API_ENDPOINTS = {
  curriculum: '/api/v1/curriculum/tracks',
  lessons: (slug: string) => `/api/v1/curriculum/lessons/${slug}`,
  challenges: '/api/v1/practice/challenges',
  submitChallenge: (id: string) => `/api/v1/practice/challenges/${id}/submit`,
  executeSandbox: '/api/v1/sandbox/execute',
  search: '/api/v1/search',
  userProgress: '/api/v1/users/me/progress',
  cmsDrafts: '/api/v1/admin/cms/drafts',
} as const;
