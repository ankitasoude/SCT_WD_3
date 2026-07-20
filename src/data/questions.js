import { DIFFICULTIES, QUESTION_TYPES } from '../utils/constants';

// Sample questions for each category and difficulty
// In a real app, these would be imported from separate JSON files

export const QUESTION_BANK = {
  technology: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'tech-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'What does CPU stand for?',
        options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Process Unit', 'Control Processing Unit'],
        correct: 0,
        explanation: 'CPU stands for Central Processing Unit, the primary component of a computer that performs most of the processing.'
      },
      {
        id: 'tech-easy-2',
        type: QUESTION_TYPES.TRUE_FALSE,
        question: 'The Internet and the World Wide Web are the same thing.',
        options: ['True', 'False'],
        correct: 1,
        explanation: 'The Internet is the network infrastructure, while the World Wide Web is a service that runs on it.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'tech-med-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Which programming language is known as the "mother of all languages"?',
        options: ['C', 'Java', 'Python', 'Assembly'],
        correct: 0,
        explanation: 'C is often called the mother of all languages because many modern languages are derived from it.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'tech-hard-1',
        type: QUESTION_TYPES.MULTIPLE,
        question: 'Which of the following are valid data structures in computer science?',
        options: ['Array', 'Stack', 'Queue', 'Tree'],
        correct: [0, 1, 2, 3],
        explanation: 'All four are fundamental data structures.'
      }
    ]
  },
  programming: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'prog-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'What is the output of `console.log(2 + "2")` in JavaScript?',
        options: ['4', '22', 'NaN', 'undefined'],
        correct: 1,
        explanation: 'The + operator with a string converts the number to a string, resulting in "22".'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'prog-med-1',
        type: QUESTION_TYPES.FILL_BLANK,
        question: 'In React, the hook used for side effects is _____.',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correct: 0,
        explanation: 'useEffect is used for side effects in functional components.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'prog-hard-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Which algorithm has O(log n) time complexity?',
        options: ['Binary Search', 'Linear Search', 'Bubble Sort', 'Merge Sort'],
        correct: 0,
        explanation: 'Binary Search has O(log n) time complexity.'
      }
    ]
  },
  general: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'gen-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'What is the capital of France?',
        options: ['London', 'Paris', 'Berlin', 'Madrid'],
        correct: 1,
        explanation: 'Paris is the capital of France.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'gen-med-1',
        type: QUESTION_TYPES.TRUE_FALSE,
        question: 'The Great Wall of China is visible from space with the naked eye.',
        options: ['True', 'False'],
        correct: 1,
        explanation: 'It is a myth; the Great Wall is not visible from space without aid.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'gen-hard-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Which element has the highest electronegativity?',
        options: ['Fluorine', 'Oxygen', 'Chlorine', 'Nitrogen'],
        correct: 0,
        explanation: 'Fluorine is the most electronegative element.'
      }
    ]
  },
  science: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'sci-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'What planet is known as the Red Planet?',
        options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
        correct: 0,
        explanation: 'Mars is called the Red Planet due to its reddish appearance.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'sci-med-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'What is the chemical symbol for water?',
        options: ['H2O', 'CO2', 'NaCl', 'HCl'],
        correct: 0,
        explanation: 'Water is H2O.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'sci-hard-1',
        type: QUESTION_TYPES.MULTIPLE,
        question: 'Which of the following are states of matter?',
        options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
        correct: [0, 1, 2, 3],
        explanation: 'All four are fundamental states of matter.'
      }
    ]
  },
  history: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'hist-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'In which year did World War II end?',
        options: ['1945', '1946', '1944', '1947'],
        correct: 0,
        explanation: 'World War II ended in 1945.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'hist-med-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Who was the first President of the United States?',
        options: ['George Washington', 'John Adams', 'Thomas Jefferson', 'Abraham Lincoln'],
        correct: 0,
        explanation: 'George Washington was the first President.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'hist-hard-1',
        type: QUESTION_TYPES.TRUE_FALSE,
        question: 'The ancient Egyptians built the pyramids as tombs for pharaohs.',
        options: ['True', 'False'],
        correct: 0,
        explanation: 'True, the pyramids were built as tombs for pharaohs and their consorts.'
      }
    ]
  },
  sports: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'sport-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'How many players are on a soccer team?',
        options: ['11', '10', '12', '9'],
        correct: 0,
        explanation: 'A soccer team has 11 players.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'sport-med-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Which country has won the most FIFA World Cups?',
        options: ['Brazil', 'Germany', 'Italy', 'Argentina'],
        correct: 0,
        explanation: 'Brazil has won 5 World Cups.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'sport-hard-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'In tennis, what is the term for a score of 0?',
        options: ['Love', 'Zero', 'Nil', 'Duck'],
        correct: 0,
        explanation: 'In tennis, a score of 0 is called "Love".'
      }
    ]
  },
  movies: {
    [DIFFICULTIES.EASY]: [
      {
        id: 'movie-easy-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Who directed the movie "Titanic"?',
        options: ['James Cameron', 'Steven Spielberg', 'Christopher Nolan', 'Quentin Tarantino'],
        correct: 0,
        explanation: 'James Cameron directed Titanic.'
      }
    ],
    [DIFFICULTIES.MEDIUM]: [
      {
        id: 'movie-med-1',
        type: QUESTION_TYPES.TRUE_FALSE,
        question: 'The movie "The Godfather" won the Academy Award for Best Picture in 1972.',
        options: ['True', 'False'],
        correct: 0,
        explanation: 'True, The Godfather won Best Picture in 1972.'
      }
    ],
    [DIFFICULTIES.HARD]: [
      {
        id: 'movie-hard-1',
        type: QUESTION_TYPES.SINGLE,
        question: 'Which film holds the record for the most Oscars won?',
        options: ['Ben-Hur', 'Titanic', 'The Lord of the Rings: The Return of the King', 'All About Eve'],
        correct: 2,
        explanation: 'Return of the King won 11 Oscars, tied with Ben-Hur and Titanic, but it holds the record for the most wins in a single ceremony (all 11).'
      }
    ]
  }
};

// Helper to get questions by category and difficulty
export const getQuestions = (category, difficulty, count = 5) => {
  const questions = QUESTION_BANK[category]?.[difficulty] || [];
  // Shuffle and return requested count
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};