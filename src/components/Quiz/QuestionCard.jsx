import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';
import Card from '../Common/Card';
import { QUESTION_TYPES } from '../../utils/constants';

const QuestionCard = memo(({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
  onMarkReview,
  selectedAnswers,
  isReview = false,
}) => {
  const [localSelected, setLocalSelected] = useState(selectedAnswers || []);
  const [isMarked, setIsMarked] = useState(isReview);

  useEffect(() => {
    setLocalSelected(selectedAnswers || []);
  }, [selectedAnswers]);

  useEffect(() => {
    setIsMarked(isReview);
  }, [isReview]);

  const handleOptionClick = (optionIndex) => {
    if (question.type === QUESTION_TYPES.SINGLE || question.type === QUESTION_TYPES.TRUE_FALSE) {
      const newSelected = [optionIndex];
      setLocalSelected(newSelected);
      onAnswer(newSelected);
    } else if (question.type === QUESTION_TYPES.MULTIPLE) {
      const newSelected = localSelected.includes(optionIndex)
        ? localSelected.filter(i => i !== optionIndex)
        : [...localSelected, optionIndex];
      setLocalSelected(newSelected);
      onAnswer(newSelected);
    } else if (question.type === QUESTION_TYPES.FILL_BLANK) {
      const newSelected = [optionIndex];
      setLocalSelected(newSelected);
      onAnswer(newSelected);
    }
  };

  const handleMarkReview = () => {
    setIsMarked(!isMarked);
    onMarkReview(!isMarked);
  };

  const options = question.options || [];

  return (
    <Card variant="glass-dark" className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-white/40">
            Question {currentIndex + 1} of {totalQuestions}
            <span className="ml-2 px-2 py-0.5 rounded bg-primary/20 text-xs text-primary">
              {question.type}
            </span>
          </div>
          <h3 className="text-xl font-semibold mt-2">{question.question}</h3>
          {question.image && (
            <div className="mt-3 rounded-xl overflow-hidden">
              <img src={question.image} alt="Question visual" className="max-h-48 w-auto mx-auto" />
            </div>
          )}
        </div>
        <button
          onClick={handleMarkReview}
          className={`text-xl transition-all duration-300 ${isMarked ? 'text-accent' : 'text-white/30 hover:text-white/60'}`}
          aria-label={isMarked ? 'Unmark for review' : 'Mark for review'}
        >
          {isMarked ? <FaBookmark /> : <FaRegBookmark />}
        </button>
      </div>

      <div className="space-y-2">
        {options.map((option, index) => {
          const isSelected = localSelected.includes(index);
          let optionClass = 'quiz-option';
          if (isSelected) optionClass += ' quiz-option-selected';
          return (
            <motion.button
              key={index}
              className={optionClass}
              onClick={() => handleOptionClick(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-white/40 font-mono mr-2">{String.fromCharCode(65 + index)}.</span>
              <span>{option}</span>
              {isSelected && (
                <span className="ml-auto text-primary">✓</span>
              )}
            </motion.button>
          );
        })}
      </div>

      {question.explanation && (
        <div className="mt-3 p-3 rounded-xl bg-background-light/30 text-sm text-white/50 border border-white/5">
          <span className="font-semibold text-white/70">💡 Explanation:</span> {question.explanation}
        </div>
      )}
    </Card>
  );
});

QuestionCard.displayName = 'QuestionCard';

export default QuestionCard;