import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export const GameOver = ({ retry, lobby }) => {
  return (
    <div className="min-h-screen bg-black text-rose-500 font-mono crt flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-12 max-w-lg">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="relative inline-block"
        >
          <div className="absolute inset-0 bg-rose-500/20 blur-3xl"></div>
          <div className="relative p-10 border-4 border-rose-500 bg-black">
            <AlertTriangle size={100} className="tactical-glow-red" />
          </div>
        </motion.div>
        
        <div className="space-y-4">
          <h1 className="text-7xl font-black tracking-tighter italic leading-none uppercase">Mission Aborted</h1>
          <p className="text-xl tracking-[0.4em] opacity-80 uppercase font-black">Connection Terminated // Hostile Detection</p>
        </div>
        
        <div className="p-8 bg-rose-500/5 border-2 border-rose-500/10 text-sm italic relative overflow-hidden text-left">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500/40"></div>
          <p className="opacity-70 leading-relaxed uppercase tracking-tighter text-[11px]">
            Sinyal terenkripsi terdeteksi oleh sistem pertahanan musuh. Protokol pembersihan data mandiri telah diaktifkan untuk mencegah kebocoran koordinat agen.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full">
          <motion.button 
            whileHover={{ scale: 1.02, backgroundColor: '#f43f5e', color: '#000' }}
            whileTap={{ scale: 0.98 }}
            onClick={retry}
            className="w-full py-5 border-2 border-rose-500 text-rose-500 text-2xl font-black tracking-widest transition-all uppercase italic"
          >
            Reconnect Session
          </motion.button>
          <button 
            onClick={lobby}
            className="w-full py-4 text-rose-500/40 text-xs font-black hover:text-rose-500 transition-all uppercase tracking-[0.4em] italic"
          >
            Withdraw to Base
          </button>
        </div>
      </div>
    </div>
  );
};
