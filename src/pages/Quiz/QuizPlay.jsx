import React, { memo, useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaFlagCheckered, FaRegBookmark } from 'react-icons/fa';
import { useQuiz } from '../../hooks/useQuiz';
import { useTimer } from '../../hooks/useTimer';
import { DEFAULT_TIMER } from '../../utils/constants';
import QuestionCard from '../../components/Quiz/QuestionCard';
import ProgressBar from '../../components/Quiz/ProgressBar';
import Timer from '../../components/Quiz/Timer';
import Button from '../../components/Common/Button';
import Card from '../../components/Common/Card';

const QuizPlay = memo(() => {
  const navigate = useNavigate();
  const {
    state,
    loadQuiz,
    answerQuestion,
    markReview,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    setQuestionTime,
    setTotalTime,
    completeQuiz,
    currentQuestion,
    resetQuiz,
  } = useQuiz();

  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const questionStartTime = useRef(Date.now());
  const totalStartTime = useRef(Date.now());

  // Timer for overall quiz
  const { time: totalTime, isRunning: totalRunning, start: startTotal, pause: pauseTotal, reset: resetTotal } = useTimer(
    DEFAULT_TIMER.total,
    false,
    () => handleAutoSubmit()
  );

  // Timer per question (we manage separately)
  const [perQuestionTime, setPerQuestionTime] = useState(DEFAULT_TIMER.perQuestion);
  const perQuestionInterval = useRef(null);

  // Load quiz if not loaded
  useEffect(() => {
    if (!state.quizStarted && state.category && state.difficulty) {
      loadQuiz(state.category, state.difficulty);
    }
    // Start total timer when quiz starts
    if (state.quizStarted && !totalRunning) {
      startTotal();
      totalStartTime.current = Date.now();
    }
  }, [state.quizStarted, state.category, state.difficulty, loadQuiz, totalRunning, startTotal]);

  // Per-question timer
  useEffect(() => {
    if (state.quizStarted && !state.quizCompleted && currentQuestion) {
      setPerQuestionTime(DEFAULT_TIMER.perQuestion);
      perQuestionInterval.current = setInterval(() => {
        setPerQuestionTime(prev => {
          if (prev <= 1) {
            clearInterval(perQuestionInterval.current);
            // Auto move to next if time's up
            handleNext();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(perQuestionInterval.current);
  }, [state.quizStarted, state.quizCompleted, currentQuestion]);

  // Update selected answers when current question changes
  useEffect(() => {
    if (currentQuestion && state.answers[state.currentQuestionIndex]) {
      setSelectedAnswers(state.answers[state.currentQuestionIndex]);
    } else {
      setSelectedAnswers([]);
    }
    // Record time spent on previous question
    if (state.currentQuestionIndex > 0) {
      const timeSpent = Math.floor((Date.now() - questionStartTime.current) / 1000);
      setQuestionTime(state.currentQuestionIndex - 1, timeSpent);
    }
    questionStartTime.current = Date.now();
  }, [state.currentQuestionIndex, currentQuestion, state.answers, setQuestionTime]);

  const handleAnswer = (selected) => {
    answerQuestion(state.currentQuestionIndex, selected);
    setSelectedAnswers(selected);
  };

  const handleMarkReview = (mark) => {
    markReview(state.currentQuestionIndex, mark);
  };

  const handleNext = () => {
    if (state.currentQuestionIndex < state.questions.length - 1) {
      nextQuestion();
    } else {
      // Last question - submit
      handleSubmit();
    }
  };

  const handlePrev = () => {
    prevQuestion();
  };

  const handleSubmit = () => {
    // Record final time
    const totalTimeSpent = Math.floor((Date.now() - totalStartTime.current) / 1000);
    setTotalTime(totalTimeSpent);
    pauseTotal();
    completeQuiz();
    // Save history and leaderboard
    navigate('/quiz/results');
  };

  const handleAutoSubmit = () => {
    handleSubmit();
  };

  const goToQuestionIndex = (index) => {
    goToQuestion(index);
  };

  if (!state.quizStarted || state.questions.length === 0) {
    return <div className="text-center py-20">Loading quiz...</div>;
  }

  if (state.quizCompleted) {
    return <div className="text-center py-20">Quiz completed. Redirecting...</div>;
  }

  const totalQuestions = state.questions.length;
  const currentIndex = state.currentQuestionIndex;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/quiz/select')}
            ariaLabel="Go back"
          >
            <FaArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <span className="text-sm text-white/40">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <ProgressBar current={currentIndex + 1} total={totalQuestions} showLabel={false} />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Timer time={totalTime} total={DEFAULT_TIMER.total} isRunning={totalRunning} label="Total" />
          <Timer time={perQuestionTime} total={DEFAULT_TIMER.perQuestion} isRunning={totalRunning} label="Question" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentQuestion && (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <QuestionCard
              question={currentQuestion}
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
              onAnswer={handleAnswer}
              onMarkReview={handleMarkReview}
              selectedAnswers={selectedAnswers}
              isReview={state.markedForReview[currentIndex] || false}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handlePrev} disabled={currentIndex === 0}>
            <FaArrowLeft className="w-4 h-4" />
            Previous
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => goToQuestionIndex(0)} disabled={currentIndex === 0}>
            First
          </Button>
          <Button variant="secondary" onClick={() => goToQuestionIndex(totalQuestions - 1)} disabled={currentIndex === totalQuestions - 1}>
            Last
          </Button>
        </div>
        <div className="flex gap-2">
          {currentIndex === totalQuestions - 1 ? (
            <Button variant="success" onClick={handleSubmit} icon={FaFlagCheckered}>
              Submit
            </Button>
          ) : (
            <Button variant="primary" onClick={handleNext} icon={FaArrowRight} iconPosition="right">
              Next
            </Button>
          )}
        </div>
      </div>

      {/* Question navigation dots */}
      <Card variant="glass-dark" className="p-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {state.questions.map((_, index) => {
            const isAnswered = state.answers[index] && state.answers[index].length > 0;
            const isMarked = state.markedForReview[index];
            const isCurrent = index === currentIndex;
            return (
              <button
                key={index}
                className={`w-8 h-8 rounded-lg transition-all duration-300 text-xs font-semibold ${
                  isCurrent
                    ? 'gradient-bg text-white shadow-glow-primary'
                    : isAnswered
                    ? 'bg-success/30 text-success border border-success/30'
                    : isMarked
                    ? 'bg-accent/30 text-accent border border-accent/30'
                    : 'bg-white/10 text-white/30 hover:bg-white/20'
                }`}
                onClick={() => goToQuestionIndex(index)}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
});

QuizPlay.displayName = 'QuizPlay';

export default QuizPlay;