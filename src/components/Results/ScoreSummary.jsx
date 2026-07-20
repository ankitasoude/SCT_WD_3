import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaTimesCircle, FaHourglassHalf } from 'react-icons/fa';
import Card from '../Common/Card';

const ScoreSummary = memo(({ correct, wrong, skipped, total, score, percentage }) => {
  const stats = [
    { label: 'Correct', value: correct, icon: FaCheckCircle, color: 'text-success' },
    { label: 'Wrong', value: wrong, icon: FaTimesCircle, color: 'text-danger' },
    { label: 'Skipped', value: skipped, icon: FaHourglassHalf, color: 'text-accent' },
  ];

  return (
    <Card variant="glass-dark">
      <div className="text-center mb-6">
        <div className="text-4xl font-bold gradient-text">{score}</div>
        <div className="text-sm text-white/40">Total Score</div>
        <div className="text-2xl font-bold text-white/80">{percentage}%</div>
        <div className="text-sm text-white/40">Accuracy</div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className={`flex items-center justify-center gap-1 ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
              <span className="font-bold text-lg">{stat.value}</span>
            </div>
            <div className="text-xs text-white/30 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
});

ScoreSummary.displayName = 'ScoreSummary';

export default ScoreSummary;