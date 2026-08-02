import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { ProgressBadge } from '../ui/ProgressBadge';
import { Lock, Map, ArrowLeft, Award, Star, BookOpen, Edit3, Key, Trophy, HelpCircle, RefreshCw, X, Navigation, CheckCircle } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { MISSIONS_BY_WORLD } from '../../data/missions';
import { CLASS_CONFIG } from '../../data/classConfig';
import { CLASS_CHAPTERS } from '../../data/classChapters';
import { FunButton } from '../ui/FunButton';
import { WorldBackground } from '../ui/WorldBackground';
import { AlgebraBookModal } from '../ui/AlgebraBookModal';

import { ProfileBadgeDisplay } from '../ui/ProfileBadgeDisplay';
import { getBartleScores, getCurrentBartleType } from '../../utils/bartleDetector';
import { AnimatePresence } from 'framer-motion';

export const WorldMapScreen = ({ 
  unlockedWorlds = [1], 
  playerXP = 0, 
  completedMissions = {},
  onSelectWorld,
  onBack,
  onResetProgress,
  selectedClass,
  onResetClass,
  selectedPath = null,
  activeProfile = null,
  onLogoutProfile = null,
}) => {
  const [showGuide, setShowGuide] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(null); // chapter object or null
  const [showAlgebraBook, setShowAlgebraBook] = useState(false); // 10-page algebra book

  const bartleScores = getBartleScores();
  const dominantType = getCurrentBartleType();

  const getTotalStarsCount = () => {
    let count = 0;
    Object.keys(completedMissions).forEach(mId => {
      if (completedMissions[mId]) {
        count += completedMissions[mId].stars;
      }
    });
    return count;
  };

  const classConfig = CLASS_CONFIG[selectedClass] || CLASS_CONFIG[1];
  const finalUnlockedWorlds = unlockedWorlds.filter(wId => classConfig.unlockedWorlds.includes(wId));

  const getCompletedCount = (worldId) => {
    let count = 0;
    const total = MISSIONS_BY_WORLD[worldId]?.length || 3;
    for (let i = 0; i < total; i++) {
      if (completedMissions[`${worldId}-${i}`]) {
        count++;
      }
    }
    return count;
  };

  // Get total stars earned in a specific world
  const getWorldStarsCount = (worldId) => {
    let count = 0;
    const total = MISSIONS_BY_WORLD[worldId]?.length || 3;
    for (let i = 0; i < total; i++) {
      const mId = `${worldId}-${i}`;
      if (completedMissions[mId]) {
        count += completedMissions[mId].stars;
      }
    }
    return count;
  };

  const getPlayerBadgesList = () => {
    const badges = [];
    Object.keys(completedMissions).forEach(mId => {
      const parts = mId.split('-');
      const wId = parseInt(parts[0]);
      const mIdx = parseInt(parts[1]);
      const mList = MISSIONS_BY_WORLD[wId];
      if (mList && mList[mIdx]) {
        const bName = mList[mIdx].badge.name;
        if (!badges.includes(bName)) {
          badges.push(bName);
        }
      }
    });
    return badges;
  };

  const badgesEarned = getPlayerBadgesList();

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans p-4 md:p-8 flex flex-col items-center relative overflow-y-auto">
      <WorldBackground worldId={selectedClass ? CLASS_CONFIG[selectedClass].recommendedWorld : 1} />
      
      {/* Cartoon Clouds Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-20 left-10 w-32 h-16 bg-white rounded-full blur-sm"></div>
        <div className="absolute bottom-20 right-10 w-44 h-20 bg-white rounded-full blur-sm"></div>
      </div>

      {/* ── Unified Header Navbar ────────────────────────────────── */}
      <div className="w-full max-w-5xl z-10 mb-6">
        <div className="flex items-center justify-between gap-3 bg-white border-3 border-black rounded-2xl px-4 py-3 shadow-[3px_3px_0px_#000]">

          {/* LEFT: Back + Profile */}
          <div className="flex items-center gap-2">
            {/* Back button — icon only, subtle */}
            <button
              onClick={onBack}
              className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-black/20 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
              title="Kembali"
            >
              <ArrowLeft size={16} className="text-slate-600" />
            </button>

            {/* Divider */}
            <div className="w-px h-8 bg-black/10" />

            {/* Profile chip */}
            {activeProfile && (
              <button
                onClick={() => setShowProfileModal(true)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 hover:bg-amber-50 transition-colors cursor-pointer"
                title="Lihat Jurnal Profil"
              >
                <span className="text-xl">{activeProfile.animal}</span>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[7px] font-black text-amber-500 uppercase">Profil</span>
                  <span className="text-xs font-black text-slate-800 uppercase truncate max-w-[72px]">
                    {activeProfile.name}
                  </span>
                </div>
              </button>
            )}

            {/* Class badge — inline, small */}
            {selectedClass && CLASS_CONFIG[selectedClass] && (
              <>
                <div className="w-px h-8 bg-black/10" />
                <span
                  className="text-[9px] font-black text-white px-2.5 py-1.5 rounded-lg uppercase shrink-0"
                  style={{ backgroundColor: CLASS_CONFIG[selectedClass].color }}
                >
                  {CLASS_CONFIG[selectedClass].label}
                </span>
                <ProfileBadgeDisplay />
              </>
            )}
          </div>

          {/* RIGHT: Progress compact + Panduan */}
          <div className="flex items-center gap-3 shrink-0">
            {/* XP & Stars compact with mini bar */}
            <div className="hidden sm:flex flex-col gap-1 min-w-[140px]">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-black text-amber-500 uppercase flex items-center gap-0.5">
                  ⚡ {playerXP} XP
                </span>
                <span className="text-[8px] font-black text-slate-400 uppercase">
                  Lv.{Math.floor(playerXP / 300) + 1}
                </span>
              </div>
              {/* Mini XP bar */}
              <div className="h-2.5 bg-slate-100 border-2 border-black/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full transition-all duration-700"
                  style={{ width: `${Math.round(((playerXP % 300) / 300) * 100)}%` }}
                />
              </div>
              <span className="text-[7px] font-bold text-slate-400 text-right leading-none">
                {playerXP % 300} / 300 menuju level {Math.floor(playerXP / 300) + 2}
              </span>
            </div>

            {/* Panduan icon button */}
            <button
              onClick={() => setShowGuide(true)}
              className="w-9 h-9 flex items-center justify-center rounded-xl border-2 border-black/20 bg-slate-100 hover:bg-amber-100 hover:border-amber-300 transition-colors cursor-pointer shrink-0"
              title="Panduan Bermain"
            >
              <HelpCircle size={16} className="text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="text-center space-y-1.5 mb-6 z-10">
        <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight flex items-center justify-center gap-2">
          <Map size={32} className="text-amber-500 animate-bounce" /> PETA KASUS DETEKTIF
        </h2>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          Pecahkan kasus misteri matematika di seluruh Indonesia!
        </p>
      </div>

      {/* Badges Drawer */}
      {badgesEarned.length > 0 && (
        <div className="w-full max-w-5xl z-10 flex flex-wrap justify-center gap-2 mb-6 p-3 bg-white border-3 border-black rounded-3xl playful-shadow-sm">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest self-center mr-2">Lencana Detektif:</span>
          {badgesEarned.map((bName, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="px-3.5 py-1 bg-yellow-100 border-2 border-black rounded-full font-black text-[9px] text-yellow-800 uppercase flex items-center gap-1 shadow-sm italic"
            >
              <Award size={12} className="text-yellow-700 animate-bounce" /> {bName}
            </motion.div>
          ))}
        </div>
      )}

      {/* Detective HUD Blueprint Board (replaces Indonesian Map) */}
      <div className="w-full max-w-5xl bg-slate-950/80 border-2 border-indigo-500/35 rounded-3xl p-6 relative overflow-hidden playful-shadow flex flex-col items-center justify-center mb-8 min-h-[300px]">
        {/* Radar/Digital Scan Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)] z-0"></div>

        {/* High-Tech Case Board SVG */}
        <svg 
          viewBox="0 0 800 280" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto z-10 max-w-[750px] overflow-visible"
        >
          {/* Red Glowing Link Threads (Laser analysis) */}
          <g stroke="rgba(239, 68, 68, 0.45)" strokeWidth="2.5" strokeDasharray="4, 4">
            <line x1="176" y1="140" x2="360" y2="98" />
            <line x1="360" y1="98" x2="608" y2="126" />
          </g>

          {/* Node 1: Java (HUD Rings) */}
          <g>
            <circle cx="176" cy="140" r="45" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
            <circle cx="176" cy="140" r="30" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" strokeDasharray="4, 4" />
            <circle cx="176" cy="140" r="12" fill="rgba(99, 102, 241, 0.05)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
            {/* Holographic Text */}
            <text x="176" y="200" fill="rgba(255,255,255,0.4)" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CASE FILE #01</text>
            <text x="176" y="212" fill="rgba(16, 185, 129, 0.6)" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">JAVA LANDMARK</text>
          </g>

          {/* Node 2: Kalimantan (HUD Rings) */}
          <g>
            <circle cx="360" cy="98" r="45" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
            <circle cx="360" cy="98" r="30" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" strokeDasharray="4, 4" />
            <circle cx="360" cy="98" r="12" fill="rgba(99, 102, 241, 0.05)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
            {/* Holographic Text */}
            <text x="360" y="158" fill="rgba(255,255,255,0.4)" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CASE FILE #02</text>
            <text x="360" y="170" fill="rgba(6, 182, 212, 0.6)" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">BORNEO RIVER</text>
          </g>

          {/* Node 3: Papua (HUD Rings) */}
          <g>
            <circle cx="608" cy="126" r="45" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
            <circle cx="608" cy="126" r="30" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" strokeDasharray="4, 4" />
            <circle cx="608" cy="126" r="12" fill="rgba(99, 102, 241, 0.05)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
            {/* Holographic Text */}
            <text x="608" y="186" fill="rgba(255,255,255,0.4)" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CASE FILE #03</text>
            <text x="608" y="198" fill="rgba(245, 158, 11, 0.6)" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">EAST HIGHLANDS</text>
          </g>

          {/* Top-Right Decorative Target Scope */}
          <g transform="translate(680, 20) scale(0.6)">
            <circle cx="50" cy="50" r="35" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="2" strokeDasharray="5, 5" />
            <circle cx="50" cy="50" r="15" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1.5" />
            <text x="50" y="47" fill="rgba(99, 102, 241, 0.4)" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">HUD v2.0</text>
          </g>

          {/* Faint HUD markings and coordinates */}
          <text x="400" y="260" fill="rgba(99, 102, 241, 0.2)" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">DETECTION SECTOR ACTIVE // LATENCY 12MS</text>
          <text x="30" y="25" fill="rgba(99, 102, 241, 0.25)" fontSize="8" fontWeight="bold" fontFamily="monospace">GRID REGION: 0A-E9</text>
        </svg>

        {/* 3 WORLD PINS OVERLAID DYNAMICALLY */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {WORLDS.map((w) => {
            const isUnlocked = finalUnlockedWorlds.includes(w.id);
            const totalMissions = MISSIONS_BY_WORLD[w.id]?.length || 3;
            const isCompleted = getCompletedCount(w.id) === totalMissions;
            const starCount = getWorldStarsCount(w.id);
            const isRecommended = classConfig.recommendedWorld === w.id;

            // Manual coordinate offsets mapping perfectly to cartoon SVG islands
            const coords = {
              1: 'top-[50%] left-[22%]', // Sumatra-Java
              2: 'top-[35%] left-[45%]', // Kalimantan-Sulawesi
              3: 'top-[45%] left-[76%]', // Papua/Bali/NTT
            };

            return (
              <div 
                key={w.id} 
                className={`absolute ${coords[w.id]} pointer-events-auto transform -translate-x-1/2 -translate-y-1/2`}
              >
                <motion.button
                  whileHover={isUnlocked ? { scale: 1.15 } : {}}
                  whileTap={isUnlocked ? { scale: 0.95 } : {}}
                  onClick={() => {
                    if (isUnlocked) {
                      onSelectWorld(w.id);
                    } else {
                      alert(`⚠️ Dunia ${w.id} Terkunci! Selesaikan Dunia ${w.id - 1} terlebih dahulu.`);
                    }
                  }}
                  className={`relative p-3 rounded-full border-3 flex items-center justify-center transition-all duration-300 shadow-[3px_3px_0px_#000]
                    ${isUnlocked 
                      ? 'bg-yellow-300 border-black hover:bg-yellow-200 cursor-pointer animate-pin-bounce' 
                      : 'bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed grayscale'}`}
                >
                  {!isUnlocked ? (
                    <Lock size={20} className="stroke-[2.5]" />
                  ) : (
                    <span className="text-xl select-none">
                      {w.id === 1 ? '🏠' : w.id === 2 ? '🌳' : '🌟'}
                    </span>
                  )}

                  {/* Jalur badge if path already selected */}
                  {isUnlocked && selectedPath && (
                    <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 bg-white border-2 border-black rounded-full px-2 py-0.5 flex items-center gap-0.5 shadow-sm text-[7px] font-black text-slate-700 uppercase whitespace-nowrap">
                      <Navigation size={7} /> Jalur {selectedPath}
                    </div>
                  )}

                  {/* Stars earned badge above Pin */}
                  {isUnlocked && starCount > 0 && (
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-amber-400 border-2 border-black rounded-full px-1.5 py-0.5 flex items-center gap-0.5 shadow-sm text-[8px] font-black text-slate-900 leading-none">
                      <Star size={8} className="fill-slate-900 stroke-none" /> {starCount}
                    </div>
                  )}

                  {/* Recommendation badge above Pin */}
                  {isUnlocked && isRecommended && (
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-yellow-400 border-2 border-black rounded-full px-2 py-0.5 flex items-center gap-0.5 shadow-md text-[7px] font-extrabold text-slate-900 uppercase whitespace-nowrap animate-bounce leading-none z-30">
                      ⭐ Untukmu!
                    </div>
                  )}
                </motion.button>
              </div>
            );
          })}
        </div>

      </div>

      {/* ── Chapter Cards (class-specific) OR fallback World Cards ── */}
      {CLASS_CHAPTERS[selectedClass] ? (
        // ── CLASS HAS CHAPTER DATA → tampilkan bab per kelas ────────────────
        <div className="w-full max-w-5xl z-10">
          {/* Subject Header */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl">{CLASS_CHAPTERS[selectedClass].subjectIcon}</span>
            <div>
              <h3 className="text-xl font-black text-slate-800 uppercase leading-tight">
                Mata Pelajaran: {CLASS_CHAPTERS[selectedClass].subject}
              </h3>
              <p className="text-xs font-bold text-slate-500">
                {CLASS_CHAPTERS[selectedClass].description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLASS_CHAPTERS[selectedClass].chapters.map((chapter, idx) => {
              const completedCount = getCompletedCount(chapter.worldId);
              const totalMissions = MISSIONS_BY_WORLD[chapter.worldId]?.length || 3;
              const isCompleted = completedCount === totalMissions;
              const isUnlocked = finalUnlockedWorlds.includes(chapter.worldId);

              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, type: 'spring', stiffness: 200, damping: 20 }}
                  className={`relative flex flex-col rounded-3xl border-3 border-black shadow-[4px_4px_0px_#000] overflow-hidden
                    ${isUnlocked ? '' : 'opacity-50 grayscale pointer-events-none'}`}
                  style={{ backgroundColor: chapter.bgColor }}
                >
                  {/* Lock overlay */}
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-slate-950/75 backdrop-blur-xs">
                      <Lock size={28} className="text-slate-400 mb-1" />
                      <span className="text-[9px] font-black text-slate-500 uppercase">Bab Terkunci</span>
                    </div>
                  )}

                  {/* Top color strip */}
                  <div className="h-1.5 w-full" style={{ backgroundColor: chapter.color }} />

                  <div className="p-5 flex flex-col gap-3 flex-1">
                    {/* Bab badge + done badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-white px-2.5 py-1 rounded-full border border-black/10"
                        style={{ backgroundColor: chapter.color }}>
                        Bab {chapter.order}
                      </span>
                      {isCompleted && (
                        <span className="text-[9px] font-black text-emerald-700 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                          <CheckCircle size={9} /> Selesai
                        </span>
                      )}
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-start gap-3">
                      <span className="text-4xl leading-none">{chapter.icon}</span>
                      <div>
                        <h3 className="text-base font-black text-slate-800 leading-tight uppercase">
                          {chapter.title}
                        </h3>
                        <p className="text-[10px] font-bold text-slate-500 mt-0.5">
                          {chapter.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Location tag */}
                    <div className="flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase">
                      <span>{chapter.locationIcon}</span> {chapter.location}
                    </div>

                    {/* Progress bar */}
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 bg-black/10 rounded-full overflow-hidden border border-black/10">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${(completedCount / (MISSIONS_BY_WORLD[chapter.worldId]?.length || 3)) * 100}%`, backgroundColor: chapter.color }}
                        />
                      </div>
                      <span className="text-[8px] font-black text-slate-500">
                        {completedCount}/{MISSIONS_BY_WORLD[chapter.worldId]?.length || 3}
                      </span>
                    </div>

                    {/* Key points preview */}
                    <ul className="space-y-1">
                      {chapter.keyPoints.slice(0, 2).map((pt, i) => (
                        <li key={i} className="text-[10px] font-bold text-slate-600 flex items-start gap-1.5">
                          <span className="mt-0.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: chapter.color }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action buttons */}
                  <div className="px-5 pb-5 flex flex-col gap-2">
                    <button
                      onClick={() => { setShowBookModal(chapter); setShowAlgebraBook(true); }}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-black font-black text-xs uppercase bg-white hover:bg-amber-50 transition-colors cursor-pointer shadow-[2px_2px_0px_#000]"
                    >
                      <BookOpen size={14} /> 📖 Baca Buku
                    </button>
                    <FunButton
                      variant="green"
                      onClick={() => onSelectWorld(chapter.worldId)}
                      className="w-full"
                    >
                      🕵️ Mulai Penyelidikan
                    </FunButton>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      ) : (
        // ── FALLBACK: World Cards lama ────────────────────────────────────────
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full z-10 items-stretch">
          {WORLDS.map((w, index) => {
            const isUnlocked = finalUnlockedWorlds.includes(w.id);
            const completedCount = getCompletedCount(w.id);
            const isRecommended = classConfig.recommendedWorld === w.id;

            return (
              <PlayfulCard
                key={w.id}
                color={isUnlocked ? w.cardColor : 'white'}
                className={`flex flex-col justify-between min-h-[350px] text-left relative overflow-hidden
                  ${!isUnlocked ? 'opacity-60 grayscale border-dashed pointer-events-none' : ''}`}
                delay={index * 0.08}
              >
                {!isUnlocked && (
                  <div className="absolute inset-0 bg-slate-200/50 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 p-6 text-center">
                    <div className="w-12 h-12 bg-white border-3 border-black rounded-full flex items-center justify-center shadow-md mb-2 animate-bounce" style={{ animationDuration: '3s' }}>
                      <Lock size={20} className="text-slate-400" />
                    </div>
                    <h4 className="font-black text-slate-700 text-xs uppercase">Dunia Terkunci</h4>
                    <p className="text-[9px] text-slate-500 font-bold mt-1 uppercase max-w-[150px]">
                      Selesaikan Dunia {w.id - 1} terlebih dahulu untuk membukanya!
                    </p>
                  </div>
                )}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] bg-white border-2 border-black rounded-full px-2.5 py-0.5 font-black uppercase shadow-sm">Dunia {w.id}</span>
                    {isRecommended && (
                      <span className="text-[9px] bg-amber-400 text-slate-900 border-2 border-black rounded-full px-2.5 py-0.5 font-black shadow-sm uppercase animate-pulse flex items-center gap-0.5">⭐ Rekomendasi</span>
                    )}
                    <span className="text-[9px] bg-white border-2 border-black rounded-full px-2.5 py-0.5 font-black shadow-sm uppercase">{w.gradeLevel}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-800 leading-tight mb-2 uppercase">{w.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-1.5 flex-1 bg-black/10 rounded-full overflow-hidden p-0.5 border border-black/10">
                      <div className="h-full bg-slate-800 rounded-full" style={{ width: `${(completedCount / (MISSIONS_BY_WORLD[w.id]?.length || 3)) * 100}%` }} />
                    </div>
                    <span className="text-[8px] font-black uppercase text-slate-600 bg-white/60 px-2 py-0.5 border border-black/10 rounded-full">{completedCount} / {MISSIONS_BY_WORLD[w.id]?.length || 3} Kasus Selesai</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2">{w.description}</p>
                </div>
                <div className="mt-6">
                  <FunButton variant="green" onClick={() => onSelectWorld(w.id)} className="w-full">
                     🕵️ Pilih Penyelidikan
                   </FunButton>
                </div>
              </PlayfulCard>
            );
          })}
        </div>
      )}

      {/* ── BACA BUKU MODAL — 10 Halaman Aljabar ────────────────────────────── */}
      <AnimatePresence>
        {showAlgebraBook && (
          <AlgebraBookModal
            chapter={showBookModal}
            onClose={() => { setShowAlgebraBook(false); }}
            onStartExpedition={() => {
              setShowAlgebraBook(false);
              if (showBookModal) onSelectWorld(showBookModal.worldId);
            }}
          />
        )}
      </AnimatePresence>

      {/* GUIDE MODAL */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            className="w-full max-w-4xl border-3 border-black bg-white rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] max-h-[90vh] flex flex-col overflow-hidden relative z-50 p-6"
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowGuide(false)}
              className="absolute top-4 right-4 p-2 hover:bg-rose-100 hover:text-rose-600 rounded-full border-2 border-black bg-white transition-colors cursor-pointer z-10"
            >
              <X size={20} className="stroke-[2.5]" />
            </button>

            {/* Scrollable Modal Content */}
            <div className="overflow-y-auto flex-1 scrollbar-hide pr-1 mt-6">
              <div className="text-center space-y-2 mb-6">
                <div className="text-5xl mb-1 animate-bounce">💡</div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 uppercase tracking-tight mt-2">Cara Bermain Game</h3>
                <p className="text-xs font-bold text-slate-500 leading-normal max-w-md mx-auto">
                  Bantu Detektif Raka memecahkan kasus misteri matematika dengan 4 langkah mudah berikut ini!
                </p>
              </div>

              {/* 4 Illustrated Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                
                {/* Step 1 */}
                <div className="p-4 bg-sky-50 border-2 border-black rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden playful-shadow-sm">
                  <div className="w-12 h-12 bg-sky-200 border-2 border-black rounded-full flex items-center justify-center text-xl font-black text-sky-800 shadow-inner">
                    1
                  </div>
                  <BookOpen size={32} className="text-sky-600 animate-bounce" style={{ animationDuration: '3s' }} />
                  <h4 className="font-extrabold text-slate-800 text-sm">Belajar Materi</h4>
                  <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                    Pahami konsep matematika di buku petunjuk Detektif Raka sebelum mulai bermain!
                  </p>
                </div>

                {/* Step 2 */}
                <div className="p-4 bg-emerald-50 border-2 border-black rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden playful-shadow-sm">
                  <div className="w-12 h-12 bg-emerald-200 border-2 border-black rounded-full flex items-center justify-center text-xl font-black text-emerald-800 shadow-inner">
                    2
                  </div>
                  <Edit3 size={32} className="text-emerald-600 animate-bounce" style={{ animationDuration: '3.5s' }} />
                  <h4 className="font-extrabold text-slate-800 text-sm">Jawab Soal</h4>
                  <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                    Selesaikan 3 pos teka-teki penyelidikan kasus matematika yang seru dan menyenangkan!
                  </p>
                </div>

                {/* Step 3 */}
                <div className="p-4 bg-amber-50 border-2 border-black rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden playful-shadow-sm">
                  <div className="w-12 h-12 bg-amber-200 border-2 border-black rounded-full flex items-center justify-center text-xl font-black text-amber-800 shadow-inner">
                    3
                  </div>
                  <Key size={32} className="text-amber-600 animate-bounce" style={{ animationDuration: '4s' }} />
                  <h4 className="font-extrabold text-slate-800 text-sm">Kumpulkan Sandi</h4>
                  <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                    Catat setiap kepingan huruf sandi rahasia yang terkumpul di dalam buku catatan kasus!
                  </p>
                </div>

                {/* Step 4 */}
                <div className="p-4 bg-rose-50 border-2 border-black rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden playful-shadow-sm">
                  <div className="w-12 h-12 bg-rose-200 border-2 border-black rounded-full flex items-center justify-center text-xl font-black text-rose-800 shadow-inner">
                    4
                  </div>
                  <Trophy size={32} className="text-rose-600 animate-bounce" style={{ animationDuration: '4.5s' }} />
                  <h4 className="font-extrabold text-slate-800 text-sm">Buka Brankas Misteri</h4>
                  <p className="text-[11px] text-slate-600 font-bold leading-relaxed">
                    Masukkan sandi rahasia dengan tepat untuk membuka brankas misteri dan selesaikan kasus!
                  </p>
                </div>

              </div>

              <button 
                onClick={() => setShowGuide(false)}
                className="w-full py-4.5 bg-yellow-400 hover:bg-yellow-300 border-3 border-black text-sm font-black tracking-wide text-slate-800 rounded-2xl shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-all uppercase cursor-pointer min-h-[44px] mb-2"
              >
                Aku Siap Menyelidiki Kasus! 🔎
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* MODAL: INTERACTIVE JURNAL PROFIL PETUALANG */}
      <AnimatePresence>
        {showProfileModal && activeProfile && (
          <>
            <div 
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs cursor-pointer"
              onClick={() => setShowProfileModal(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 bg-slate-950/95 border-2 border-indigo-500/35 rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh] space-y-6"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b-2 border-indigo-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📖</span>
                  <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">
                    Buku Catatan Detektif: {activeProfile.name}
                  </h3>
                </div>
                <button 
                  onClick={() => setShowProfileModal(false)}
                  className="p-1.5 hover:bg-slate-200/50 rounded-full border-2 border-black transition-colors cursor-pointer bg-white shadow-[2px_2px_0px_#000]"
                >
                  <X size={16} className="text-slate-800" />
                </button>
              </div>

              {/* Main Content Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Card: Identity & Core Stats */}
                <div className="space-y-4">
                  <div className={`p-5 rounded-2xl border-3 border-black text-center relative overflow-hidden shadow-[3px_3px_0px_#000]
                    ${activeProfile.color === 'green' ? 'bg-emerald-100' : ''}
                    ${activeProfile.color === 'sky' ? 'bg-sky-100' : ''}
                    ${activeProfile.color === 'amber' ? 'bg-amber-100' : ''}
                    ${activeProfile.color === 'rose' ? 'bg-rose-100' : ''}
                  `}>
                    <div className="absolute top-0 left-0 w-full h-2 bg-black/10"></div>
                    <span className="text-5xl filter drop-shadow-md block mb-2">{activeProfile.animal}</span>
                    <h4 className="text-2xl font-black text-slate-800 uppercase leading-none">{activeProfile.name}</h4>
                    <span className="text-[9px] bg-white border border-black/10 text-slate-600 font-bold px-2 py-0.5 rounded-full uppercase leading-none mt-2 inline-block">
                      Detektif Matematika 🔎
                    </span>
                  </div>

                  {/* Core Stats Card */}
                  <PlayfulCard color="white" className="p-4 space-y-3">
                    <h5 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Catatan Kasus Detektif:</h5>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="bg-amber-50 p-2.5 border-2 border-black rounded-xl">
                        <span className="text-xl">🌟</span>
                        <span className="block font-black text-lg text-amber-800 mt-0.5">{playerXP}</span>
                        <span className="text-[8px] font-black text-slate-400 uppercase">Total XP</span>
                      </div>
                      <div className="bg-yellow-50 p-2.5 border-2 border-black rounded-xl">
                        <span className="text-xl">⭐</span>
                        <span className="block font-black text-lg text-yellow-800 mt-0.5">{getTotalStarsCount()}</span>
                        <span className="text-[8px] font-black text-slate-400 uppercase">Total Bintang</span>
                      </div>
                    </div>
                  </PlayfulCard>
                </div>

                {/* Right Card: Bartle Charts & Badges */}
                <div className="space-y-4">
                  {/* Bartle Style Progress */}
                  <PlayfulCard color="white" className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <h5 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Gaya Belajarmu (Bartle):</h5>
                      {dominantType && (
                        <span className="text-[9px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase">
                          {dominantType === 'achiever' ? '🏅 Achiever' : dominantType === 'explorer' ? '🔍 Explorer' : '⚡ Competitor'}
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-2.5 pt-1">
                      {/* Achiever Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] font-black text-slate-600 uppercase">
                          <span>🏅 Achiever (Pencari Bintang)</span>
                          <span>{bartleScores.achiever} Poin</span>
                        </div>
                        <div className="w-full bg-slate-100 border border-black rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-amber-400 h-full border-r border-black" 
                            style={{ width: `${Math.min(100, (bartleScores.achiever / 15) * 100)}%` }}
                          />
                        </div>
                      </div>

                      {/* Explorer Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] font-black text-slate-600 uppercase">
                          <span>🔍 Explorer (Suka Cari Tahu)</span>
                          <span>{bartleScores.explorer} Poin</span>
                        </div>
                        <div className="w-full bg-slate-100 border border-black rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-sky-400 h-full border-r border-black" 
                            style={{ width: `${Math.min(100, (bartleScores.explorer / 15) * 100)}%` }}
                          />
                        </div>
                      </div>

                      {/* Competitor Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] font-black text-slate-600 uppercase">
                          <span>⚡ Competitor (Si Cepat Kilat)</span>
                          <span>{bartleScores.competitor} Poin</span>
                        </div>
                        <div className="w-full bg-slate-100 border border-black rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-rose-400 h-full border-r border-black" 
                            style={{ width: `${Math.min(100, (bartleScores.competitor / 15) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </PlayfulCard>

                  {/* Culture Badges collected */}
                  <PlayfulCard color="white" className="p-4 space-y-2">
                    <h5 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider block">Koleksi Lencana Detektif:</h5>
                    {badgesEarned.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {badgesEarned.map((bName, i) => (
                          <div 
                            key={i} 
                            className="px-2 py-0.5 bg-yellow-50 border border-black rounded-full font-black text-[8px] text-yellow-800 uppercase flex items-center gap-1 shadow-xs italic"
                          >
                            ⭐ {bName}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase italic">Belum ada lencana detektif yang terkumpul. Mulai penyelidikanmu! 🕵️</p>
                    )}
                  </PlayfulCard>
                </div>

              </div>

              {/* Action */}
              <div className="pt-3 border-t-3 border-dashed border-slate-300 space-y-3">
                {/* Settings row */}
                <div className="flex gap-2">
                  {selectedClass && (
                    <button
                      onClick={() => { setShowProfileModal(false); onResetClass(); }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl border-2 border-black/20 bg-slate-50 hover:bg-orange-50 hover:border-orange-300 transition-colors cursor-pointer font-black text-[10px] text-slate-600 uppercase"
                    >
                      ⚙️ Ganti Kelas
                    </button>
                  )}
                  {onLogoutProfile && (
                    <button
                      onClick={() => { setShowProfileModal(false); onLogoutProfile(); }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl border-2 border-black/20 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer font-black text-[10px] text-slate-600 uppercase"
                    >
                      👥 Ganti Profil
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm('⚠️ Hapus seluruh progres? Semua bintang dan XP akan hilang!')) {
                        setShowProfileModal(false);
                        onResetProgress();
                      }
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer font-black text-[10px] text-rose-600 uppercase"
                  >
                    🔄 Reset Progres
                  </button>
                </div>

                {/* Close button */}
                <FunButton
                  variant="yellow"
                  onClick={() => setShowProfileModal(false)}
                  className="w-full !py-2.5 !text-xs font-black"
                >
                  Tutup Jurnal 📕
                </FunButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
export default WorldMapScreen;
