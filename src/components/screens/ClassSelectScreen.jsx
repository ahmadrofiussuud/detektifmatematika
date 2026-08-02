import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { Sparkles, Lock } from 'lucide-react';
import { CLASS_CONFIG } from '../../data/classConfig';
import { WorldBackground } from '../ui/WorldBackground';

export const ClassSelectScreen = ({ onSelectClass }) => {
  const [selectedClassLocal, setSelectedClassLocal] = useState(null);
  const [rakaMood, setRakaMood] = useState('thinking');

  // Interactive Grade Card list
  const grades = [
    { id: 1, icon: '🌱', bg: 'bg-[#E8F5E9]', border: 'border-emerald-400', label: 'Kelas 1', locked: true },
    { id: 2, icon: '🌿', bg: 'bg-[#C8E6C9]', border: 'border-green-400',   label: 'Kelas 2', locked: true },
    { id: 3, icon: '⭐', bg: 'bg-[#FFF9C4]', border: 'border-amber-400',   label: 'Kelas 3', locked: true },
    { id: 4, icon: '🌟', bg: 'bg-[#FFE0B2]', border: 'border-orange-400',  label: 'Kelas 4', locked: false },
    { id: 5, icon: '🚀', bg: 'bg-[#E1F5FE]', border: 'border-blue-400',   label: 'Kelas 5', locked: true },
    { id: 6, icon: '🏆', bg: 'bg-[#F3E5F5]', border: 'border-purple-400', label: 'Kelas 6', locked: true },
  ];

  // Web Audio chime on select
  const playSelectChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const playNote = (freq, startOffset, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + startOffset);
        osc.stop(ctx.currentTime + startOffset + duration);
      };
      playNote(523.25, 0, 0.25); // C5
      playNote(659.25, 0.08, 0.3); // E5
      playNote(783.99, 0.16, 0.4); // G5
    } catch (e) {
      console.warn(e);
    }
  };

  const handleCardClick = (id) => {
    const grade = grades.find(g => g.id === id);
    if (grade?.locked) return; // Block locked classes
    if (selectedClassLocal) return; // Prevent double select
    setSelectedClassLocal(id);
    setRakaMood('happy');
    playSelectChime();

    // Store choice and transition after 1 second
    setTimeout(() => {
      localStorage.setItem('ekspedisi_kelas', id.toString());
      onSelectClass(id);
    }, 1200);
  };

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans p-6 flex flex-col items-center justify-start md:justify-center relative overflow-y-auto">
      <WorldBackground worldId={1} />

      <div className="max-w-2xl w-full text-center space-y-6 relative z-10">
        
        {/* Raka mascot thinking/celebrating */}
        <div className="flex justify-center">
          <MascotDisplay expression={rakaMood} size="lg" className="playful-shadow rounded-full bg-white p-2 border-3 border-black" />
        </div>

        {/* Title Block */}
        <div className="space-y-1">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800 uppercase tracking-tight">
            Kamu kelas berapa?
          </h2>
          <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider">
            Pilih kelasmu biar tingkat kasus penyelidikan sesuai untukmu! 🔎
          </p>
        </div>

        {/* Feedback alert on select */}
        <AnimatePresence>
          {selectedClassLocal && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="p-4 bg-emerald-100 border-3 border-black rounded-2xl shadow-sm text-emerald-800 text-center font-black text-sm uppercase tracking-wide flex items-center justify-center gap-1.5"
            >
              <Sparkles size={16} className="text-amber-500 animate-bounce" />
              Hore! Siap menyelidiki kasus Kelas {selectedClassLocal}! 🕵️
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3x2 Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {grades.map((g) => {
            const isChosen = selectedClassLocal === g.id;
            const config = CLASS_CONFIG[g.id];
            
            return (
              <motion.button
                key={g.id}
                whileHover={!selectedClassLocal && !g.locked ? { scale: 1.05, y: -4 } : {}}
                whileTap={!selectedClassLocal && !g.locked ? { scale: 0.95 } : {}}
                onClick={() => handleCardClick(g.id)}
                disabled={selectedClassLocal !== null || g.locked}
                className={`p-4 border-3 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-200 shadow-[4px_4px_0px_#000] relative min-h-[140px]
                  ${g.locked
                    ? 'bg-slate-100 border-slate-300 opacity-50 grayscale cursor-not-allowed'
                    : isChosen
                      ? 'border-black ring-4 ring-yellow-400 bg-yellow-100 cursor-pointer'
                      : `${g.bg} border-black hover:bg-white cursor-pointer active:translate-y-1`}
                  ${selectedClassLocal && !isChosen ? 'opacity-40 grayscale' : ''}`}
              >
                {/* Lock overlay for locked classes */}
                {g.locked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-3xl">
                    <Lock size={20} className="text-slate-400" />
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-wide">Segera Hadir</span>
                  </div>
                )}

                {/* Large animated emoji */}
                <span className="text-4xl select-none animate-bounce" style={{ animationDuration: isChosen ? '1.5s' : '4s' }}>
                  {g.icon}
                </span>
                
                {/* Label & Details */}
                <div>
                  <h4 className="font-black text-sm text-slate-800">{g.label}</h4>
                  <span className="text-[8px] uppercase font-black bg-white/70 border border-black/10 text-slate-500 px-2 py-0.5 rounded-full mt-1 inline-block leading-none">
                    {g.locked ? '🔒 Terkunci' : `Fase ${config.phase} | ${config.difficultyLabel}`}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
export default ClassSelectScreen;
