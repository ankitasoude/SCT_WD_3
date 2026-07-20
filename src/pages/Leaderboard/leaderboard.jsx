import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaSort, FaTrophy, FaMedal } from 'react-icons/fa';
import { leaderboardService } from '../../services/leaderboardService';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const Leaderboard = memo(() => {
  const [entries, setEntries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score');

  useEffect(() => {
    const all = leaderboardService.getLeaderboard();
    setEntries(all);
    setFiltered(all);
  }, []);

  useEffect(() => {
    let filteredEntries = entries;
    if (searchQuery) {
      filteredEntries = filteredEntries.filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    // Sort
    filteredEntries = leaderboardService.sort(filteredEntries, sortBy);
    setFiltered(filteredEntries);
  }, [searchQuery, sortBy, entries]);

  const getMedal = (index) => {
    if (index === 0) return <FaTrophy className="text-yellow-400" />;
    if (index === 1) return <FaMedal className="text-gray-400" />;
    if (index === 2) return <FaMedal className="text-amber-600" />;
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold gradient-text">Leaderboard</h2>
        <p className="text-white/50 mt-2">Top scores from all quizzes</p>
      </motion.div>

      <Card variant="glass-dark">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search players..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'score' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortBy('score')}
            >
              Score
            </Button>
            <Button
              variant={sortBy === 'date' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortBy('date')}
            >
              Recent
            </Button>
            <Button
              variant={sortBy === 'name' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSortBy('name')}
            >
              Name
            </Button>
          </div>
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-white/40">No entries found.</div>
          ) : (
            filtered.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-xl glass hover:scale-[1.01] transition-all duration-300"
              >
                <div className="w-8 text-center font-bold text-white/40">{index + 1}</div>
                <div className="text-2xl">{entry.avatar}</div>
                <div className="flex-1">
                  <div className="font-semibold">{entry.name}</div>
                  <div className="text-xs text-white/30">
                    {entry.category} • {entry.difficulty} • {new Date(entry.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold gradient-text">{entry.score}</div>
                  <div className="text-xs text-white/30">
                    {entry.correct}/{entry.totalQuestions} correct
                  </div>
                </div>
                <div className="text-2xl">{getMedal(index)}</div>
              </motion.div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
});

Leaderboard.displayName = 'Leaderboard';

export default Leaderboard;