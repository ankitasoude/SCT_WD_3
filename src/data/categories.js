export const CATEGORIES = [
  { id: 'technology', name: 'Technology', icon: '💻' },
  { id: 'programming', name: 'Programming', icon: '👨‍💻' },
  { id: 'general', name: 'General Knowledge', icon: '🌍' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'history', name: 'History', icon: '📜' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'movies', name: 'Movies', icon: '🎬' }
];

export const getCategoryById = (id) => {
  return CATEGORIES.find(cat => cat.id === id);
};