import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const StarRating = ({ stars = 3, size = 'md' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-14 h-14',
    lg: 'w-20 h-20'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-2xl'
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        {[1, 2, 3].map((index) => {
          const isActive = index <= stars;
          return (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -30 }}
              animate={{ 
                scale: isActive ? 1 : 0.8, 
                rotate: 0,
                filter: isActive ? 'none' : 'grayscale(100%) opacity(30%)'
              }}
              transition={{ 
                type: 'spring', 
                stiffness: 200, 
                damping: 12, 
                delay: index * 0.15 
              }}
              className={`p-2 border-3 border-black bg-white rounded-2xl shadow-[3px_3px_0px_#000] relative flex items-center justify-center ${sizes[size]}
                ${isActive ? 'bg-yellow-100' : 'bg-slate-100'}`}
            >
              <Star 
                className={`w-full h-full stroke-[2.5]
                  ${isActive ? 'text-amber-500 fill-yellow-400 animate-pulse' : 'text-slate-400'}`} 
              />
              
              {isActive && (
                <span className="absolute -top-1 -right-1 text-xs animate-ping">✨</span>
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* Friendly descriptive text */}
      <span className={`font-black uppercase tracking-wider text-slate-700 bg-white border-2 border-black rounded-full px-4 py-0.5 shadow-sm mt-1 ${textSizes[size]}`}>
        {stars === 3 ? '⭐⭐⭐ Sempurna!' : stars === 2 ? '⭐⭐ Hebat!' : '⭐ Luar Biasa!'}
      </span>
    </div>
  );
};
export default StarRating;
