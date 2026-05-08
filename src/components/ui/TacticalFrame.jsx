import React from 'react';
import { motion } from 'framer-motion';

export const TacticalFrame = ({ children, className = '', glow = true, variant = 'emerald' }) => {
  const colors = {
    emerald: 'border-emerald-500/40 text-emerald-400',
    rose: 'border-rose-500/40 text-rose-500',
    yellow: 'border-yellow-500/40 text-yellow-500',
  };

  const glows = {
    emerald: 'shadow-[0_0_15px_rgba(16,185,129,0.2)]',
    rose: 'shadow-[0_0_15px_rgba(244,63,94,0.2)]',
    yellow: 'shadow-[0_0_15px_rgba(234,179,8,0.2)]',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, borderColor: 'rgba(16,185,129,0.8)' }}
      className={`relative border-2 p-6 bg-black/60 transition-all duration-300 ${colors[variant]} ${glow ? glows[variant] : ''} ${className}`}
    >
      {/* Corner Accents */}
      <div className={`absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 ${colors[variant]}`}></div>
      <div className={`absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 ${colors[variant]}`}></div>
      <div className={`absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 ${colors[variant]}`}></div>
      <div className={`absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 ${colors[variant]}`}></div>
      
      {children}
    </motion.div>
  );
};

export const GlitchText = ({ text, className = '' }) => {
  return (
    <motion.span
      animate={{
        textShadow: [
          '2px 0 #ff00c1, -2px 0 #00fff9',
          '2px 0 #ff00c1, -2px 0 #00fff9',
          '0 0 0 #ff00c1, 0 0 0 #00fff9',
          '1px 0 #ff00c1, -1px 0 #00fff9',
          '0 0 0 #ff00c1, 0 0 0 #00fff9'
        ],
      }}
      transition={{ repeat: Infinity, duration: 2, times: [0, 0.1, 0.2, 0.3, 1] }}
      className={className}
    >
      {text}
    </motion.span>
  );
};
