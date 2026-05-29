import React from 'react';
import { motion } from 'framer-motion';

export const PlayfulCard = ({ 
  children, 
  className = '', 
  onClick, 
  color = 'cream', 
  bubbly = true,
  delay = 0 
}) => {
  const colors = {
    cream: 'bg-[#fdfbfc] text-slate-800 border-black playful-shadow',
    sky: 'bg-[#bae6fd] text-slate-800 border-black playful-shadow-emerald',
    emerald: 'bg-[#bbf7d0] text-slate-800 border-black playful-shadow-emerald',
    amber: 'bg-[#fef08a] text-slate-800 border-black playful-shadow-amber',
    rose: 'bg-[#fecdd3] text-slate-800 border-black playful-shadow-rose',
    white: 'bg-white text-slate-800 border-black playful-shadow'
  };

  const Component = onClick ? motion.button : motion.div;

  const motionProps = bubbly 
    ? {
        initial: { opacity: 0, y: 15, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        whileHover: onClick ? { scale: 1.03, y: -4 } : {},
        whileTap: onClick ? { scale: 0.98 } : {},
        transition: { type: 'spring', stiffness: 300, damping: 20, delay }
      }
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay }
      };

  return (
    <Component
      onClick={onClick}
      {...motionProps}
      className={`relative playful-border rounded-3xl p-6 transition-all duration-200 ${colors[color]} ${className}`}
    >
      {children}
    </Component>
  );
};
