import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { Sparkles, ArrowRight, BookOpen, Compass, ArrowLeft, Lightbulb } from 'lucide-react';
import { FunButton } from '../ui/FunButton';
import { WorldBackground } from '../ui/WorldBackground';
import { AlgebraBookModal } from '../ui/AlgebraBookModal';
import { CLASS_CHAPTERS } from '../../data/classChapters';

export const MaterialScreen = ({ 
  mission, 
  character = 'sena', 
  selectedClass,
  onStartGame, 
  onBack,
  onBackToGame = null,
  isFromGame = false,
}) => {
  const [showAlgebraBook, setShowAlgebraBook] = useState(false);
  const activeChapter = mission && CLASS_CHAPTERS[5]?.chapters.find(c => Number(c.worldId) === Number(mission.worldId));
  const getRakaGreeting = () => {
    if (selectedClass === 1 || selectedClass === 2) {
      return "Halo adik kecil! Aku Raka si burung lucu! Yuk kita lihat gambar di samping biar belajarnya makin asyik! Semangat ya! 🐥";
    } else if (selectedClass === 3 || selectedClass === 4) {
      return "Halo kawan hebat! Aku Raka! Di sini kita akan mempelajari teka-teki seru. Baca penjelasannya baik-baik ya, kamu pasti bisa! 🚀";
    } else {
      return "Salam petualang cerdas! Aku Raka. Di tingkat ini, tantangan akan semakin seru dan menguji logikamu. Ayo asah kemampuan analisismu! 🏆";
    }
  };
  // Render specific interactive SVG illustrations based on mission.id
  const renderConceptIllustration = () => {
    const id = mission.id;
    
    // Width and height of card for SVG is 320x150
    switch (id) {
      // 1. Desa Padi (Penjumlahan) -> 2 groups of items merging
      case "1-0":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(40, 20)">
              {/* Group 1: 3 stalks */}
              <rect x="0" y="20" width="30" height="50" rx="10" fill="#FFF9C4" stroke="black" strokeWidth="2" />
              <text x="10" y="50" fontSize="24">🌾</text>
              <text x="8" y="90" fontSize="10" fontWeight="bold">8 Ikat</text>
            </g>
            <text x="130" y="70" fontSize="36" fontWeight="black" fill="black">+</text>
            <g transform="translate(180, 20)">
              {/* Group 2: 2 stalks */}
              <rect x="0" y="20" width="30" height="50" rx="10" fill="#FFF9C4" stroke="black" strokeWidth="2" />
              <text x="10" y="50" fontSize="24">🌾</text>
              <text x="8" y="90" fontSize="10" fontWeight="bold">7 Ikat</text>
            </g>
            <text x="270" y="70" fontSize="20" fontWeight="black" fill="#4CAF50">⭐ 15</text>
          </svg>
        );

      // 2. Pasar Yogyakarta (Pengurangan) -> Items with some crossed out
      case "1-1":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(20, 10)">
              {/* 5 boxes, 2 crossed out */}
              <g transform="translate(10, 10)">
                <rect x="0" y="0" width="40" height="40" rx="8" fill="#FFF3E0" stroke="black" strokeWidth="2" />
                <text x="10" y="28" fontSize="20">🛍️</text>
              </g>
              <g transform="translate(60, 10)">
                <rect x="0" y="0" width="40" height="40" rx="8" fill="#FFF3E0" stroke="black" strokeWidth="2" />
                <text x="10" y="28" fontSize="20">🛍️</text>
              </g>
              <g transform="translate(110, 10)">
                <rect x="0" y="0" width="40" height="40" rx="8" fill="#FFF3E0" stroke="black" strokeWidth="2" />
                <text x="10" y="28" fontSize="20">🛍️</text>
              </g>
              <g transform="translate(160, 10)">
                {/* Crossed out */}
                <rect x="0" y="0" width="40" height="40" rx="8" fill="#F44336" opacity="0.3" stroke="black" strokeWidth="2" />
                <text x="10" y="28" fontSize="20" opacity="0.4">🛍️</text>
                <path d="M 5,5 L 35,35 M 35,5 L 5,35" stroke="#F44336" strokeWidth="4" strokeLinecap="round" />
              </g>
              <g transform="translate(210, 10)">
                {/* Crossed out */}
                <rect x="0" y="0" width="40" height="40" rx="8" fill="#F44336" opacity="0.3" stroke="black" strokeWidth="2" />
                <text x="10" y="28" fontSize="20" opacity="0.4">🛍️</text>
                <path d="M 5,5 L 35,35 M 35,5 L 5,35" stroke="#F44336" strokeWidth="4" strokeLinecap="round" />
              </g>
            </g>
            <text x="120" y="95" fontSize="12" fontWeight="bold" fill="black">5 diambil 2 tinggal 3</text>
          </svg>
        );

      // 3. Pantai Parangtritis (Mengenal Angka & Urutan) -> Staircase urutan
      case "1-2":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            {/* Staircase steps */}
            <rect x="20" y="90" width="50" height="20" rx="4" fill="#a5f3fc" stroke="black" strokeWidth="2" />
            <text x="40" y="105" fontSize="12" fontWeight="black">12</text>

            <rect x="80" y="70" width="50" height="40" rx="4" fill="#67e8f9" stroke="black" strokeWidth="2" />
            <text x="100" y="95" fontSize="12" fontWeight="black">15</text>

            <rect x="140" y="40" width="50" height="70" rx="4" fill="#22d3ee" stroke="black" strokeWidth="2" />
            <text x="160" y="80" fontSize="12" fontWeight="black">18</text>

            <path d="M 30,80 L 90,60 L 150,30" stroke="#FF9800" strokeWidth="3" strokeLinecap="round" fill="none" />
            <polygon points="150,25 155,35 145,35" fill="#FF9800" stroke="black" strokeWidth="1" />
            <text x="210" y="60" fontSize="11" fontWeight="bold" fill="black">Urutan Naik 📈</text>
          </svg>
        );

      // 4. Pasar Terapung (Perkalian) -> 3 groups of 4
      case "2-0":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(30, 20)">
              {/* Group 1 */}
              <circle cx="20" cy="20" r="18" fill="#FFF3E0" stroke="black" strokeWidth="2" />
              <text x="12" y="26" fontSize="14">🍌🍌</text>
              {/* Group 2 */}
              <circle cx="70" cy="20" r="18" fill="#FFF3E0" stroke="black" strokeWidth="2" />
              <text x="62" y="26" fontSize="14">🍌🍌</text>
              {/* Group 3 */}
              <circle cx="120" cy="20" r="18" fill="#FFF3E0" stroke="black" strokeWidth="2" />
              <text x="112" y="26" fontSize="14">🍌🍌</text>
              {/* Group 4 */}
              <circle cx="170" cy="20" r="18" fill="#FFF3E0" stroke="black" strokeWidth="2" />
              <text x="162" y="26" fontSize="14">🍌🍌</text>
            </g>
            <text x="110" y="90" fontSize="12" fontWeight="bold">4 kelompok × 2 pisang = 8</text>
          </svg>
        );

      // 5. Hutan Kalimantan (Pembagian) -> Split arrows
      case "2-1":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(135, 10)">
              <rect x="0" y="0" width="50" height="40" rx="10" fill="#bbf7d0" stroke="black" strokeWidth="2" />
              <text x="15" y="28" fontSize="24">🍌</text>
              <text x="8" y="55" fontSize="10" fontWeight="bold">12 Pisang</text>
            </g>
            {/* Split arrows down */}
            <path d="M 125,50 L 70,80" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 195,50 L 250,80" stroke="black" strokeWidth="2.5" strokeLinecap="round" />

            <g transform="translate(40, 80)">
              <circle cx="15" cy="15" r="18" fill="white" stroke="black" strokeWidth="2" />
              <text x="8" y="22" fontSize="12">🦧</text>
              <text x="5" y="45" fontSize="10" fontWeight="black">6 buah</text>
            </g>
            <g transform="translate(230, 80)">
              <circle cx="15" cy="15" r="18" fill="white" stroke="black" strokeWidth="2" />
              <text x="8" y="22" fontSize="12">🦧</text>
              <text x="5" y="45" fontSize="10" fontWeight="black">6 buah</text>
            </g>
          </svg>
        );

      // 6. Sungai Mahakam (Pecahan) -> Sliced Pizza circle
      case "2-2":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(110, 10)">
              <circle cx="50" cy="50" r="45" fill="white" stroke="black" strokeWidth="3" />
              {/* Lines */}
              <line x1="50" y1="5" x2="50" y2="95" stroke="black" strokeWidth="2.5" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="black" strokeWidth="2.5" />
              {/* Shaded slices */}
              <path d="M 50,50 L 50,5 A 45,45 0 0,1 95,50 Z" fill="#bbf7d0" opacity="0.6" stroke="black" strokeWidth="1" />
              <path d="M 50,50 L 95,50 A 45,45 0 0,1 50,95 Z" fill="#bbf7d0" opacity="0.6" stroke="black" strokeWidth="1" />
              <path d="M 50,50 L 50,95 A 45,45 0 0,1 5,50 Z" fill="#bbf7d0" opacity="0.6" stroke="black" strokeWidth="1" />
              <text x="35" y="55" fontSize="14" fontWeight="black">3/4</text>
            </g>
            <text x="210" y="60" fontSize="12" fontWeight="bold">3 potong dari 4 bagian</text>
          </svg>
        );

      // 7. Danau Toba (Persen & Desimal) -> scaled water cylinder
      case "3-0":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <g transform="translate(60, 15)">
              <rect x="0" y="0" width="30" height="90" rx="5" fill="white" stroke="black" strokeWidth="3" />
              <rect x="2" y="25" width="26" height="63" rx="3" fill="#bae6fd" stroke="none" />
              {/* Scale marks */}
              <line x1="30" y1="22" x2="40" y2="22" stroke="black" strokeWidth="2.5" />
              <text x="45" y="26" fontSize="10" fontWeight="bold">75% (0.75)</text>
              <line x1="30" y1="45" x2="38" y2="45" stroke="black" strokeWidth="2" />
              <line x1="30" y1="68" x2="38" y2="68" stroke="black" strokeWidth="2" />
              <line x1="30" y1="90" x2="40" y2="90" stroke="black" strokeWidth="2.5" />
              <text x="45" y="93" fontSize="10" fontWeight="bold">0%</text>
            </g>
            <text x="180" y="60" fontSize="12" fontWeight="bold">Pecahan: 3/4 = 0,75 = 75%</text>
          </svg>
        );

      // 8. Raja Ampat (Rasio) -> Scale 3 Green vs 2 Orange Turtles
      case "3-1":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            {/* Scale base */}
            <path d="M 120,90 L 160,50 L 200,90 Z" fill="#90A4AE" stroke="black" strokeWidth="2.5" />
            <line x1="80" y1="50" x2="240" y2="50" stroke="black" strokeWidth="4" strokeLinecap="round" />

            <g transform="translate(70, 25)">
              <circle cx="10" cy="15" r="10" fill="#a7f3d0" stroke="black" strokeWidth="2" />
              <text x="5" y="20" fontSize="10">🐢</text>
              <text x="25" y="18" fontSize="12" fontWeight="black">3</text>
            </g>
            <text x="150" y="40" fontSize="14" fontWeight="black">:</text>
            <g transform="translate(190, 25)">
              <circle cx="10" cy="15" r="10" fill="#fed7aa" stroke="black" strokeWidth="2" />
              <text x="5" y="20" fontSize="10">🐢</text>
              <text x="25" y="18" fontSize="12" fontWeight="black">2</text>
            </g>
            <text x="120" y="105" fontSize="11" fontWeight="bold">Perbandingan 3 : 2</text>
          </svg>
        );

      // 9. Puncak Jayawijaya (Aljabar) -> Balance scale with x box
      case "3-2":
        return (
          <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
            <line x1="80" y1="70" x2="240" y2="70" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <path d="M 140,105 L 160,70 L 180,105 Z" fill="#90A4AE" stroke="black" strokeWidth="2.5" />
            
            {/* Left side: box x + 3 */}
            <g transform="translate(85, 38)">
              <rect x="0" y="0" width="30" height="30" rx="5" fill="#fecdd3" stroke="black" strokeWidth="2" />
              <text x="10" y="20" fontSize="14" fontWeight="black">x</text>
              <circle cx="42" cy="18" r="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="38" y="22" fontSize="10" fontWeight="black">3</text>
            </g>
            <text x="155" y="60" fontSize="16" fontWeight="black">=</text>
            {/* Right side: 10 weight */}
            <g transform="translate(200, 38)">
              <circle cx="15" cy="15" r="15" fill="#fef08a" stroke="black" strokeWidth="2" />
              <text x="8" y="20" fontSize="11" fontWeight="black">10</text>
            </g>
            <text x="125" y="115" fontSize="11" fontWeight="bold">Maka nilai x adalah 7</text>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans p-6 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
      <WorldBackground worldId={mission.worldId} />
      
      {/* Top-Right Small Button for Reread / Back to Game */}
      {isFromGame && (
        <div className="absolute top-4 right-4 z-40">
          <FunButton
            variant="yellow"
            onClick={() => {
              if (onBackToGame) onBackToGame();
            }}
            className="!py-1.5 !px-3 !text-[10px] !min-h-0 border-2 border-black shadow-[2px_2px_0px_#000]"
          >
            Baca Lagi ↩
          </FunButton>
        </div>
      )}
      
      {/* Background clouds */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-10 left-10 w-32 h-20 bg-white rounded-full blur-md"></div>
        <div className="absolute bottom-20 right-10 w-44 h-24 bg-white rounded-full blur-md"></div>
      </div>

      <div className="max-w-4xl w-full relative z-10 flex flex-col gap-6">
        {/* Header Card */}
        <PlayfulCard color="sky" bubbly={false} className="flex justify-between items-center py-4 px-6">
          <div className="flex items-center gap-2">
            <BookOpen className="text-blue-800 animate-bounce" size={24} />
            <span className="font-extrabold text-sm uppercase tracking-wider text-blue-900">Buku Catatan Ekspedisi</span>
          </div>
          <span className="text-xs bg-white border-2 border-black rounded-full px-3 py-1 font-bold shadow-sm uppercase">
            📍 {mission.locationName}
          </span>
        </PlayfulCard>

        {/* Large Location Illustration Banner at the top */}
        <div className="w-full relative rounded-3xl overflow-hidden border-3 border-black playful-shadow">
          <LocationIllustration locationId={mission.id} className="w-full h-auto !rounded-none !border-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Mascot Column */}
          <div className="flex flex-col gap-4 md:col-span-1 items-center">
            <PlayfulCard color="amber" className="flex flex-col items-center text-center p-6 w-full flex-1 justify-center">
              
              {/* Cute Cendrawasih Mascot RAKA giving hints */}
              <MascotDisplay expression="happy" size="lg" className="mb-4" />

              <h3 className="text-2xl font-black italic text-slate-800 mb-1">RAKA</h3>
              <p className="text-xs text-amber-800 font-bold bg-white/60 px-3 py-1 rounded-full border border-black/10">Maskot Cerdas</p>
              
              <div className="mt-4 p-3 bg-white border-2 border-dashed border-slate-300 rounded-2xl text-xs text-left italic relative">
                <span className="absolute -top-3 left-4 bg-yellow-400 border border-black px-2 py-0.5 text-[8px] font-black uppercase rounded-full">Pesan Raka</span>
                "{getRakaGreeting()}"
              </div>
            </PlayfulCard>
          </div>

          {/* Right Material Column */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <PlayfulCard color="white" className="flex-1 space-y-6">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1">
                  <Compass size={14} className="animate-spin-slow" /> KONSEP MATEMATIKA
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mt-1">
                  {mission.material.concept}
                </h2>
                <div className="h-1.5 w-20 bg-indigo-500 rounded-full mt-2 border border-black/10"></div>
              </div>

              {/* Concept / Explanation Section */}
              <div className="p-4 bg-[#f5f3ff] border-2 border-black rounded-2xl shadow-sm">
                <h4 className="font-bold text-indigo-900 text-sm mb-1">💡 Penjelasan Konsep</h4>
                <p className="text-[18px] text-slate-700 leading-relaxed font-extrabold">
                  {mission.material.explanation}
                </p>
              </div>

              {/* Examples Section */}
              <div className="p-4 bg-yellow-100 border-2 border-black rounded-2xl shadow-sm">
                <h4 className="font-bold text-amber-900 text-sm mb-1 flex items-center gap-1">📝 Contoh Nyata:</h4>
                <p className="text-[18px] text-slate-700 leading-relaxed font-extrabold">
                  {mission.material.example}
                </p>
              </div>

              {/* Dynamic SVG Illustration Card */}
              <div className="p-4 bg-emerald-50 border-3 border-black rounded-3xl shadow-sm flex flex-col items-center">
                <span className="text-[9px] font-black text-emerald-800 uppercase tracking-wider mb-2 self-start flex items-center gap-1">
                  <Lightbulb size={12} className="animate-bounce" /> Ilustrasi Gambar Konsep:
                </span>
                {renderConceptIllustration()}
              </div>

            </PlayfulCard>
          </div>
        </div>

        {/* Action Button Footer */}
        <PlayfulCard color="emerald" bubbly={false} className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <FunButton 
            variant="red"
            onClick={onBack} 
            className="!py-2.5 !px-4 !text-xs"
          >
            <ArrowLeft size={16} /> Kembali
          </FunButton>
          
          {selectedClass === 5 && (
            <FunButton
              variant="yellow"
              onClick={() => setShowAlgebraBook(true)}
              className="!py-2.5 !px-4 !text-xs flex items-center gap-1.5"
            >
              <BookOpen size={16} /> 📖 Baca Buku Aljabar (10 Hlm)
            </FunButton>
          )}
          
          <FunButton
            variant="green"
            onClick={onStartGame}
            className="w-full sm:w-auto px-8"
          >
            Aku Siap! <ArrowRight size={20} />
          </FunButton>
        </PlayfulCard>
      </div>

      {/* Floating Active Character Avatar at the bottom-right corner */}
      <motion.div
        className="fixed bottom-4 right-4 z-40 bg-white border-3 border-black p-2 rounded-2xl shadow-[3px_3px_0px_#000] flex items-center gap-2"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, delay: 0.5 }}
      >
        <div className="w-12 h-12 bg-amber-50 border-2 border-black rounded-full overflow-hidden flex items-center justify-center p-1 shadow-inner">
          {character === 'sena' ? (
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="46" fill="#FFF9C4" stroke="black" strokeWidth="2.5" />
              <circle cx="22" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2.5" />
              <circle cx="78" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2.5" />
              <circle cx="50" cy="55" r="30" fill="#FFE082" stroke="black" strokeWidth="2.5" />
              <path d="M 28,45 C 32,30 45,28 50,35 C 55,28 68,30 72,45 C 60,40 40,40 28,45 Z" fill="#5D4037" stroke="black" strokeWidth="2" />
              <path d="M 15,40 C 25,36 75,36 85,40 C 80,38 20,38 15,40 Z" fill="#81C784" stroke="black" strokeWidth="2.5" />
              <path d="M 25,38 C 25,18 75,18 75,38 Z" fill="#4CAF50" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M 25,35 C 35,32 65,32 75,35" fill="none" stroke="#E53935" strokeWidth="3" />
              <circle cx="40" cy="56" r="4.5" fill="black" />
              <circle cx="42" cy="54" r="1.5" fill="white" />
              <circle cx="60" cy="56" r="4.5" fill="black" />
              <circle cx="62" cy="54" r="1.5" fill="white" />
              <circle cx="32" cy="62" r="3" fill="#FF8A80" opacity="0.6" />
              <circle cx="68" cy="62" r="3" fill="#FF8A80" opacity="0.6" />
              <path d="M 44,65 C 44,72 56,72 56,65" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="46" fill="#E1F5FE" stroke="black" strokeWidth="2.5" />
              <circle cx="20" cy="35" r="12" fill="#212121" stroke="black" strokeWidth="2.5" />
              <circle cx="80" cy="35" r="12" fill="#212121" stroke="black" strokeWidth="2.5" />
              <path d="M 12,35 L 24,45" stroke="red" strokeWidth="3" strokeLinecap="round" />
              <path d="M 88,35 L 76,45" stroke="red" strokeWidth="3" strokeLinecap="round" />
              <circle cx="24" cy="58" r="7" fill="#FFCC80" stroke="black" strokeWidth="2" />
              <circle cx="76" cy="58" r="7" fill="#FFCC80" stroke="black" strokeWidth="2" />
              <circle cx="50" cy="58" r="28" fill="#FFE082" stroke="black" strokeWidth="2.5" />
              <path d="M 23,48 C 30,35 45,35 50,42 C 55,35 70,35 77,48 C 65,42 35,42 23,48 Z" fill="#212121" stroke="black" strokeWidth="2" />
              <circle cx="39" cy="56" r="8.5" fill="none" stroke="#E53935" strokeWidth="3.5" />
              <circle cx="61" cy="56" r="8.5" fill="none" stroke="#E53935" strokeWidth="3.5" />
              <line x1="47.5" y1="56" x2="52.5" y2="56" stroke="#E53935" strokeWidth="3.5" />
              <circle cx="39" cy="56" r="3" fill="black" />
              <circle cx="40.5" cy="54.5" r="1" fill="white" />
              <circle cx="61" cy="56" r="3" fill="black" />
              <circle cx="62.5" cy="54.5" r="1" fill="white" />
              <circle cx="30" cy="66" r="3.5" fill="#FF8A80" opacity="0.6" />
              <circle cx="70" cy="66" r="3.5" fill="#FF8A80" opacity="0.6" />
              <path d="M 45,67 C 45,73 55,73 55,67" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          )}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[9px] text-slate-400 font-black uppercase leading-none">Petualang Aktif</span>
          <span className="text-xs font-black text-slate-800 uppercase leading-normal">{character} 🗺️</span>
        </div>
      </motion.div>

      {/* ── BACA BUKU MODAL — 10 Halaman Aljabar ────────────────────────────── */}
      <AnimatePresence>
        {showAlgebraBook && (
          <AlgebraBookModal
            chapter={activeChapter}
            onClose={() => setShowAlgebraBook(false)}
            onStartExpedition={() => {
              setShowAlgebraBook(false);
              onStartGame();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
export default MaterialScreen;
