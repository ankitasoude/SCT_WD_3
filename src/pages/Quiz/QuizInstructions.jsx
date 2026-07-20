import React, { memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaClock, FaQuestionCircle, FaLightbulb, FaArrowRight } from 'react-icons/fa';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import { getCategoryById } from '../../data/categories';
import { DIFFICULTY_LABELS, DEFAULT_TIMER } from '../../utils/constants';

const QuizInstructions = memo(() => {
  const { category, difficulty } = useParams();
  const navigate = useNavigate();
  const cat = getCategoryById(category);
  const difficultyLabel = DIFFICULTY_LABELS[difficulty];

  const handleStart = () => {
    navigate('/quiz/play');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold gradient-text">Quiz Instructions</h2>
        <div className="flex justify-center items-center gap-4 mt-2 text-white/60">
          <span>{cat?.icon} {cat?.name}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="capitalize">{difficultyLabel}</span>
        </div>
      </motion.div>

      <Card variant="glass-dark">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <FaClock className="text-primary text-xl mt-1" />
            <div>
              <h4 className="font-semibold">Time Limit</h4>
              <p className="text-sm text-white/50">
                You have {DEFAULT_TIMER.total} seconds to complete the quiz.
                Each question has {DEFAULT_TIMER.perQuestion} seconds.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FaQuestionCircle className="text-secondary text-xl mt-1" />
            <div>
              <h4 className="font-semibold">Question Types</h4>
              <p className="text-sm text-white/50">
                Single choice, multiple choice, true/false, fill in the blank, and image-based questions.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FaLightbulb className="text-accent text-xl mt-1" />
            <div>
              <h4 className="font-semibold">Scoring</h4>
              <p className="text-sm text-white/50">
                +10 points for correct answer, -2 points for wrong answer, 0 for skipped.
                Bonus points for speed!
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-center">
        <Button variant="primary" size="lg" icon={FaArrowRight} iconPosition="right" onClick={handleStart}>
          Begin Quiz
        </Button>
      </div>
    </div>
  );
});

QuizInstructions.displayName = 'QuizInstructions';

export default QuizInstructions;