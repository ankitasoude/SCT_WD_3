import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEdit, FaSave, FaHistory, FaTrophy, FaChartLine } from 'react-icons/fa';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS, AVATARS } from '../../utils/constants';
import { leaderboardService } from '../../services/leaderboardService';
import { storageService } from '../../services/storageService';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const Profile = memo(() => {
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.USER_PROFILE, { name: 'Player', avatar: '🦊' });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editAvatar, setEditAvatar] = useState(profile.avatar);
  const [history, setHistory] = useState([]);
  const [bestScore, setBestScore] = useState(null);

  useEffect(() => {
    const hist = storageService.getQuizHistory();
    setHistory(hist.slice(-5).reverse());
    const best = leaderboardService.getBestScore();
    setBestScore(best);
  }, []);

  const handleSave = () => {
    setProfile({ name: editName, avatar: editAvatar });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold gradient-text">Your Profile</h2>
      </motion.div>

      <Card variant="glass-dark">
        {isEditing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{editAvatar}</div>
              <div>
                <label className="block text-sm text-white/50">Avatar</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {AVATARS.map((av) => (
                    <button
                      key={av}
                      className={`p-2 rounded-xl text-2xl transition-all ${
                        editAvatar === av ? 'bg-primary/30 border-2 border-primary' : 'bg-white/5 hover:bg-white/10'
                      }`}
                      onClick={() => setEditAvatar(av)}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm text-white/50">Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="input-field mt-1"
                placeholder="Enter your name"
              />
            </div>
            <div className="flex gap-3">
              <Button variant="primary" onClick={handleSave} icon={FaSave}>
                Save
              </Button>
              <Button variant="secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="text-6xl">{profile.avatar}</div>
              <div>
                <div className="text-2xl font-bold">{profile.name}</div>
                <div className="text-sm text-white/40">Quiz Enthusiast</div>
              </div>
            </div>
            <Button variant="secondary" onClick={() => setIsEditing(true)} icon={FaEdit}>
              Edit
            </Button>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass-dark" className="text-center">
          <FaTrophy className="text-3xl text-yellow-400 mx-auto mb-2" />
          <div className="text-2xl font-bold">{bestScore ? bestScore.score : 'N/A'}</div>
          <div className="text-xs text-white/40">Best Score</div>
          {bestScore && (
            <div className="text-xs text-white/30 mt-1">
              {bestScore.category} • {bestScore.difficulty}
            </div>
          )}
        </Card>
        <Card variant="glass-dark" className="text-center">
          <FaChartLine className="text-3xl text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold">{history.length}</div>
          <div className="text-xs text-white/40">Quizzes Taken</div>
        </Card>
        <Card variant="glass-dark" className="text-center">
          <FaHistory className="text-3xl text-secondary mx-auto mb-2" />
          <div className="text-2xl font-bold">
            {history.reduce((acc, h) => acc + h.correct, 0)}
          </div>
          <div className="text-xs text-white/40">Total Correct</div>
        </Card>
      </div>

      <Card variant="glass-dark">
        <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
          <FaHistory className="text-primary" />
          Recent History
        </h3>
        {history.length === 0 ? (
          <div className="text-center py-4 text-white/30">No quiz history yet.</div>
        ) : (
          <div className="space-y-2">
            {history.map((entry, index) => (
              <div key={index} className="flex justify-between items-center p-2 rounded-xl glass">
                <div>
                  <span className="font-medium">{entry.category}</span>
                  <span className="text-xs text-white/30 ml-2">
                    {entry.difficulty} • {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-primary">{entry.score}</span>
                  <span className="text-xs text-white/30 ml-2">
                    {entry.correct}/{entry.totalQuestions} correct
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
});

Profile.displayName = 'Profile';

export default Profile;