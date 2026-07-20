import React, { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../../data/categories';
import { DIFFICULTIES, DIFFICULTY_LABELS } from '../../utils/constants';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const QuizSelection = memo(() => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);

  const handleStart = () => {
    if (selectedCategory && selectedDifficulty) {
      navigate(`/quiz/instructions/${selectedCategory}/${selectedDifficulty}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold gradient-text">Choose Your Quiz</h2>
        <p className="text-white/50 mt-2">Select a category and difficulty level to begin.</p>
      </motion.div>

      <Card variant="glass-dark">
        <h3 className="text-xl font-semibold mb-4">Category</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`p-4 rounded-xl text-center transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'glass-dark border-2 border-primary shadow-glow-primary'
                  : 'glass hover:scale-105'
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <div className="text-2xl">{cat.icon}</div>
              <div className="text-sm mt-1">{cat.name}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card variant="glass-dark">
        <h3 className="text-xl font-semibold mb-4">Difficulty</h3>
        <div className="flex flex-wrap gap-3">
          {Object.values(DIFFICULTIES).map((diff) => (
            <button
              key={diff}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedDifficulty === diff
                  ? 'glass-dark border-2 border-primary shadow-glow-primary'
                  : 'glass hover:scale-105'
              }`}
              onClick={() => setSelectedDifficulty(diff)}
            >
              {DIFFICULTY_LABELS[diff]}
            </button>
          ))}
        </div>
      </Card>

      <div className="flex justify-center">
        <Button
          variant="primary"
          size="lg"
          onClick={handleStart}
          disabled={!selectedCategory || !selectedDifficulty}
          className="min-w-[200px]"
        >
          Start Quiz
        </Button>
      </div>
    </div>
  );
});

QuizSelection.displayName = 'QuizSelection';

export default QuizSelection;