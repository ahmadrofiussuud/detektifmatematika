import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Compass } from 'lucide-react';
import { FunButton } from '../ui/FunButton';

export const JournalPanel = ({ solvedNodes, intelCodes, mission, onInitiateExtraction }) => {
  const isReady = solvedNodes.length === 3;

  return (
    <aside className="w-full lg:w-80 border-b-4 lg:border-b-0 lg:border-r-4 border-black bg-[#fffbeb] p-6 flex flex-col gap-6 relative">
      {/* Decorative Book Binder Holes */}
      <div className="absolute top-0 right-2 lg:-right-3 h-full flex flex-row lg:flex-col justify-around pointer-events-none z-10 py-4 gap-2">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-4 h-4 bg-slate-800 border-2 border-black rounded-full shadow-[inset_1px_1px_2px_#000]"></div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-2 border-b-2 border-slate-300 pb-3">
          <BookOpen className="text-amber-600 animate-bounce" size={24} />
          <h2 className="text-xl font-bold tracking-tight text-slate-800">
            Buku Catatan Kasus
          </h2>
        </div>
        
        {/* Progress Section */}
        <div className="space-y-2 bg-[#fef3c7] p-4 border-2 border-black rounded-2xl">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Rintangan Teratasi</span>
            <span className="text-emerald-700 font-extrabold">{solvedNodes.length} / 3</span>
          </div>
          <div className="h-4 bg-white border-2 border-black rounded-full overflow-hidden p-0.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(solvedNodes.length / 3) * 100}%` }}
              className="h-full bg-emerald-400 rounded-full border border-black" 
            />
          </div>
        </div>

        {/* Clue Fragments Section */}
        <div className="space-y-3 pt-2">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Sandi Petunjuk Kunci</p>
          <div className="grid grid-cols-3 gap-3">
            {intelCodes.map((char, i) => (
              <motion.div 
                key={i}
                animate={char !== '?' ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] } : {}}
                className={`aspect-square playful-border rounded-2xl flex items-center justify-center text-4xl font-extrabold transition-all duration-300
                  ${char !== '?' 
                    ? 'bg-[#fef08a] text-black shadow-md border-2' 
                    : 'bg-slate-200 text-slate-400 opacity-50'}`}
              >
                {char}
              </motion.div>
            ))}
          </div>
          <p className="text-[10px] text-center text-slate-500 italic mt-1">
            {isReady ? "🎉 Sandi Terbuka! Klik tombol di bawah untuk memecahkan kasus!" : "💡 Selesaikan tantangan pada setiap rintangan untuk mendapatkan sandi."}
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-end gap-4 mt-8">
        <div className="p-4 bg-amber-50 border-2 border-dashed border-amber-400 rounded-2xl text-xs leading-relaxed">
          <p className="text-amber-800 font-bold mb-1 flex items-center gap-1">
            <Compass size={14} className="animate-spin-slow" /> Berkas Kasus di {mission.locationName}:
          </p>
          <p className="text-slate-600 leading-snug italic">
            "{mission.storyIntro.substring(0, 150)}..."
          </p>
        </div>

        <FunButton 
          variant="red"
          onClick={onInitiateExtraction}
          disabled={!isReady}
          className="w-full"
        >
          <Award size={24} className={isReady ? 'animate-bounce' : ''} />
          <span className="text-sm font-extrabold tracking-wide uppercase">Pecahkan Kasus 🔎</span>
        </FunButton>
      </div>
    </aside>
  );
};
