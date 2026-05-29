import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Zap } from 'lucide-react';

export const ProgressBadge = ({ xp = 0, className = '' }) => {
  // 1 Rank level per 300 XP
  const xpPerLevel = 300;
  const currentLevel = Math.floor(xp / xpPerLevel) + 1;
  const currentLevelXP = xp % xpPerLevel;
  const percentage = Math.round((currentLevelXP / xpPerLevel) * 100);

  return (
    <div className={`bg-white border-3 border-black p-4 rounded-3xl playful-shadow flex flex-col sm:flex-row items-center gap-4 ${className}`}>
      
      {/* Rank Indicator Badge Circle */}
      <div className="w-16 h-16 bg-[#e0f2fe] border-3 border-black rounded-full flex flex-col items-center justify-center relative shrink-0 shadow-sm">
        <Award className="text-blue-700 w-8 h-8 -mt-0.5 shrink-0" />
        <span className="text-[10px] font-black text-slate-800 -mt-1 uppercase">Rank {currentLevel}</span>
        
        {/* Decorative Mini-Stars */}
        <span className="absolute -top-1 -right-1 text-sm animate-pulse">⭐️</span>
      </div>

      {/* Progress detail */}
      <div className="flex-1 w-full space-y-1.5">
        <div className="flex justify-between items-end text-xs font-black">
          <span className="text-indigo-700 flex items-center gap-1">
            <Compass size={14} className="animate-spin-slow" /> Petualang Cilik
          </span>
          <span className="text-amber-600 flex items-center gap-0.5">
            <Zap size={14} className="fill-amber-300 stroke-amber-600 animate-bounce" /> {xp} / {currentLevel * xpPerLevel} Bintang
          </span>
        </div>

        {/* Progress Bar container */}
        <div className="h-5 bg-slate-100 border-2 border-black rounded-full overflow-hidden p-0.5 relative shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="h-full bg-gradient-to-r from-[#86efac] to-[#4ade80] rounded-full border border-black/10 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.4)]"
          />
          <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-slate-800 uppercase">
            Kemajuan Level: {percentage}%
          </span>
        </div>
      </div>
    </div>
  );
};
export default ProgressBadge;
