import React from 'react';
import { motion } from 'framer-motion';
import { Unlock, Star, Zap, Award } from 'lucide-react';
import { TacticalFrame } from '../ui/TacticalFrame';

export const Victory = ({ mission, playerXP, nextMission, lobby }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-emerald-400 font-mono crt flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Particle Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({length: 30}).map((_, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: [0, 1, 0], y: -500, x: Math.random() * 400 - 200 }}
            transition={{ repeat: Infinity, duration: Math.random() * 3 + 2, delay: Math.random() * 2 }}
            className="absolute bg-emerald-500/40 rounded-full w-1 h-1"
            style={{ left: Math.random() * 100 + '%' }}
          />
        ))}
      </div>

      <div className="text-center space-y-12 max-w-xl relative z-10">
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          className="relative inline-block"
        >
          <motion.div 
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute inset-0 bg-emerald-500 blur-[80px]"
          ></motion.div>
          <div className="relative p-10 border-4 border-emerald-500 shadow-[0_0_80px_rgba(16,185,129,0.5)] bg-black">
            <Unlock size={100} className="text-white" />
          </div>
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-6 -right-6 bg-yellow-500 text-black font-black p-4 rounded-full shadow-2xl transform rotate-12 flex flex-col items-center justify-center leading-none border-4 border-black"
          >
            <Star size={20} />
            <span className="text-[10px] mt-1 font-black">LEGENDARY</span>
          </motion.div>
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl font-black tracking-tighter italic leading-none uppercase"
          >
            Extraction <span className="text-white">Complete</span>
          </motion.h1>
          <p className="text-xl tracking-[0.5em] opacity-60 uppercase font-black text-emerald-500/80">Asset exfiltrated from Sector 0{mission.id}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-6 w-full">
          <TacticalFrame className="text-left group" variant="emerald">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
              <Zap size={40} className="text-yellow-500" />
            </div>
            <p className="text-[10px] font-black uppercase text-emerald-500/60 mb-2 tracking-widest">Yield Gained</p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-4xl font-black tracking-tighter text-yellow-500 italic"
            >
              +{mission.xpReward} <span className="text-xs uppercase opacity-60">XP</span>
            </motion.p>
          </TacticalFrame>
          
          <TacticalFrame className="text-left group" variant="emerald">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
              <Award size={40} />
            </div>
            <p className="text-[10px] font-black uppercase text-emerald-500/60 mb-2 tracking-widest">Recognition</p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xl font-black tracking-tighter text-white uppercase italic leading-tight"
            >
              {mission.badge}
            </motion.p>
          </TacticalFrame>
        </div>

        <div className="space-y-4 pt-8 w-full">
          {nextMission ? (
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextMission}
              className="w-full py-6 bg-emerald-500 text-black text-2xl font-black tracking-[0.2em] shadow-[0_8px_0_#059669] hover:shadow-none hover:translate-y-2 transition-all uppercase italic"
            >
              Proceed to Next Sector
            </motion.button>
          ) : (
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-black uppercase tracking-widest animate-pulse italic">
              All Strategic Sectors Compromised. Operational Mastery Confirmed.
            </div>
          )}
          <button 
            onClick={lobby}
            className="w-full py-4 border-2 border-emerald-500/30 text-emerald-500 text-sm font-black hover:bg-emerald-500/20 transition-all uppercase tracking-[0.3em] italic"
          >
            Return to Command Center
          </button>
        </div>
      </div>
    </div>
  );
};
