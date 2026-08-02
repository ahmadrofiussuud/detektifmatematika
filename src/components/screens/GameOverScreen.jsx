import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { RefreshCw, MapPin, Heart, CheckCircle, Circle } from 'lucide-react';
import { FunButton } from '../ui/FunButton';

// ── Contextual fail messages ──────────────────────────────────────────────────
const FAIL_MESSAGES = {
  almostWin: [
    "Hampir sampai! Kamu sudah selesaikan 2 pos. Sekali lagi pasti bisa! 🌟",
    "Wah, tinggal selangkah lagi! Raka yakin kamu bisa lebih cepat sekarang!",
    "2 dari 3 pos sudah takluk! Kamu sudah sangat dekat, ayo ulangi! 💪",
  ],
  firstAttempt: [
    "Ini pertama kalinya kamu mencoba misi ini. Wajar belum berhasil — sekarang kamu sudah tahu pola soalnya! 🧠",
    "Coba pertama memang untuk belajar, bukan untuk langsung menang! Raka bangga kamu sudah berani mencoba!",
    "Percobaan pertama adalah peta belajar! Kini kamu tahu apa yang perlu disiapkan. Ayo coba lagi! 🗺️",
  ],
  timeOut: [
    "Waktunya habis, tapi itu bukan akhir! Petualang hebat selalu mencoba lagi 💪",
    "Raka juga pernah gagal berkali-kali sebelum berhasil. Yuk coba lagi!",
    "Waktu memang singkat, tapi semangatmu tidak! Ayo ulangi! 🔥",
    "Kegagalan hanyalah langkah menuju keberhasilan. Raka siap menemanimu lagi! ✨",
  ],
};

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const GameOverScreen = ({
  onRetry,
  onLobby,
  character = 'sena',
  completedNodes = 0,   // how many nodes were solved before time ran out
  missionId = null,     // used to detect firstAttempt
  attemptCount = 0,     // passed from App.jsx via usePlayerProgress
}) => {
  const [mascotMood, setMascotMood] = useState('sad');
  const [message] = useState(() => {
    // Choose contextual message once on mount
    if (completedNodes >= 2) return pickRandom(FAIL_MESSAGES.almostWin);
    if (attemptCount <= 1)   return pickRandom(FAIL_MESSAGES.firstAttempt);
    return pickRandom(FAIL_MESSAGES.timeOut);
  });

  // RAKA recovers: sad → idle after 2s
  useEffect(() => {
    const t = setTimeout(() => setMascotMood('idle'), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen font-sans flex flex-col items-center justify-start md:justify-center p-6 relative overflow-y-auto"
      style={{ background: 'linear-gradient(135deg, #FFF3E0 0%, #FFF8E1 60%, #FFFDE7 100%)' }}
    >
      {/* Soft background blobs — warm, not scary */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-8 w-40 h-24 bg-orange-100 rounded-full blur-2xl opacity-60" />
        <div className="absolute bottom-16 right-8 w-52 h-28 bg-amber-100 rounded-full blur-2xl opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-50 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="text-center space-y-6 max-w-lg w-full relative z-10">

        {/* RAKA mascot — sad then bounces to idle */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          className="mx-auto w-fit"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mascotMood}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MascotDisplay expression={mascotMood} size="lg" />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Title — warm not scary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-1"
        >
          <h1 className="text-4xl md:text-5xl font-black text-orange-500 tracking-tight uppercase leading-tight">
            Hampir! ⏰
          </h1>
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
            Waktu habis — tapi petualangan belum berakhir
          </p>
        </motion.div>

        {/* Progress nodes visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="bg-white border-3 border-black rounded-3xl p-4 shadow-[4px_4px_0px_#000]"
        >
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
            Progress Misi Ini
          </p>
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((i) => {
              const done = i < completedNodes;
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.35 + i * 0.1, type: 'spring' }}
                  >
                    {done
                      ? <CheckCircle size={32} className="text-emerald-500 stroke-[2.5]" />
                      : <Circle size={32} className="text-slate-200 stroke-[2.5]" />
                    }
                  </motion.div>
                  <span className={`text-[9px] font-black uppercase ${done ? 'text-emerald-600' : 'text-slate-300'}`}>
                    Pos {i + 1}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs font-bold text-slate-500 mt-2">
            {completedNodes === 0 && 'Belum ada pos yang selesai — sekarang kamu tahu polanya!'}
            {completedNodes === 1 && '1 pos selesai! Sudah ada kemajuan 🌱'}
            {completedNodes === 2 && '2 pos selesai! Hampir menang — sekali lagi! ⚡'}
            {completedNodes === 3 && '3 pos selesai! (Luar biasa!)'}
          </p>
        </motion.div>

        {/* RAKA message bubble */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PlayfulCard color="white" className="text-left relative overflow-hidden p-5">
            <div className="absolute top-0 left-0 w-2 h-full bg-amber-400" />
            <h4 className="font-extrabold text-amber-700 text-xs uppercase mb-1.5 flex items-center gap-1.5 pl-1">
              <Heart size={13} className="text-amber-500 fill-amber-400 animate-pulse" />
              Pesan Semangat dari Raka:
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed font-semibold pl-1">
              "{message}"
            </p>
          </PlayfulCard>
        </motion.div>

        {/* "No penalty" reassurance */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] font-bold text-slate-400 uppercase tracking-widest"
        >
          😊 Tidak ada hukuman atau pengurangan skor — coba saja lagi!
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="grid grid-cols-1 gap-3 w-full"
        >
          <FunButton
            variant="yellow"
            onClick={onRetry}
            className="w-full"
          >
            <RefreshCw size={18} className="animate-spin-slow" /> 💪 Aku Mau Coba Lagi!
          </FunButton>

          <FunButton
            variant="blue"
            onClick={onLobby}
            className="w-full !text-xs !py-3"
          >
            <MapPin size={15} /> 🗺️ Pilih Misi Lain Dulu
          </FunButton>
        </motion.div>

      </div>
    </div>
  );
};
export default GameOverScreen;

