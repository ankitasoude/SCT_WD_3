import { storageService } from './storageService';
import { generateId } from '../utils/helpers';

export const leaderboardService = {
  addEntry: (name, avatar, score, category, difficulty, totalQuestions, correct, wrong, skipped, time) => {
    const entry = {
      id: generateId(),
      name,
      avatar,
      score,
      category,
      difficulty,
      totalQuestions,
      correct,
      wrong,
      skipped,
      time,
      date: new Date().toISOString(),
    };
    storageService.saveLeaderboardEntry(entry);
    storageService.saveQuizHistory(entry);
    return entry;
  },

  getTopScores: (limit = 10) => {
    const entries = storageService.getLeaderboard();
    return entries.sort((a, b) => b.score - a.score).slice(0, limit);
  },

  getRecentScores: (limit = 5) => {
    const entries = storageService.getLeaderboard();
    return entries.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, limit);
  },

  getLeaderboard: () => {
    return storageService.getLeaderboard();
  },

  search: (query) => {
    const entries = storageService.getLeaderboard();
    return entries.filter(e => e.name.toLowerCase().includes(query.toLowerCase()));
  },

  sort: (entries, by = 'score') => {
    return [...entries].sort((a, b) => {
      if (by === 'score') return b.score - a.score;
      if (by === 'date') return new Date(b.date) - new Date(a.date);
      if (by === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  },

  getBestScore: () => {
    const entries = storageService.getLeaderboard();
    if (entries.length === 0) return null;
    return entries.reduce((best, curr) => curr.score > best.score ? curr : best);
  }
};