import React, { memo } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../Common/Navbar';
import FloatingShapes from '../Common/FloatingShapes';

const Layout = memo(({ children }) => {
  return (
    <div className="min-h-screen bg-soft-gradient relative overflow-x-hidden">
      <FloatingShapes />
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4 py-8 pb-24 relative z-10"
      >
        {children}
      </motion.main>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;