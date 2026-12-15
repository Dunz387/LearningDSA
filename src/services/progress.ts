import { AVAILABLE_LESSONS } from '../../content/curriculum';

export const PROGRESS_STORAGE_KEY = 'dsa-vn-progress-v1';

export interface QuizScore {
  correct: number;
  total: number;
}

export interface ProgressState {
  completedLessons: string[];
  quizScores: Record<string, QuizScore>;
  lastVisitedLessonId?: string;
}

function defaultState(): ProgressState {
  return {
    completedLessons: [],
    quizScores: {},
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      lastVisitedLessonId: typeof parsed.lastVisitedLessonId === 'string' ? parsed.lastVisitedLessonId : undefined,
    };
  } catch {
    return defaultState();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function isLessonCompleted(lessonId: string): boolean {
  return loadProgress().completedLessons.includes(lessonId);
}

export function toggleLessonCompleted(lessonId: string): boolean {
  const state = loadProgress();
  const idx = state.completedLessons.indexOf(lessonId);
  let completed: boolean;
  if (idx >= 0) {
    state.completedLessons.splice(idx, 1);
    completed = false;
  } else {
    state.completedLessons.push(lessonId);
    completed = true;
  }
  saveProgress(state);
  return completed;
}

export function setLessonQuizScore(lessonId: string, correct: number, total: number): void {
  const state = loadProgress();
  state.quizScores[lessonId] = { correct, total };
  saveProgress(state);
}

export function setLastVisitedLesson(lessonId: string): void {
  const state = loadProgress();
  state.lastVisitedLessonId = lessonId;
  saveProgress(state);
}

export function resetProgress(): void {
  saveProgress(defaultState());
}

export function getProgressSummary(): { done: number; total: number; percent: number } {
  const state = loadProgress();
  const availableIds = new Set(AVAILABLE_LESSONS.map((l) => l.id));
  const done = state.completedLessons.filter((id) => availableIds.has(id)).length;
  const total = AVAILABLE_LESSONS.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, percent };
}
