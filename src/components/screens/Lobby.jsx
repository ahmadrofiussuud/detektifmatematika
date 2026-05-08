import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Award, BarChart3, Lock, Trophy, Info, Database, Beaker, Map, Loader2 } from 'lucide-react';
import { MISSIONS } from '../../data/missions';
import { TacticalFrame, GlitchText } from '../ui/TacticalFrame';

export const Lobby = ({ startMission, unlockedLevels, playerXP, playerBadges }) => {
  const [syncing, setSyncing] = useState(null);

  const handleStart = (idx) => {
    setSyncing(idx);
    setTimeout(() => {
      startMission(idx);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-emerald-400 font-mono crt flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background Layer */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 scale-[1.05]"
        style={{ backgroundImage: "url('/assets/lobby_bg.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>
      
      {/* Animated Data Stream Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.05]">
        <div className="h-full w-full bg-[linear-gradient(90deg,rgba(16,185,129,.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,.1)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <AnimatePresence>
        {syncing !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center space-y-4"
          >
            <Loader2 size={48} className="animate-spin text-emerald-500" />
            <GlitchText text={`ESTABLISHING UPLINK TO SECTOR 0${syncing + 1}...`} className="text-sm font-black tracking-widest uppercase" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Bar */}
      <motion.div 
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 w-full p-6 flex justify-between items-center bg-black/80 backdrop-blur-md border-b border-emerald-500/20 z-50"
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="p-1 bg-emerald-500/10 border border-emerald-500/30">
              <BarChart3 size={16} />
            </div>
            <div>
              <p className="text-[8px] uppercase opacity-40 leading-none">Tactical Level</p>
              <p className="font-black text-xs text-white">RANK {Math.floor(playerXP / 500) + 1}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-1 bg-yellow-500/10 border border-yellow-500/30">
              <Zap size={16} className="text-yellow-500" />
            </div>
            <div>
              <p className="text-[8px] uppercase opacity-40 leading-none">Experience</p>
              <p className="font-black text-xs text-yellow-500">{playerXP} XP</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          {playerBadges.slice(0, 3).map((badge, i) => (
            <motion.div 
              key={i} 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-black text-emerald-400 flex items-center gap-1 uppercase italic"
            >
              <Award size={10} /> {badge}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="max-w-6xl w-full pt-24 pb-12 space-y-16 relative z-10 overflow-y-auto max-h-[90vh]">
        <div className="text-center space-y-6">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block relative"
          >
            <motion.div 
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-emerald-500 blur-[40px]"
            ></motion.div>
            <div className="relative p-6 border-4 border-emerald-500">
              <Shield size={64} className="text-emerald-400" />
            </div>
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-7xl font-black tracking-tighter italic leading-none">
              MATH <span className="text-rose-500">ESCAPE</span>
            </h1>
            <p className="text-sm tracking-[0.6em] font-black opacity-60 uppercase text-emerald-500/80">Tactical Numeracy Environment v4.1</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {MISSIONS.map((m, idx) => {
            const isUnlocked = unlockedLevels >= idx + 1;
            const isCompleted = unlockedLevels > idx + 1;
            return (
              <TacticalFrame 
                key={m.id} 
                className={!isUnlocked ? 'opacity-40 grayscale pointer-events-none' : ''}
                variant={isUnlocked ? 'emerald' : 'emerald'}
              >
                {!isUnlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-20 backdrop-blur-[1px]">
                    <Lock size={32} className="text-white/20 mb-2" />
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/40">Access Denied</span>
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    {idx === 0 ? <Database size={20} /> : idx === 1 ? <Beaker size={20} /> : <Map size={20} />}
                  </div>
                  {isCompleted && (
                    <motion.div 
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="bg-emerald-500 text-black px-2 py-0.5 text-[8px] font-black uppercase italic"
                    >
                      Sector Cleared
                    </motion.div>
                  )}
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-black italic tracking-tighter uppercase mb-1 leading-tight">{m.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="h-0.5 flex-1 bg-emerald-500/20"></div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-emerald-500/40">{m.difficulty}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-[9px] font-black uppercase border-b border-emerald-500/5 pb-2">
                    <span className="opacity-40">Time Window:</span>
                    <span>{m.timeLimit}s</span>
                  </div>
                  <div className="flex justify-between text-[9px] font-black uppercase border-b border-emerald-500/5 pb-2">
                    <span className="opacity-40">Intel Yield:</span>
                    <span className="text-yellow-500">{m.xpReward} XP</span>
                  </div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!isUnlocked}
                    onClick={() => handleStart(idx)}
                    className="w-full py-4 bg-emerald-500 text-black font-black uppercase text-xs tracking-widest shadow-[0_4px_0_#059669] hover:shadow-none hover:translate-y-1 transition-all"
                  >
                    Deploy Agent
                  </motion.button>
                </div>
              </TacticalFrame>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-4">
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/60 flex items-center gap-3">
              <Info size={18} /> Mission Control Guidelines
            </h4>
            <div className="space-y-4">
              {[
                { title: "Target Analysis", text: "Analisis setiap node secara visual sebelum memulai dekripsi numerik." },
                { title: "Extraction Window", text: "Pastikan semua kode intelijen terkumpul sebelum waktu exfiltrasi habis." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-emerald-500/5 border-l-4 border-emerald-500 flex flex-col gap-1"
                >
                  <p className="text-[9px] font-black uppercase text-emerald-500">{item.title}</p>
                  <p className="text-xs opacity-60 italic leading-snug">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <TacticalFrame className="flex flex-col items-center justify-center text-center py-10" variant="emerald">
            <Trophy size={40} className="text-yellow-500 mb-4 animate-bounce" />
            <h4 className="text-lg font-black uppercase italic tracking-tight mb-1 text-white">Global Ranking System</h4>
            <p className="text-[8px] opacity-40 uppercase tracking-[0.2em] mb-6">Synchronization Active</p>
            <div className="w-full space-y-2">
              {[
                { n: "VOID_WALKER", x: "42,500", r: "01" },
                { n: "SPECTRE_OPS", x: "38,200", r: "02" },
                { n: "NEON_WRAITH", x: "31,000", r: "03" }
              ].map((a, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] font-black bg-black/40 p-3 border border-emerald-500/10 group hover:border-emerald-500/40 transition-colors">
                  <span className="opacity-40">{a.r}</span>
                  <span className="flex-1 text-left ml-4 group-hover:text-white transition-colors">{a.n}</span>
                  <span className="text-emerald-400">{a.x}</span>
                </div>
              ))}
            </div>
          </TacticalFrame>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <div className="h-full w-full bg-[linear-gradient(90deg,rgba(16,185,129,.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,.1)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>
    </div>
  );
};
