import { DIFFICULTIES } from './constants';

/**
 * Shuffle array (Fisher-Yates)
 */
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (part, total) => {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
};

/**
 * Get difficulty label
 */
export const getDifficultyLabel = (difficulty) => {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
};

/**
 * Get difficulty color class
 */
export const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case DIFFICULTIES.EASY: return 'text-success';
    case DIFFICULTIES.MEDIUM: return 'text-accent';
    case DIFFICULTIES.HARD: return 'text-danger';
    default: return 'text-white';
  }
};

/**
 * Format time (seconds) to MM:SS
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Generate unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};

/**
 * Get grade from score percentage
 */
export const getGrade = (percentage) => {
  if (percentage >= 90) return { label: 'A+', color: 'text-success' };
  if (percentage >= 80) return { label: 'A', color: 'text-primary' };
  if (percentage >= 70) return { label: 'B', color: 'text-secondary' };
  if (percentage >= 60) return { label: 'C', color: 'text-accent' };
  if (percentage >= 50) return { label: 'D', color: 'text-yellow-500' };
  return { label: 'F', color: 'text-danger' };
};

/**
 * Get achievement badge based on score
 */
export const getAchievement = (score, totalQuestions) => {
  const percentage = (score / (totalQuestions * 10)) * 100;
  if (percentage >= 100) return { icon: '🏆', label: 'Quiz Master' };
  if (percentage >= 80) return { icon: '🥇', label: 'Gold Medalist' };
  if (percentage >= 60) return { icon: '🥈', label: 'Silver Scholar' };
  if (percentage >= 40) return { icon: '🥉', label: 'Bronze Learner' };
  return { icon: '📚', label: 'Participant' };
};