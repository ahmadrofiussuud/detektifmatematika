import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { FunButton } from '../ui/FunButton';

// ─── Path definitions per World ─────────────────────────────────────────────
export const PATH_CONFIG = {
  1: {
    A: {
      label: 'Petani Muda',
      tagline: 'Mulai dari ladang, menuju pasar, berakhir di pantai!',
      emoji: '🌾',
      color: 'emerald',
      bgClass: 'bg-emerald-50',
      borderClass: 'border-emerald-400',
      highlightClass: 'bg-emerald-400',
      order: [0, 1, 2], // Lumbung → Pasar → Pantai
      stops: ['Lumbung Desa Padi', 'Pasar Beringharjo', 'Pantai Parangtritis'],
    },
    B: {
      label: 'Pedagang Cilik',
      tagline: 'Ramaikan pasar dulu, lalu jelajahi lumbung dan pantai!',
      emoji: '🛍️',
      color: 'amber',
      bgClass: 'bg-amber-50',
      borderClass: 'border-amber-400',
      highlightClass: 'bg-amber-400',
      order: [1, 0, 2], // Pasar → Lumbung → Pantai
      stops: ['Pasar Beringharjo', 'Lumbung Desa Padi', 'Pantai Parangtritis'],
    },
  },
  2: {
    A: {
      label: 'Penjelajah Sungai',
      tagline: 'Dari pasar terapung, susuri mahakam, masuk ke hutan!',
      emoji: '🛶',
      color: 'sky',
      bgClass: 'bg-sky-50',
      borderClass: 'border-sky-400',
      highlightClass: 'bg-sky-400',
      order: [0, 2, 1], // Pasar Terapung → Mahakam → Tanjung Puting
      stops: ['Pasar Terapung', 'Sungai Mahakam', 'Tanjung Puting'],
    },
    B: {
      label: 'Penjaga Hutan',
      tagline: 'Masuk hutan lebat dulu, lalu susuri sungai dan pasar!',
      emoji: '🌿',
      color: 'green',
      bgClass: 'bg-green-50',
      borderClass: 'border-green-400',
      highlightClass: 'bg-green-400',
      order: [1, 2, 0], // Tanjung Puting → Mahakam → Pasar Terapung
      stops: ['Tanjung Puting', 'Sungai Mahakam', 'Pasar Terapung'],
    },
  },
  3: {
    A: {
      label: 'Pelaut Pemberani',
      tagline: 'Selami Raja Ampat, singgah di Toba, taklukkan Jayawijaya!',
      emoji: '⚓',
      color: 'blue',
      bgClass: 'bg-blue-50',
      borderClass: 'border-blue-400',
      highlightClass: 'bg-blue-400',
      order: [1, 0, 2], // Raja Ampat → Danau Toba → Jayawijaya
      stops: ['Raja Ampat', 'Danau Toba', 'Puncak Jayawijaya'],
    },
    B: {
      label: 'Pendaki Sejati',
      tagline: 'Gapai puncak bersalju, turun ke Toba, akhiri di laut!',
      emoji: '🏔️',
      color: 'orange',
      bgClass: 'bg-orange-50',
      borderClass: 'border-orange-400',
      highlightClass: 'bg-orange-400',
      order: [2, 0, 1], // Jayawijaya → Danau Toba → Raja Ampat
      stops: ['Puncak Jayawijaya', 'Danau Toba', 'Raja Ampat'],
    },
  },
};

