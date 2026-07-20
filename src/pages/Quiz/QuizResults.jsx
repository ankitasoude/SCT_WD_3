import React, { memo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaRedo, FaDownload, FaShare } from 'react-icons/fa';
import { useQuiz } from '../../hooks/useQuiz';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { calculatePercentage, getGrade, getAchievement } from '../../utils/helpers';
import { leaderboardService } from '../../services/leaderboardService';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';
import ScoreSummary from '../../components/Results/ScoreSummary';
import ResultChart from '../../components/Results/ResultChart';
import { STORAGE_KEYS } from '../../utils/constants';

const QuizResults = memo(() => {
  const navigate = useNavigate();
  const { state, resetQuiz } = useQuiz();
  const [userProfile] = useLocalStorage(STORAGE_KEYS.USER_PROFILE, { name: 'Player', avatar: '🦊' });
  const [leaderboardEntry, setLeaderboardEntry] = useState(null);

  const { results, category, difficulty, totalTime, questions, answers } = state;
  const totalQuestions = questions.length;
  const correct = results?.correct || 0;
  const wrong = results?.wrong || 0;
  const skipped = results?.skipped || 0;
  const score = results?.score || 0;
  const percentage = calculatePercentage(score, totalQuestions * 10);
  const grade = getGrade(percentage);
  const achievement = getAchievement(score, totalQuestions);

  useEffect(() => {
    if (results && userProfile.name) {
      const entry = leaderboardService.addEntry(
        userProfile.name,
        userProfile.avatar,
        score,
        category,
        difficulty,
        totalQuestions,
        correct,
        wrong,
        skipped,
        totalTime
      );
      setLeaderboardEntry(entry);
    }
  }, [results, userProfile, category, difficulty, totalQuestions, correct, wrong, skipped, score, totalTime]);

  const handleRestart = () => {
    resetQuiz();
    navigate('/quiz/select');
  };

  const handleHome = () => {
    resetQuiz();
    navigate('/');
  };

  const handleExport = () => {
    // Generate CSV
    const rows = [
      ['Question', 'Your Answer', 'Correct Answer', 'Status'],
      ...questions.map((q, i) => {
        const userAns = answers[i] || [];
        const correctAns = q.correct;
        const status = userAns.length === 0 ? 'Skipped' : JSON.stringify(userAns.sort()) === JSON.stringify(correctAns.sort()) ? 'Correct' : 'Wrong';
        return [
          q.question.substring(0, 30) + '...',
          userAns.map(idx => q.options[idx]).join(', ') || 'N/A',
          correctAns.map(idx => q.options[idx]).join(', '),
          status
        ];
      })
    ];
    const csv = rows.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-results-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const text = `I scored ${score} points (${percentage}%) in the ${category} quiz! Can you beat me?`;
    if (navigator.share) {
      navigator.share({ title: 'Quiz Results', text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  if (!results) {
    return <div className="text-center py-20">No results available. Please complete a quiz first.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold gradient-text">Quiz Complete!</h2>
        <div className="flex justify-center items-center gap-3 mt-2">
          <span className="text-2xl">{achievement.icon}</span>
          <span className="text-lg text-white/60">{achievement.label}</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScoreSummary
          correct={correct}
          wrong={wrong}
          skipped={skipped}
          total={totalQuestions}
          score={score}
          percentage={percentage}
        />
        <Card variant="glass-dark" className="text-center">
          <div className="text-5xl font-bold text-primary">{grade.label}</div>
          <div className="text-sm text-white/40 mt-1">Grade</div>
          <div className="mt-2 text-sm text-white/50">
            {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good Job!' : 'Keep Practicing!'}
          </div>
        </Card>
        <Card variant="glass-dark" className="text-center">
          <div className="text-3xl font-bold text-accent">{Math.floor(totalTime / 60)}m {totalTime % 60}s</div>
          <div className="text-sm text-white/40 mt-1">Total Time</div>
          <div className="text-xs text-white/30 mt-2">
            Category: {category} • Difficulty: {difficulty}
          </div>
        </Card>
      </div>

      <ResultChart correct={correct} wrong={wrong} skipped={skipped} totalQuestions={totalQuestions} />

      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="primary" onClick={handleRestart} icon={FaRedo}>
          Try Again
        </Button>
        <Button variant="secondary" onClick={handleHome} icon={FaHome}>
          Home
        </Button>
        <Button variant="outline" onClick={handleExport} icon={FaDownload}>
          Export CSV
        </Button>
        <Button variant="outline" onClick={handleShare} icon={FaShare}>
          Share
        </Button>
      </div>
    </div>
  );
});

QuizResults.displayName = 'QuizResults';

export default QuizResults;