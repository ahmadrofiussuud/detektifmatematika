import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Info, LogOut } from 'lucide-react';

export const IntelPanel = ({ solvedNodes, intelCodes, mission, onInitiateExtraction }) => {
  const isReady = solvedNodes.length === 3;

  return (
    <aside className="w-full lg:w-80 border-b lg:border-r border-emerald-500/30 bg-black/40 flex flex-col p-6 gap-8">
      <div className="space-y-6">
        <h2 className="text-[10px] font-black tracking-[0.3em] flex items-center gap-2 text-emerald-500/80 uppercase">
          <Activity size={14} className="text-emerald-500" /> Intel & Analytics
        </h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-black uppercase">
              <span className="opacity-40">Decrypting Data</span>
              <span className="text-emerald-500">{Math.round((solvedNodes.length / 3) * 100)}%</span>
            </div>
            <div className="h-1 bg-slate-900 border border-emerald-500/10 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(solvedNodes.length / 3) * 100}%` }}
                className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]" 
              />
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest text-center">Intel Fragment Sequence</p>
            <div className="grid grid-cols-3 gap-2">
              {intelCodes.map((char, i) => (
                <motion.div 
                  key={i}
                  animate={char !== '?' ? { scale: [1, 1.1, 1], borderColor: ['rgba(16,185,129,0.4)', 'rgba(16,185,129,1)', 'rgba(16,185,129,0.4)'] } : {}}
                  className={`aspect-square border-2 flex items-center justify-center text-3xl font-black transition-colors ${char !== '?' ? 'bg-emerald-500/10 border-emerald-500 text-white' : 'bg-black/40 border-emerald-500/20 text-emerald-500/20'}`}
                >
                  {char}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-end gap-6">
        <div className="p-4 bg-emerald-500/5 border-l-2 border-emerald-500 text-[11px] leading-relaxed relative">
          <p className="text-emerald-500 font-black mb-1 flex items-center gap-1 uppercase tracking-tighter">
            <Info size={12} /> Mission Briefing:
          </p>
          <p className="opacity-60 italic leading-snug">
            Sektor "{mission.name}" memerlukan dekripsi penuh. Amankan fragmen intelijen dari setiap node sebelum memulai protokol exfiltrasi.
          </p>
        </div>

        <motion.button 
          whileHover={isReady ? { scale: 1.02, backgroundColor: 'rgba(244,63,94,1)', color: '#000' } : {}}
          whileTap={isReady ? { scale: 0.98 } : {}}
          onClick={onInitiateExtraction}
          disabled={!isReady}
          className={`w-full py-5 font-black tracking-[0.2em] border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 uppercase relative overflow-hidden
            ${isReady 
              ? 'bg-rose-500/10 border-rose-500 text-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]' 
              : 'bg-slate-900/50 border-emerald-500/10 text-emerald-500/20 cursor-not-allowed opacity-50'
            }`}
        >
          {isReady && (
            <motion.div 
              animate={{ opacity: [0, 1, 0], x: ['-100%', '200%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          )}
          <LogOut size={20} />
          <span className="text-[10px]">Initiate Extraction</span>
        </motion.button>
      </div>
    </aside>
  );
};
