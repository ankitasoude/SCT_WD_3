import { STORAGE_KEYS } from '../utils/constants';

export const storageService = {
  saveQuizHistory: (history) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY) || '[]');
      existing.push(history);
      localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(existing));
    } catch (e) {}
  },

  getQuizHistory: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY) || '[]');
    } catch (e) { return []; }
  },

  saveLeaderboardEntry: (entry) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEADERBOARD) || '[]');
      existing.push(entry);
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(existing));
    } catch (e) {}
  },

  getLeaderboard: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.LEADERBOARD) || '[]');
    } catch (e) { return []; }
  },

  saveUserProfile: (profile) => {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  getUserProfile: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_PROFILE) || '{}');
    } catch (e) { return {}; }
  },

  saveCurrentQuiz: (quiz) => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_QUIZ, JSON.stringify(quiz));
  },

  getCurrentQuiz: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_QUIZ) || 'null');
    } catch (e) { return null; }
  },

  clearCurrentQuiz: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_QUIZ);
  }
};