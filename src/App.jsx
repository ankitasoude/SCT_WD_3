import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { QuizProvider } from './context/QuizContext';
import Layout from './components/Layout/Layout';
import LoadingSpinner from './components/Common/LoadingSpinner';

// Lazy load pages for code splitting
const Landing = lazy(() => import('./pages/Landing/Landing'));
const QuizSelection = lazy(() => import('./pages/Quiz/QuizSelection'));
const QuizInstructions = lazy(() => import('./pages/Quiz/QuizInstructions'));
const QuizPlay = lazy(() => import('./pages/Quiz/QuizPlay'));
const QuizResults = lazy(() => import('./pages/Quiz/QuizResults'));
const Leaderboard = lazy(() => import('./pages/Leaderboard/Leaderboard'));
const Profile = lazy(() => import('./pages/Profile/Profile'));

function App() {
  return (
    <ThemeProvider>
      <QuizProvider>
        <BrowserRouter>
          <Layout>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/quiz/select" element={<QuizSelection />} />
                <Route path="/quiz/instructions/:category/:difficulty" element={<QuizInstructions />} />
                <Route path="/quiz/play" element={<QuizPlay />} />
                <Route path="/quiz/results" element={<QuizResults />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </QuizProvider>
    </ThemeProvider>
  );
}

export default App;