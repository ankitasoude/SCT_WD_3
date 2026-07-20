import { useState, useEffect, useCallback, useMemo } from 'react';
import { useQuiz as useQuizContext } from '../context/QuizContext';
import { getQuestions } from '../data/questions';
import { shuffleArray } from '../utils/helpers';

export const useQuiz = () => {
  const { state, dispatch } = useQuizContext();
  const [currentTime, setCurrentTime] = useState(0);

  const loadQuiz = useCallback((category, difficulty, questionCount = 5) => {
    const questions = getQuestions(category, difficulty, questionCount);
    // Shuffle options for each question
    const shuffledQuestions = questions.map(q => ({
      ...q,
      options: shuffleArray(q.options),
      // correct index might need adjustment if we shuffle options; but we keep consistent
    }));
    dispatch({ type: 'SET_QUIZ', payload: { category, difficulty, questions: shuffledQuestions } });
  }, [dispatch]);

  const answerQuestion = useCallback((questionIndex, selected) => {
    dispatch({ type: 'ANSWER_QUESTION', payload: { questionIndex, selected } });
  }, [dispatch]);

  const markReview = useCallback((questionIndex, mark) => {
    dispatch({ type: 'MARK_REVIEW', payload: { questionIndex, mark } });
  }, [dispatch]);

  const goToQuestion = useCallback((index) => {
    dispatch({ type: 'SET_QUESTION_INDEX', payload: index });
  }, [dispatch]);

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, [dispatch]);

  const prevQuestion = useCallback(() => {
    dispatch({ type: 'PREV_QUESTION' });
  }, [dispatch]);

  const setQuestionTime = useCallback((questionIndex, time) => {
    dispatch({ type: 'SET_TIME_PER_QUESTION', payload: { questionIndex, time } });
  }, [dispatch]);

  const setTotalTime = useCallback((time) => {
    dispatch({ type: 'SET_TOTAL_TIME', payload: time });
  }, [dispatch]);

  const completeQuiz = useCallback(() => {
    dispatch({ type: 'COMPLETE_QUIZ' });
    // Calculate results
    const { questions, answers } = state;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let score = 0;
    questions.forEach((q, index) => {
      const answer = answers[index] || [];
      const isCorrect = JSON.stringify(answer.sort()) === JSON.stringify(q.correct.sort());
      if (answer.length === 0) {
        skipped++;
      } else if (isCorrect) {
        correct++;
        score += 10;
      } else {
        wrong++;
        score -= 2;
      }
    });
    dispatch({ type: 'SET_RESULTS', payload: { score, correct, wrong, skipped } });
  }, [dispatch, state]);

  const resetQuiz = useCallback(() => {
    dispatch({ type: 'RESET_QUIZ' });
  }, [dispatch]);

  // Memoized current question
  const currentQuestion = useMemo(() => {
    if (!state.questions.length) return null;
    return state.questions[state.currentQuestionIndex];
  }, [state.questions, state.currentQuestionIndex]);

  return {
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
    resetQuiz,
    currentQuestion,
    currentTime,
    setCurrentTime,
  };
};