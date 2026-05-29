import React from 'react';
import { motion } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { RefreshCw, LogOut, AlertTriangle } from 'lucide-react';
import { FunButton } from '../ui/FunButton';

export const GameOverScreen = ({ 
  onRetry, 
  onLobby 
}) => {
  return (
    <div className="min-h-screen bg-[#fff1f2] text-slate-800 font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Cartoon Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-10 left-10 w-32 h-20 bg-white rounded-full blur-md"></div>
        <div className="absolute bottom-20 right-10 w-44 h-24 bg-white rounded-full blur-md"></div>
      </div>

      <div className="text-center space-y-8 max-w-lg w-full relative z-10">
        
        {/* Sad/Encouraging Mascot avatar RAKA */}
        <MascotDisplay expression="sad" size="lg" className="mx-auto" />

        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-rose-600 tracking-tight uppercase">EKSPEDISI TERHENTI</h1>
          <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
            ⏰ WAKTU HABIS ATAU BEKAL PERJALANAN TIM KITA HABIS!
          </p>
        </div>
        
        {/* Dialogue Box */}
        <PlayfulCard color="white" className="text-left relative overflow-hidden p-6">
          <div className="absolute top-0 left-0 w-2 h-full bg-rose-400"></div>
          <h4 className="font-extrabold text-rose-700 text-xs uppercase mb-1.5 flex items-center gap-1">
            <AlertTriangle size={14} className="text-rose-600 animate-pulse" /> Pesan Motivasi dari Raka:
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed font-semibold">
            "Oh tidak, hari sudah terlalu sore dan bekal petualangan kita habis! Tapi tidak apa-apa ya, kegagalan hanyalah langkah kecil untuk belajar lebih hebat lagi. Ayo kita isi kembali energi kita dan ulangi rintangan ini bersama-sama!"
          </p>
        </PlayfulCard>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3 w-full">
          <FunButton 
            variant="yellow"
            onClick={onRetry}
            className="w-full"
          >
            <RefreshCw size={18} className="animate-spin-slow" /> Isi Bekal & Ulangi!
          </FunButton>
          
          <FunButton 
            variant="blue"
            onClick={onLobby}
            className="w-full !text-xs !py-3"
          >
            Kembali ke Peta Dunia
          </FunButton>
        </div>

      </div>

    </div>
  );
};
export default GameOverScreen;
