import React, { createContext, useReducer, useContext, useMemo } from 'react';
import { STORAGE_KEYS } from '../utils/constants';

// Initial state
const initialState = {
  category: null,
  difficulty: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  markedForReview: [],
  quizStarted: false,
  quizCompleted: false,
  timePerQuestion: [],
  totalTime: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  skipped: 0,
  results: null,
};

const QuizContext = createContext();

const quizReducer = (state, action) => {
  switch (action.type) {
    case 'SET_QUIZ': {
      const { category, difficulty, questions } = action.payload;
      return {
        ...state,
        category,
        difficulty,
        questions,
        currentQuestionIndex: 0,
        answers: questions.map(() => []),
        markedForReview: questions.map(() => false),
        quizStarted: true,
        quizCompleted: false,
        timePerQuestion: questions.map(() => 0),
        totalTime: 0,
        score: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        results: null,
      };
    }
    case 'ANSWER_QUESTION': {
      const { questionIndex, selected } = action.payload;
      const newAnswers = [...state.answers];
      newAnswers[questionIndex] = selected;
      return { ...state, answers: newAnswers };
    }
    case 'MARK_REVIEW': {
      const { questionIndex, mark } = action.payload;
      const newMarked = [...state.markedForReview];
      newMarked[questionIndex] = mark;
      return { ...state, markedForReview: newMarked };
    }
    case 'SET_QUESTION_INDEX': {
      return { ...state, currentQuestionIndex: action.payload };
    }
    case 'NEXT_QUESTION': {
      const next = Math.min(state.currentQuestionIndex + 1, state.questions.length - 1);
      return { ...state, currentQuestionIndex: next };
    }
    case 'PREV_QUESTION': {
      const prev = Math.max(state.currentQuestionIndex - 1, 0);
      return { ...state, currentQuestionIndex: prev };
    }
    case 'SET_TIME_PER_QUESTION': {
      const { questionIndex, time } = action.payload;
      const newTimes = [...state.timePerQuestion];
      newTimes[questionIndex] = time;
      return { ...state, timePerQuestion: newTimes };
    }
    case 'SET_TOTAL_TIME': {
      return { ...state, totalTime: action.payload };
    }
    case 'COMPLETE_QUIZ': {
      return { ...state, quizCompleted: true };
    }
    case 'SET_RESULTS': {
      const { score, correct, wrong, skipped } = action.payload;
      return { ...state, score, correct, wrong, skipped, results: action.payload };
    }
    case 'RESET_QUIZ': {
      return initialState;
    }
    default:
      return state;
  }
};

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};