// ─── SVG Illustrations per path ─────────────────────────────────────────────
const PathIllustration = ({ worldId, pathKey }) => {
  if (worldId === 1 && pathKey === 'A') return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      {/* Sky */}
      <rect width="120" height="80" fill="#e0f2fe" rx="8"/>
      {/* Sun */}
      <circle cx="95" cy="18" r="10" fill="#fde047" stroke="#000" strokeWidth="1.5"/>
      <line x1="95" y1="4" x2="95" y2="1" stroke="#fde047" strokeWidth="1.5"/>
      <line x1="105" y1="8" x2="107" y2="6" stroke="#fde047" strokeWidth="1.5"/>
      <line x1="109" y1="18" x2="112" y2="18" stroke="#fde047" strokeWidth="1.5"/>
      {/* Paddy field */}
      <rect x="0" y="50" width="120" height="30" fill="#86efac" rx="0"/>
      {/* Rice stalks */}
      {[15,25,35,45,55,65,75,85,95,105].map(x => (
        <g key={x}>
          <line x1={x} y1="65" x2={x} y2="50" stroke="#166534" strokeWidth="1.5"/>
          <ellipse cx={x} cy="49" rx="3" ry="5" fill="#fde047" stroke="#166534" strokeWidth="1"/>
        </g>
      ))}
      {/* Character silhouette */}
      <circle cx="30" cy="43" r="5" fill="#f97316" stroke="#000" strokeWidth="1.2"/>
      <rect x="27" y="48" width="6" height="8" fill="#f97316" stroke="#000" strokeWidth="1.2" rx="1"/>
      {/* Hat */}
      <ellipse cx="30" cy="39" rx="7" ry="3" fill="#fde047" stroke="#000" strokeWidth="1.2"/>
    </svg>
  );

  if (worldId === 1 && pathKey === 'B') return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <rect width="120" height="80" fill="#fefce8" rx="8"/>
      {/* Market stalls */}
      <rect x="10" y="30" width="30" height="30" fill="#f97316" stroke="#000" strokeWidth="1.5" rx="2"/>
      <polygon points="5,30 45,30 40,20 10,20" fill="#ef4444" stroke="#000" strokeWidth="1.5"/>
      <rect x="50" y="30" width="30" height="30" fill="#3b82f6" stroke="#000" strokeWidth="1.5" rx="2"/>
      <polygon points="45,30 85,30 80,20 50,20" fill="#8b5cf6" stroke="#000" strokeWidth="1.5"/>
      {/* Ground */}
      <rect x="0" y="60" width="120" height="20" fill="#d1fae5" rx="0"/>
      {/* Basket */}
      <ellipse cx="95" cy="52" rx="12" ry="8" fill="#fde047" stroke="#000" strokeWidth="1.5"/>
      <ellipse cx="95" cy="48" rx="12" ry="4" fill="#fbbf24" stroke="#000" strokeWidth="1.5"/>
      {/* Fruits */}
      <circle cx="89" cy="46" r="3" fill="#ef4444" stroke="#000" strokeWidth="1"/>
      <circle cx="95" cy="45" r="3" fill="#f97316" stroke="#000" strokeWidth="1"/>
      <circle cx="101" cy="46" r="3" fill="#84cc16" stroke="#000" strokeWidth="1"/>
    </svg>
  );

  if (worldId === 2 && pathKey === 'A') return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <rect width="120" height="80" fill="#e0f7fa" rx="8"/>
      {/* River */}
      <path d="M 0,45 Q 30,35 60,45 Q 90,55 120,45 L 120,80 L 0,80 Z" fill="#38bdf8" opacity="0.8"/>
      {/* Boat */}
      <ellipse cx="55" cy="50" rx="22" ry="7" fill="#92400e" stroke="#000" strokeWidth="1.5"/>
      <path d="M 40,50 L 70,50 L 65,43 L 45,43 Z" fill="#b45309" stroke="#000" strokeWidth="1.2"/>
      {/* Sail / Flag */}
      <line x1="55" y1="43" x2="55" y2="28" stroke="#000" strokeWidth="1.5"/>
      <polygon points="55,28 55,38 68,33" fill="#ef4444" stroke="#000" strokeWidth="1"/>
      {/* Trees */}
      <circle cx="15" cy="35" r="10" fill="#16a34a" stroke="#000" strokeWidth="1.5"/>
      <rect x="13" y="44" width="4" height="6" fill="#92400e" stroke="#000" strokeWidth="1"/>
      <circle cx="105" cy="30" r="12" fill="#15803d" stroke="#000" strokeWidth="1.5"/>
      <rect x="103" y="41" width="4" height="7" fill="#92400e" stroke="#000" strokeWidth="1"/>
    </svg>
  );

  if (worldId === 2 && pathKey === 'B') return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <rect width="120" height="80" fill="#dcfce7" rx="8"/>
      {/* Dense forest */}
      {[10,28,46,64,82,100].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={28 + (i % 2) * 6} r={12 + (i % 3) * 2} fill={i % 2 === 0 ? "#16a34a" : "#15803d"} stroke="#000" strokeWidth="1.2"/>
          <rect x={x - 2} y={38 + (i % 2) * 6} width="4" height="8" fill="#92400e" stroke="#000" strokeWidth="1"/>
        </g>
      ))}
      {/* Ground */}
      <rect x="0" y="62" width="120" height="18" fill="#86efac"/>
      {/* Orangutan silhouette */}
      <circle cx="60" cy="55" r="6" fill="#f97316" stroke="#000" strokeWidth="1.2"/>
      <circle cx="60" cy="46" r="4" fill="#f97316" stroke="#000" strokeWidth="1.2"/>
      <line x1="54" y1="50" x2="48" y2="57" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="66" y1="50" x2="72" y2="55" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );

  if (worldId === 3 && pathKey === 'A') return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <rect width="120" height="80" fill="#e0f2fe" rx="8"/>
      {/* Ocean */}
      <path d="M 0,45 Q 30,38 60,45 Q 90,52 120,45 L 120,80 L 0,80 Z" fill="#0ea5e9" opacity="0.7"/>
      {/* Coral islands */}
      <ellipse cx="25" cy="45" rx="15" ry="5" fill="#84cc16" stroke="#000" strokeWidth="1.2"/>
      <ellipse cx="95" cy="44" rx="12" ry="4" fill="#22c55e" stroke="#000" strokeWidth="1.2"/>
      {/* Fish */}
      <ellipse cx="55" cy="60" rx="10" ry="5" fill="#f97316" stroke="#000" strokeWidth="1.2"/>
      <polygon points="65,60 73,55 73,65" fill="#f97316" stroke="#000" strokeWidth="1"/>
      <circle cx="49" cy="59" r="1.5" fill="#000"/>
      {/* Diver bubbles */}
      {[70,75,78].map((x,i) => <circle key={i} cx={x} cy={50-i*4} r={1.5-i*0.3} fill="white" stroke="#0ea5e9" strokeWidth="0.8"/>)}
    </svg>
  );

  // worldId === 3 && pathKey === 'B'
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full">
      <rect width="120" height="80" fill="#f0f9ff" rx="8"/>
      {/* Sky gradient effect */}
      <rect width="120" height="50" fill="#bfdbfe" rx="0"/>
      {/* Mountain */}
      <polygon points="60,5 100,60 20,60" fill="#94a3b8" stroke="#000" strokeWidth="1.5"/>
      <polygon points="60,5 80,30 40,30" fill="white" stroke="#000" strokeWidth="1"/>
      {/* Snow cap */}
      <polygon points="60,5 72,22 48,22" fill="white"/>
      {/* Ground */}
      <rect x="0" y="60" width="120" height="20" fill="#86efac"/>
      {/* Rocks */}
      <ellipse cx="30" cy="62" rx="8" ry="4" fill="#64748b" stroke="#000" strokeWidth="1"/>
      <ellipse cx="95" cy="63" rx="6" ry="3" fill="#64748b" stroke="#000" strokeWidth="1"/>
      {/* Flag at top */}
      <line x1="60" y1="5" x2="60" y2="0" stroke="#ef4444" strokeWidth="1.5"/>
      <polygon points="60,0 60,5 66,2.5" fill="#ef4444"/>
    </svg>
  );
};

