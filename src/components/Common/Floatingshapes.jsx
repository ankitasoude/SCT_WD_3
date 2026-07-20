import React, { memo } from 'react';
import { motion } from 'framer-motion';

const FloatingShapes = memo(() => {
  const shapes = [
    { color: 'primary', size: 'w-64 h-64', top: '-10%', left: '-5%', delay: 0 },
    { color: 'secondary', size: 'w-48 h-48', bottom: '-5%', right: '-5%', delay: 2 },
    { color: 'purple-600', size: 'w-56 h-56', top: '40%', left: '50%', delay: 4 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full mix-blend-multiply filter blur-3xl opacity-20 ${shape.color} ${shape.size}`}
          style={{ top: shape.top, left: shape.left, right: shape.right, bottom: shape.bottom }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
});

FloatingShapes.displayName = 'FloatingShapes';

export default FloatingShapes;