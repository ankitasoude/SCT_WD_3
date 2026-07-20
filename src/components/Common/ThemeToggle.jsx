import React, { memo, useContext } from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { ThemeContext } from '../../context/ThemeContext';

const ThemeToggle = memo(() => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
        isDark ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gradient-to-r from-yellow-400 to-orange-500'
      } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background shadow-lg hover:shadow-glow-primary`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center`}
        animate={{ x: isDark ? 28 : 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? <FaMoon className="w-3 h-3 text-primary" /> : <FaSun className="w-3 h-3 text-yellow-500" />}
      </motion.div>
    </motion.button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;