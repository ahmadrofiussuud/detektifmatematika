import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Shield, Sword } from 'lucide-react';

const WORLD_NAMES = {
  1: 'Misteri Lumbung Padi Jawa',
  2: 'Kasus Pasar Terapung Kalimantan',
  3: 'Misteri Kaldera Timur Indonesia',
};

// Lightning bolt SVG decoration
const LightningDeco = ({ x, y, size = 1, opacity = 0.6 }) => (
  <svg
    viewBox="0 0 24 24"
    width={32 * size}
    height={32 * size}
    style={{ position: 'absolute', left: x, top: y, opacity }}
    fill="#FBBF24"
    stroke="#000"
    strokeWidth="1.5"
  >
    <path d="M13 2L4.09 12.5H11L10 22l8.91-10.5H13L13 2z" />
  </svg>
);

export const BossFightIntroScreen = ({ mission, character, onEnterGame }) => {
  const [countdown, setCountdown] = useState(3);
  const [phase, setPhase] = useState('enter'); // 'enter' | 'countdown' | 'go'

  const onEnterGameRef = React.useRef(onEnterGame);
  useEffect(() => {
    onEnterGameRef.current = onEnterGame;
  }, [onEnterGame]);

  // Kick off phase sequence
  useEffect(() => {
    const enterTimer = setTimeout(() => setPhase('countdown'), 900);
    return () => clearTimeout(enterTimer);
  }, []);

  // Countdown tick
  useEffect(() => {
    if (phase !== 'countdown') return;
    if (countdown === 0) {
      setPhase('go');
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown]);

  // Handle transition to game
  useEffect(() => {
    if (phase !== 'go') return;
    const goTimer = setTimeout(() => {
      onEnterGameRef.current();
    }, 700);
    return () => clearTimeout(goTimer);
  }, [phase]);

  const worldName = WORLD_NAMES[mission.worldId] || 'Nusantara';

  return (
    <div className="min-h-screen flex flex-col items-center justify-start md:justify-center relative overflow-y-auto"
      style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #1e3a5f 100%)',
      }}
    >
      {/* Animated lightning decorations */}
      {[
        { x: '5%',  y: '10%', size: 1.4, opacity: 0.4 },
        { x: '85%', y: '8%',  size: 1.2, opacity: 0.5 },
        { x: '15%', y: '70%', size: 1.0, opacity: 0.3 },
        { x: '78%', y: '65%', size: 1.6, opacity: 0.4 },
        { x: '50%', y: '5%',  size: 0.9, opacity: 0.35 },
      ].map((props, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [props.opacity, props.opacity * 1.8, props.opacity], scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.2 + i * 0.3, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: props.x, top: props.y }}
        >
          <LightningDeco x={0} y={0} size={props.size} opacity={1} />
        </motion.div>
      ))}

      {/* Radial glow behind main card */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-lg w-full">

        {/* Boss badge */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 14, delay: 0.1 }}
        >
          <div className="flex items-center gap-2 px-5 py-2 bg-yellow-400 border-3 border-black rounded-full shadow-[4px_4px_0px_#000]">
            <Sword size={18} className="text-slate-900" />
            <span className="font-black text-sm uppercase tracking-widest text-slate-900">Misi Pamungkas</span>
            <Sword size={18} className="text-slate-900 scale-x-[-1]" />
          </div>
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, type: 'spring' }}
          className="text-center"
        >
          <motion.h1
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="text-4xl sm:text-5xl font-black text-white uppercase leading-tight drop-shadow-[3px_3px_0px_#000]"
          >
            ⚔️ Ini Tantangan<br />
            <span className="text-yellow-400">Terbesar!</span>
          </motion.h1>
          <p className="mt-2 text-indigo-200 font-bold text-sm">
            di {worldName} — {mission.title}
          </p>
        </motion.div>

        {/* Mascot + speech bubble */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-end gap-4"
        >
          {/* Mascot avatar */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-full border-3 border-yellow-400 bg-white flex items-center justify-center shadow-[3px_3px_0px_#000] text-4xl shrink-0 select-none"
          >
            {character === 'rara' ? '👧' : '🧒'}
          </motion.div>

          {/* Speech bubble */}
          <div className="relative bg-white border-3 border-black rounded-2xl px-4 py-3 shadow-[4px_4px_0px_#000] text-left">
            <p className="font-black text-slate-800 text-sm leading-snug">
              Hati-hati ya!<br />
              <span className="text-orange-600">Waktunya lebih singkat</span> tapi kamu pasti bisa! 💪
            </p>
            {/* Triangle pointer */}
            <div className="absolute bottom-4 -left-3 w-0 h-0 border-t-[8px] border-b-[8px] border-r-[12px] border-t-transparent border-b-transparent border-r-black" />
            <div className="absolute bottom-4 -left-2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[10px] border-t-transparent border-b-transparent border-r-white" />
          </div>
        </motion.div>

        {/* Warning chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          {[
            { icon: <Zap size={14}/>,    text: 'Waktu 20% lebih singkat',   color: 'bg-orange-400' },
            { icon: <Shield size={14}/>, text: 'Bonus XP ×1.5 jika menang', color: 'bg-emerald-400' },
          ].map(({ icon, text, color }, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.65 + i * 0.12, type: 'spring', stiffness: 260 }}
              className={`flex items-center gap-1.5 px-3 py-1.5 ${color} border-2 border-black rounded-full font-black text-[11px] text-slate-900 shadow-[2px_2px_0px_#000]`}
            >
              {icon} {text}
            </motion.div>
          ))}
        </motion.div>

        {/* Countdown display */}
        <AnimatePresence mode="wait">
          {phase === 'countdown' && countdown > 0 && (
            <motion.div
              key={`count-${countdown}`}
              initial={{ scale: 2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-24 h-24 rounded-full border-4 border-yellow-400 bg-white/10 flex items-center justify-center shadow-[4px_4px_0px_rgba(0,0,0,0.5)]"
            >
              <span className="text-5xl font-black text-yellow-400 leading-none">
                {countdown}
              </span>
            </motion.div>
          )}
          {phase === 'go' && (
            <motion.div
              key="go"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.3, 1], opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-4xl font-black text-yellow-400 tracking-widest uppercase drop-shadow-[3px_3px_0px_#000]"
            >
              Siapkan diri! 🚀
            </motion.div>
          )}
          {phase === 'enter' && (
            <motion.p
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-indigo-300 font-bold text-xs uppercase tracking-widest animate-pulse"
            >
              Bersiap...
            </motion.p>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default BossFightIntroScreen;
