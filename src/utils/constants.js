export const DIFFICULTIES = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
};

export const DIFFICULTY_LABELS = {
  [DIFFICULTIES.EASY]: 'Easy',
  [DIFFICULTIES.MEDIUM]: 'Medium',
  [DIFFICULTIES.HARD]: 'Hard'
};

export const DIFFICULTY_COLORS = {
  [DIFFICULTIES.EASY]: 'success',
  [DIFFICULTIES.MEDIUM]: 'accent',
  [DIFFICULTIES.HARD]: 'danger'
};

export const QUESTION_TYPES = {
  SINGLE: 'single',
  MULTIPLE: 'multiple',
  TRUE_FALSE: 'truefalse',
  FILL_BLANK: 'fillblank',
  IMAGE: 'image'
};

export const STORAGE_KEYS = {
  THEME: 'quizmaster-theme',
  QUIZ_HISTORY: 'quizmaster-history',
  LEADERBOARD: 'quizmaster-leaderboard',
  USER_PROFILE: 'quizmaster-profile',
  CURRENT_QUIZ: 'quizmaster-current'
};

export const DEFAULT_TIMER = {
  perQuestion: 30, // seconds
  total: 300, // seconds (5 minutes)
};

export const SCORING = {
  correct: 10,
  wrong: -2,
  bonus: 5,
};

export const AVATARS = [
  '🦊', '🐼', '🐨', '🦁', '🐧', '🐱', '🦄', '🐉',
  '⭐', '🌈', '🔥', '💎', '🎯', '🏆', '🚀', '🎮'
];