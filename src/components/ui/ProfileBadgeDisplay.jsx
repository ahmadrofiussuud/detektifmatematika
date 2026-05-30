import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrentBartleType, getBartleScores } from '../../utils/bartleDetector';
import { Award, Info, X } from 'lucide-react';

export const ProfileBadgeDisplay = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const dominantType = getCurrentBartleType();

  if (!dominantType) return null;

  const badgeConfig = {
    achiever: {
      icon: '🏅',
      title: 'Kolektor Bintang',
      color: 'from-yellow-400 to-amber-500',
      textColor: 'text-amber-900',
      bgColor: 'bg-amber-50',
      description: 'Kamu adalah Achiever sejati! Suka mengoleksi bintang penuh di setiap pos dan pantang menyerah sebelum meraih nilai sempurna di petualanganmu.'
    },
    explorer: {
      icon: '🔍',
      title: 'Si Rasa Ingin Tahu',
      color: 'from-blue-400 to-indigo-500',
      textColor: 'text-indigo-900',
      bgColor: 'bg-indigo-50',
      description: 'Kamu adalah Explorer ulung! Gemar membaca ulang materi, memahami setiap sudut teka-teki, dan mengulik detail konsep matematika.'
    },
    competitor: {
      icon: '⚡',
      title: 'Si Cepat Kilat',
      color: 'from-orange-400 to-red-500',
      textColor: 'text-red-900',
      bgColor: 'bg-red-50',
      description: 'Kamu adalah Competitor yang lincah! Selalu berusaha menyelesaikan tantangan secepat mungkin dan menjawab benar tanpa meminta bantuan petunjuk.'
    }
  };

  const currentBadge = badgeConfig[dominantType];

  return (
    <div className="relative inline-block shrink-0">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowTooltip(true)}
        className={`flex items-center gap-1.5 border-3 border-black bg-white rounded-2xl p-1.5 shadow-[2px_2px_0px_#000] cursor-pointer`}
      >
        <span className="text-sm">{currentBadge.icon}</span>
        <span className="text-[10px] font-black text-slate-800 uppercase tracking-wide">
          Profil: {currentBadge.title}
        </span>
        <Info size={11} className="text-slate-400" />
      </motion.button>

      <AnimatePresence>
        {showTooltip && (
          <>
            {/* Backdrop overlay */}
            <div 
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs cursor-pointer"
              onClick={() => setShowTooltip(false)}
            />
            
            {/* Tooltip Modal */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 max-w-[90vw] z-55 bg-white border-3 border-black rounded-3xl p-5 shadow-[4px_4px_0px_#000]"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Tipe Pemain Bartle 📊
                </span>
                <button 
                  onClick={() => setShowTooltip(false)}
                  className="p-1 hover:bg-slate-100 rounded-full border border-black/10 transition-colors cursor-pointer"
                >
                  <X size={14} className="text-slate-600" />
                </button>
              </div>

              <div className={`p-4 rounded-2xl bg-gradient-to-br ${currentBadge.color} border-2 border-black flex flex-col items-center text-center text-white mb-3 shadow-[2px_2px_0px_#000]`}>
                <span className="text-3xl filter drop-shadow-md">{currentBadge.icon}</span>
                <span className="font-black text-md uppercase tracking-wide mt-1">
                  {currentBadge.title}
                </span>
              </div>

              <p className="text-xs font-bold text-slate-600 leading-relaxed">
                {currentBadge.description}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileBadgeDisplay;
