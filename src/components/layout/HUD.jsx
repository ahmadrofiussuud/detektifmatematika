import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Timer, MapPin } from 'lucide-react';

export const HUD = ({ mission, timeLeft, formatTime }) => {
  const isUrgent = timeLeft < 60;
  const faseChar = mission.worldId === 1 ? 'A' : mission.worldId === 2 ? 'B' : 'C';

  const formatMinutesSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}d`;
  };

  return (
    <header className="bg-sky-100 border-b-4 border-black p-4 flex flex-col md:flex-row md:items-center md:justify-between px-6 gap-4 relative z-40">
      {/* Title / Location Section */}
      <div className="flex items-center gap-3">
        <motion.div 
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="p-2 border-2 border-black bg-yellow-300 rounded-2xl shadow-sm"
        >
          <Compass size={24} className="text-amber-700" />
        </motion.div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#ef4444] text-white border-2 border-black rounded-full px-2 py-0.5 font-bold flex items-center gap-1 shadow-sm">
              🇮🇩 INDONESIA
            </span>
            <span className="text-[10px] bg-[#3b82f6] text-white border-2 border-black rounded-full px-2 py-0.5 font-bold shadow-sm">
              Fase {faseChar}
            </span>
          </div>
          <h1 className="text-lg font-extrabold tracking-tight text-slate-800 uppercase flex items-center gap-1">
            <MapPin size={16} className="text-amber-500 inline" /> {mission.title}
          </h1>
        </div>
      </div>

      {/* Timer Section */}
      <motion.div 
        animate={isUrgent ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.5, repeat: Infinity }}
        className={`flex items-center justify-center gap-3 px-6 py-2 border-3 border-black rounded-2xl shadow-[3px_3px_0px_#000]
          ${isUrgent ? 'bg-rose-200 text-rose-700 animate-pulse' : 'bg-yellow-100 text-[#0b1329]'}`}
      >
        <Timer size={24} className={isUrgent ? 'animate-spin-slow' : 'text-[#0b1329]'} />
        <span className="text-xl md:text-2xl font-black tracking-wider tabular-nums text-[#0b1329]">
          Waktu: {formatMinutesSeconds(timeLeft)}
        </span>
      </motion.div>

      {/* Stats/Fase Level Section */}
      <div className="flex items-center gap-4 text-right justify-between md:justify-end">
        <div className="text-left md:text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase">Materi Belajar</p>
          <p className="text-xs font-extrabold text-indigo-600">{mission.material.concept}</p>
        </div>
      </div>
    </header>
  );
};
