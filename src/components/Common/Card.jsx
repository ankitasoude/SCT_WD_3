import React, { memo } from 'react';
import { motion } from 'framer-motion';

const Card = memo(({ children, className = '', variant = 'glass', animate = true, hover = true, ...props }) => {
  const variants = {
    glass: 'glass',
    'glass-dark': 'glass-dark',
    solid: 'bg-background-light/80 border border-white/10',
    gradient: 'gradient-bg',
    neumorph: 'shadow-neumorph bg-background-light/50',
  };

  const baseClasses = `rounded-2xl p-6 transition-all duration-300 ${variants[variant]} ${className}`;

  const content = (
    <div className={`${baseClasses} ${hover ? 'card-hover' : ''}`} {...props}>
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
    >
      {content}
    </motion.div>
  );
});

Card.displayName = 'Card';

export default Card;