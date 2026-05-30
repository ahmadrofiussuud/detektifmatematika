import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Zap } from 'lucide-react';

export const TimerBar = ({ timeLeft, totalTime, isBossFight = false }) => {
  const percentage = Math.max(0, Math.min(100, (timeLeft / totalTime) * 100));
  const isCritical = percentage < 30; // shake threshold for boss fight

  // Color logic: boss fight starts orange, normal starts green
  const getColorClass = () => {
    if (percentage < 25) return 'bg-rose-400'; // red/urgent (both modes)
    if (isBossFight) {
      if (percentage < 60) return 'bg-orange-400'; // boss: orange mid
      return 'bg-orange-500';                       // boss: orange start
    }
    if (percentage < 60) return 'bg-amber-400'; // normal yellow mid
    return 'bg-emerald-400';                     // normal green safe
  };

  const isUrgent = percentage < 25;

  return (
    <div className="w-full flex items-center gap-3">
      <div className={`p-2 border-2 border-black rounded-xl shadow-sm bg-white shrink-0 
        ${isUrgent ? 'animate-bounce text-rose-500' : isBossFight ? 'text-orange-500' : 'text-slate-600'}`}
      >
        {isBossFight
          ? <Zap size={20} className={isBossFight ? 'animate-pulse' : ''} />
          : <Timer size={20} className={isUrgent ? 'animate-spin-slow' : ''} />
        }
      </div>

      <div className="flex-1 flex flex-col gap-0.5">
        {/* Boss fight label */}
        {isBossFight && (
          <span className="text-[8px] font-black text-orange-600 uppercase tracking-widest">
            ⚡ Misi Pamungkas
          </span>
        )}

        <motion.div
          // Shake animation when critical on boss fight
          animate={isBossFight && isCritical
            ? { x: [0, -4, 4, -4, 4, 0] }
            : { x: 0 }
          }
          transition={isBossFight && isCritical
            ? { repeat: Infinity, duration: 0.45, ease: 'easeInOut' }
            : {}
          }
          className="h-6 bg-slate-100 border-3 border-black rounded-full overflow-hidden p-0.5 relative shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1)]"
        >
          <motion.div
            initial={{ width: '100%' }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'linear' }}
            className={`h-full rounded-full border border-black/10 transition-colors duration-500 ${getColorClass()}`}
          />
          {/* Floating percentage text */}
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-slate-800 tracking-wider">
            SISA WAKTU: {Math.floor(timeLeft / 60)}m {timeLeft % 60}d ({Math.round(percentage)}%)
          </span>
        </motion.div>
      </div>
    </div>
  );
};
export default TimerBar;

