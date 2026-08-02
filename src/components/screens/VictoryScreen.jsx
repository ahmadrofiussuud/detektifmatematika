import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { Award, Sparkles, Trophy } from 'lucide-react';
import { FunButton } from '../ui/FunButton';
import { LocationIllustration } from '../ui/LocationIllustration';
import { triggerConfetti } from '../ui/ConfettiEffect';

export const VictoryScreen = ({ 
  mission, 
  playerXP, 
  stars = 3, 
  onNext, 
  onLobby,
  selectedClass,
  isBossFight = false,
  bonusXP = 0,
  character = 'sena',
}) => {
  const displayXP = isBossFight ? bonusXP : mission.rewardXP;

  const getVictoryHeading = () => {
    const charUpper = character.toUpperCase();
    // Boss fight special heading overrides everything
    if (isBossFight) {
      return (
        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: [0.7, 1.15, 1] }}
          transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          className="text-3xl sm:text-4xl font-black text-slate-800 uppercase tracking-tight leading-tight"
        >
          LUAR BIASA, {charUpper}!{' '}
          <span className="text-amber-500">Misi Pamungkas</span>{' '}
          Ditaklukkan! 🏆
        </motion.h1>
      );
    }
    if (selectedClass === 1 || selectedClass === 2) {
      return (
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-black text-slate-800 uppercase tracking-tight"
        >
          YAY! SELAMAT {charUpper}, KAMU <span className="text-emerald-500">HEBAT!</span> 🌈
        </motion.h1>
      );
    } else if (selectedClass === 3 || selectedClass === 4) {
      return (
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-black text-slate-800 uppercase tracking-tight"
        >
          MISI BERHASIL! SELAMAT {charUpper}! 🚀
        </motion.h1>
      );
    } else {
      return (
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-black text-slate-800 uppercase tracking-tight"
        >
          EKSPEDISI SUKSES! HEBAT, {charUpper}! 🏆
        </motion.h1>
      );
    }
  };

  // Trigger celebration confetti and sound fanfare on mount
  useEffect(() => {
    // Play sound fanfare
    const playVictoryFanfare = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        const playNote = (freq, startOffset, duration, oscType = 'sine') => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = oscType;
          osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
          
          gain.gain.setValueAtTime(0.15, ctx.currentTime + startOffset);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + startOffset);
          osc.stop(ctx.currentTime + startOffset + duration);
        };

        // Upbeat victory chime fanfare
        playNote(261.63, 0.0, 0.3, 'triangle'); // C4
        playNote(329.63, 0.08, 0.3, 'triangle'); // E4
        playNote(392.00, 0.16, 0.3, 'triangle'); // G4
        playNote(523.25, 0.24, 0.5, 'sine');    // C5
        playNote(659.25, 0.32, 0.5, 'sine');    // E5
        playNote(783.99, 0.40, 0.8, 'sine');    // G5
      } catch (e) {
        console.warn('Web Audio victory sound error:', e);
      }
    };

    playVictoryFanfare();

    // Heavier confetti for boss fight victory
    triggerConfetti(isBossFight ? 80 : 60);
  }, [isBossFight]);

  return (
    <div className={`min-h-screen text-slate-800 font-sans flex flex-col items-center justify-start md:justify-center p-6 relative overflow-y-auto
      ${isBossFight ? 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50' : 'bg-[#ecfdf5]'}`}
    >
      
      {/* Cartoon Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: [0, 1, 0], y: -450, x: Math.random() * 300 - 150 }}
            transition={{ repeat: Infinity, duration: Math.random() * 3 + 2, delay: Math.random() * 2 }}
            className="absolute text-4xl"
            style={{ left: Math.random() * 100 + '%' }}
          >
            {i % 2 === 0 ? '🌟' : '🎉'}
          </motion.div>
        ))}
      </div>

      <div className="text-center space-y-8 max-w-xl w-full relative z-10">
        
        {/* Celebrating Mascot avatar RAKA, Character jumping, & LocationIllustration bounce */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 items-center">
          <div className="flex items-center gap-3">
            <MascotDisplay expression="celebrate" size="md" />
            
            {/* Jumping Active Character Avatar */}
            <motion.div
              animate={{ y: [0, -25, 0] }}
              transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
              className="w-16 h-16 bg-white border-3 border-black rounded-full overflow-hidden flex items-center justify-center p-1 playful-shadow shadow-md shrink-0"
            >
              {character === 'sena' ? (
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="46" fill="#FFF9C4" stroke="black" strokeWidth="2.5" />
                  <circle cx="22" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2" />
                  <circle cx="78" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2" />
                  <circle cx="50" cy="55" r="30" fill="#FFE082" stroke="black" strokeWidth="2.5" />
                  <path d="M 28,45 C 32,30 45,28 50,35 C 55,28 68,30 72,45 C 60,40 40,40 28,45 Z" fill="#5D4037" stroke="black" strokeWidth="2" />
                  <path d="M 15,40 C 25,36 75,36 85,40 C 80,38 20,38 15,40 Z" fill="#81C784" stroke="black" strokeWidth="2.5" />
                  <path d="M 25,38 C 25,18 75,18 75,38 Z" fill="#4CAF50" stroke="black" strokeWidth="2.5" />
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
                  <path d="M 23,48 C 30,35 45,35 50,42 C 55,35 70,35 77,48 Z" fill="#212121" stroke="black" strokeWidth="2" />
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
            </motion.div>
          </div>

          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: [0, 1.3, 1], rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.15 }}
            className="w-48 h-auto shrink-0"
          >
            <LocationIllustration locationId={mission.id} className="playful-shadow-lg" />
          </motion.div>
        </div>

        {/* Playful Animated 3-Star Rating System */}
        <div className="flex justify-center gap-3 py-2">
          {[1, 2, 3].map((num) => {
            const hasStar = stars >= num;
            return (
              <motion.div
                key={num}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 15,
                  delay: num * 0.3
                }}
                className="relative"
              >
                <svg viewBox="0 0 24 24" className="w-16 h-16 drop-shadow-[2px_2px_0px_#000]">
                  <path
                    d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192L12 .587z"
                    fill={hasStar ? '#FFD600' : '#BDC3C7'}
                    stroke="black"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            );
          })}
        </div>

        {/* Title Message */}
        <div className="space-y-1">
          {getVictoryHeading()}
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Sparkles size={16} className="text-yellow-500" /> Kamu berhasil melintasi {mission.locationName}
          </p>
        </div>

        {/* Success Story text bubble */}
        <PlayfulCard color="white" className="text-left relative overflow-hidden p-5 shadow-sm">
          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-400"></div>
          <h4 className="font-extrabold text-emerald-800 text-xs uppercase mb-1">
            📜 Catatan Keberhasilan Tim Raka:
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">
            "{mission.successStory}"
          </p>
        </PlayfulCard>

        {/* Score & Badge Gained Cards */}
        <div className="grid grid-cols-2 gap-4 w-full">
          <PlayfulCard color="amber" className="text-left flex flex-col justify-between" bubbly={false}>
            <div>
              <p className="text-[9px] font-black uppercase text-amber-800 mb-1 tracking-widest">
                {isBossFight ? 'Bonus XP Pamungkas 🔥' : 'Hadiah Bintang'}
              </p>
              <h4 className="text-3xl font-black text-amber-700 italic">
                +{displayXP} <span className="text-xs uppercase opacity-80 font-bold">XP</span>
              </h4>
              {isBossFight && (
                <p className="text-[9px] text-orange-600 font-black mt-0.5">×1.5 dari {mission.rewardXP} XP</p>
              )}
            </div>
            <p className="text-[9px] text-amber-900 mt-2 font-bold leading-normal">
              Total XP kamu sekarang: {playerXP}
            </p>
          </PlayfulCard>
          
          {isBossFight ? (
            <PlayfulCard color="amber" className="text-left flex flex-col justify-between border-yellow-400" bubbly={false}>
              <div>
                <p className="text-[9px] font-black uppercase text-amber-900 mb-1 tracking-widest">Lencana Eksklusif 🏆</p>
                <h4 className="text-sm font-black text-amber-900 uppercase italic leading-tight flex items-center gap-1">
                  <Trophy size={14} className="text-yellow-600" /> Penakluk {['', 'Jawa', 'Kalimantan', 'Timur Indonesia'][mission.worldId] || ''} ⚔️
                </h4>
              </div>
              <p className="text-[9px] text-amber-800 mt-2 font-bold leading-normal">
                Badge boss fight eksklusif — hanya bisa diraih di Misi Pamungkas!
              </p>
            </PlayfulCard>
          ) : (
            <PlayfulCard color="sky" className="text-left flex flex-col justify-between" bubbly={false}>
              <div>
                <p className="text-[9px] font-black uppercase text-blue-900 mb-1 tracking-widest">Lencana Kebudayaan</p>
                <h4 className="text-sm font-black text-blue-900 uppercase italic leading-tight flex items-center gap-1">
                  <Trophy size={14} className="text-blue-700" /> {mission.badge.name} {mission.badge.icon}
                </h4>
              </div>
              <p className="text-[9px] text-blue-800 mt-2 font-bold leading-normal">
                Ditambahkan ke jurnal petualang!
              </p>
            </PlayfulCard>
          )}
        </div>

        {/* Action Button Controls */}
        <div className="space-y-3 pt-2 w-full">
          {onNext ? (
            <FunButton 
              variant="yellow"
              onClick={onNext}
              className="w-full"
            >
              Misi Berikutnya! 🧭
            </FunButton>
          ) : (
            <PlayfulCard color="cream" className="py-4 border-2 text-center text-xs font-black uppercase rounded-2xl animate-pulse text-amber-900">
              🎉 Selamat! Kamu telah menaklukkan seluruh misi di kepulauan ini!
            </PlayfulCard>
          )}
          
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
export default VictoryScreen;
