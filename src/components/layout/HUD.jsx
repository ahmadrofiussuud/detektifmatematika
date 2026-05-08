import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Timer } from 'lucide-react';

export const HUD = ({ mission, timeLeft, formatTime }) => {
  const isUrgent = timeLeft < 60;

  return (
    <header className="h-16 border-b border-emerald-500/30 bg-black/50 backdrop-blur-sm flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <motion.div 
          animate={{ rotate: [0, 90, 90, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="p-2 border border-emerald-500 bg-emerald-500/10"
        >
          <Terminal size={20} />
        </motion.div>
        <div>
          <h1 className="text-[10px] tracking-widest text-emerald-500/60 font-black uppercase">Mission Profile</h1>
          <p className="text-lg font-black tracking-tighter text-emerald-400 italic uppercase">{mission.name}</p>
        </div>
      </div>

      <motion.div 
        animate={isUrgent ? { scale: [1, 1.05, 1], backgroundColor: ['rgba(0,0,0,0.5)', 'rgba(244,63,94,0.1)', 'rgba(0,0,0,0.5)'] } : {}}
        transition={{ duration: 0.5, repeat: Infinity }}
        className={`flex items-center gap-6 px-8 py-2 border-x border-emerald-500/30 ${isUrgent ? 'text-rose-500 border-rose-500/50' : 'text-emerald-400'}`}
      >
        <Timer size={24} className={isUrgent ? 'animate-spin-slow' : ''} />
        <span className="text-xl lg:text-3xl font-black tracking-mono tabular-nums">{formatTime(timeLeft)}</span>
      </motion.div>

      <div className="flex items-center gap-8 text-right">
        <div className="hidden lg:block">
          <p className="text-[10px] text-emerald-500/40 uppercase font-black">Difficulty Level</p>
          <p className="text-xs font-black tracking-widest text-emerald-500/80">{mission.difficulty}</p>
        </div>
        <div>
          <p className="text-[10px] text-emerald-500/60 uppercase font-black">Network Status</p>
          <div className="flex items-center gap-2 justify-end">
            <motion.span 
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"
            ></motion.span>
            <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">Encrypted</span>
          </div>
        </div>
      </div>
    </header>
  );
};
