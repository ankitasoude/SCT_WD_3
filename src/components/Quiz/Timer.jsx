import React, { memo } from 'react';
import { motion } from 'framer-motion';

const Timer = memo(({ time, total, isRunning, label }) => {
  const percentage = total > 0 ? (time / total) * 100 : 0;
  const isWarning = percentage < 20 && time > 0;

  return (
    <div className="flex items-center gap-2">
      <div className="text-sm text-white/40">{label}:</div>
      <motion.div
        className={`font-mono font-bold ${isWarning ? 'text-danger animate-pulse' : 'text-white'}`}
        animate={isWarning ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        {String(Math.floor(time / 60)).padStart(2, '0')}:
        {String(time % 60).padStart(2, '0')}
      </motion.div>
    </div>
  );
});

Timer.displayName = 'Timer';

export default Timer;