// ─── Stop Dots visual ────────────────────────────────────────────────────────
const StopDots = ({ stops, highlightClass }) => (
  <div className="flex items-center gap-1 mt-2 flex-wrap">
    {stops.map((stop, i) => (
      <React.Fragment key={i}>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full border border-black/20 ${i === 0 ? highlightClass : 'bg-slate-200'}`}/>
          <span className={`text-[9px] font-bold ${i === 0 ? 'text-slate-800' : 'text-slate-400'}`}>{stop}</span>
        </div>
        {i < stops.length - 1 && <span className="text-[9px] text-slate-300">→</span>}
      </React.Fragment>
    ))}
  </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────
export const MissionPathScreen = ({ worldId, selectedCharacter, savedPath, onSelectPath, onBack }) => {
  const [hoveredPath, setHoveredPath] = useState(null);
  const [chosenPath, setChosenPath] = useState(null);

  const paths = PATH_CONFIG[worldId];
  const worldNames = { 1: 'Misteri Lumbung Padi Jawa', 2: 'Kasus Pasar Terapung Kalimantan', 3: 'Misteri Kaldera Timur Indonesia' };
  const worldEmojis = { 1: '🏝️', 2: '🌳', 3: '🌟' };

  const handlePick = (pathKey) => {
    setChosenPath(pathKey);
    setTimeout(() => onSelectPath(pathKey), 420);
  };

  const colorMap = {
    emerald: { ring: 'ring-emerald-400', badge: 'bg-emerald-400', text: 'text-emerald-800' },
    amber:   { ring: 'ring-amber-400',   badge: 'bg-amber-400',   text: 'text-amber-800' },
    sky:     { ring: 'ring-sky-400',     badge: 'bg-sky-400',     text: 'text-sky-800' },
    green:   { ring: 'ring-green-400',   badge: 'bg-green-400',   text: 'text-green-800' },
    blue:    { ring: 'ring-blue-400',    badge: 'bg-blue-400',    text: 'text-blue-800' },
    orange:  { ring: 'ring-orange-400',  badge: 'bg-orange-400',  text: 'text-orange-800' },
  };

  return (
    <div className="min-h-screen bg-[#FFFDE7] flex flex-col items-center justify-start md:justify-center p-4 md:p-8 relative overflow-y-auto">
      {/* Decorative bg dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none z-0"/>

      {/* Back button */}
      <div className="w-full max-w-3xl mb-4 z-10">
        <FunButton variant="blue" onClick={onBack} className="!py-2 !px-4 !text-xs">
          <ArrowLeft size={15}/> Kembali ke Peta
        </FunButton>
      </div>

      {/* World Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="z-10 mb-2"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border-3 border-black rounded-full font-black text-xs uppercase shadow-[3px_3px_0px_#000]">
          {worldEmojis[worldId]} {worldNames[worldId]}
        </span>
      </motion.div>

      {/* Mascot + speech bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4, type: 'spring' }}
        className="z-10 flex flex-col items-center mb-6"
      >
        {/* Speech bubble */}
        <div className="relative bg-white border-3 border-black rounded-2xl px-5 py-3 shadow-[4px_4px_0px_#000] mb-2 text-center max-w-xs">
          <p className="font-black text-slate-800 text-sm leading-snug">
            Mau mulai petualangan dari mana? 🤔
          </p>
          <p className="text-[10px] text-slate-500 font-bold mt-0.5">
            Pilih jalurmu — dua-duanya seru!
          </p>
          {/* Triangle pointer */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-black"/>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[10px] border-l-transparent border-r-transparent border-t-white"/>
        </div>

        {/* Mascot avatar */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-full border-3 border-black bg-yellow-300 flex items-center justify-center shadow-[3px_3px_0px_#000] text-3xl select-none"
        >
          {selectedCharacter === 'rara' ? '👧' : '🧒'}
        </motion.div>
      </motion.div>

      {/* Path Cards */}
      <div className="z-10 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-3xl">
        {['A', 'B'].map((pathKey, idx) => {
          const path = paths[pathKey];
          const colors = colorMap[path.color];
          const isChosen = chosenPath === pathKey;
          const isSaved = savedPath === pathKey && !chosenPath;
          const isHovered = hoveredPath === pathKey;

          return (
            <motion.button
              key={pathKey}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1, duration: 0.4, type: 'spring' }}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handlePick(pathKey)}
              onHoverStart={() => setHoveredPath(pathKey)}
              onHoverEnd={() => setHoveredPath(null)}
              className={`
                relative text-left rounded-3xl border-3 border-black p-5 shadow-[5px_5px_0px_#000]
                transition-all duration-200 cursor-pointer overflow-hidden
                ${path.bgClass}
                ${isChosen ? `ring-4 ${colors.ring} scale-105 shadow-[8px_8px_0px_#000]` : ''}
                ${isSaved ? `ring-4 ${colors.ring}` : ''}
              `}
            >
              {/* Jalur label badge */}
              <div className={`absolute top-4 right-4 px-2.5 py-1 ${colors.badge} border-2 border-black rounded-full text-[9px] font-black uppercase shadow-sm`}>
                Jalur {pathKey}
              </div>

              {/* "Pilihanmu" badge jika sudah pernah pilih */}
              {isSaved && (
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-black text-white border-2 border-black rounded-full text-[9px] font-black uppercase shadow-sm flex items-center gap-1">
                  <Navigation size={9}/> Pilihanmu
                </div>
              )}

              {/* Chosen checkmark overlay */}
              <AnimatePresence>
                {isChosen && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 bg-white/60 flex items-center justify-center rounded-3xl z-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="w-16 h-16 bg-green-400 border-3 border-black rounded-full flex items-center justify-center shadow-[3px_3px_0px_#000] text-3xl"
                    >
                      ✓
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SVG Illustration */}
              <div className="w-full h-32 mb-4 rounded-xl overflow-hidden border-2 border-black/10 bg-white/50">
                <PathIllustration worldId={worldId} pathKey={pathKey}/>
              </div>

              {/* Title */}
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{path.emoji}</span>
                <h3 className="font-black text-slate-800 text-lg leading-tight uppercase">{path.label}</h3>
              </div>

              {/* Tagline */}
              <p className="text-xs text-slate-600 font-medium leading-relaxed mb-2">
                {path.tagline}
              </p>

              {/* Route stops */}
              <StopDots stops={path.stops} highlightClass={path.highlightClass}/>

              {/* CTA hint */}
              <motion.div
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 4 }}
                transition={{ duration: 0.2 }}
                className={`mt-3 text-center text-[10px] font-black uppercase ${colors.text} flex items-center justify-center gap-1`}
              >
                <MapPin size={10}/> Pilih jalur ini!
              </motion.div>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="z-10 mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center"
      >
        Soal matematika tetap sama — hanya urutan lokasi yang berbeda 🗺️
      </motion.p>
    </div>
  );
};

export default MissionPathScreen;
