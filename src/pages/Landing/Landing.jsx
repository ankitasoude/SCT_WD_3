import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRocket, FaBrain, FaTrophy, FaUsers, FaArrowRight } from 'react-icons/fa';
import Card from '../../components/Common/Card';
import Button from '../../components/Common/Button';

const Landing = memo(() => {
  const features = [
    { icon: FaBrain, title: 'Multiple Question Types', desc: 'Single, Multiple, True/False, Fill in the blank, and Image-based questions.' },
    { icon: FaRocket, title: 'Timed Challenges', desc: 'Test your speed with per-question and overall timers.' },
    { icon: FaTrophy, title: 'Leaderboards', desc: 'Compete with others and see your rank.' },
    { icon: FaUsers, title: 'Community', desc: 'Share your results and challenge friends.' },
  ];

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center space-y-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold">
          <span className="gradient-text">Ultimate</span>
          <br />
          <span className="text-white">Interactive Quiz Master</span>
        </h1>
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
          Challenge your knowledge, track your progress, and become a quiz champion.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link to="/quiz/select">
          <Button variant="primary" size="lg" icon={FaArrowRight} iconPosition="right">
            Start Quiz
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl pt-8">
        {features.map((feature, index) => (
          <Card key={index} variant="glass-dark" className="text-left">
            <feature.icon className="text-3xl text-primary mb-3" />
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm text-white/50 mt-1">{feature.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
});

Landing.displayName = 'Landing';

export default Landing;