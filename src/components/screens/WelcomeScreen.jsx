import React from 'react';
import { motion } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { Compass, Sparkles, Lock } from 'lucide-react';
import { FunButton } from '../ui/FunButton';
import { WorldBackground } from '../ui/WorldBackground';

export const WelcomeScreen = ({ 
  selectedCharacter, 
  setSelectedCharacter, 
  onStart 
}) => {

  const [typedText, setTypedText] = React.useState('');
  
  const getGreetingText = () => {
    if (selectedCharacter === 'sena') {
      return "Halo Detektif Sena! Senang menyelidiki kasus bersamamu. Mari pecahkan misteri matematika!";
    } else if (selectedCharacter === 'rara') {
      return "Halo Detektif Rara! Kacamata analisismu sangat keren untuk meneliti bukti. Ayo kita pecahkan kasus matematika bersama!";
    }
    return "Halo! Saya Detektif Raka, burung Cendrawasih ahli matematika. Ada banyak kasus misterius di berbagai kota yang belum terpecahkan. Ayo bantu saya memecahkan teka-teki matematika dan mengungkap kebenaran!";
  };

  const fullText = getGreetingText();

  React.useEffect(() => {
    let current = '';
    let index = 0;
    setTypedText('');
    const interval = setInterval(() => {
      if (index < fullText.length) {
        current += fullText.charAt(index);
        setTypedText(current);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans p-6 flex flex-col items-center justify-start md:justify-center relative overflow-y-auto">
      <WorldBackground worldId={1} />

      <div className="max-w-xl w-full text-center space-y-6 relative z-10">
        {/* Animated Mascot RAKA at the very top */}
        <motion.div 
          initial={{ x: 300, opacity: 0, rotate: 30 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 10, delay: 0.15 }}
          className="flex justify-center"
        >
          <MascotDisplay expression="happy" size="lg" className="playful-shadow rounded-full bg-white p-2 border-3 border-black" />
        </motion.div>

        {/* Game Title */}
        <div className="space-y-1">
          <motion.h1 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-4xl sm:text-5xl font-black text-slate-800 leading-none select-none drop-shadow-sm animate-pulse"
          >
            DETEKTIF <br/>
            <span className="text-amber-500">MATEMATIKA</span>
          </motion.h1>
          <p className="text-[10px] sm:text-xs font-black text-emerald-700 tracking-widest uppercase">
            🔎 Klub Detektif Matematika Sekolah Dasar 🔎
          </p>
        </div>

        {/* Raka Backstory with Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <PlayfulCard color="white" className="p-4 text-left border-3 border-black relative overflow-hidden shadow-sm min-h-[100px]">
            <div className="absolute top-0 left-0 w-2.5 h-full bg-yellow-400"></div>
            <h4 className="font-extrabold text-amber-800 text-xs uppercase mb-1 flex items-center gap-1">
              🦜 Pesan dari Detektif Raka
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-bold">
              {typedText}
              <span className="inline-block w-1.5 h-3.5 bg-amber-500 animate-ping ml-0.5" />
            </p>
          </PlayfulCard>
        </motion.div>

        {/* Character Choose / Profile Selector */}
        <PlayfulCard color="cream" className="p-5">
          <h3 className="text-sm font-black text-slate-700 mb-3 flex items-center justify-center gap-1.5 uppercase tracking-wider">
            <Sparkles size={14} className="text-amber-500 animate-pulse" /> Pilih Karakter Avatarmu
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Sena Card Button */}
            <button
              onClick={() => setSelectedCharacter('sena')}
              className={`p-3 border-3 rounded-2xl flex flex-col items-center gap-2 transition-all duration-200 min-h-[44px] cursor-pointer
                ${selectedCharacter === 'sena' 
                  ? 'bg-amber-100 border-black shadow-md scale-103' 
                  : 'bg-white border-slate-200 opacity-60'}`}
            >
              <div className="w-16 h-16 bg-white border-2 border-black rounded-full overflow-hidden shadow-inner relative flex items-center justify-center p-1">
                {/* Sena Cute Explorer inline SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="46" fill="#FFF9C4" stroke="black" strokeWidth="2.5" />
                  <circle cx="22" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2" />
                  <circle cx="78" cy="55" r="8" fill="#FFCC80" stroke="black" strokeWidth="2" />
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
              </div>
              <span className="font-extrabold text-xs text-slate-800">SENA</span>
              <span className="text-[8px] bg-white border border-black/10 text-amber-700 font-bold px-2 py-0.5 rounded-full uppercase leading-none">Detektif Cilik</span>
            </button>

            {/* Rara Card (LOCKED) */}
            <div
              className="p-3 border-3 border-slate-300 rounded-2xl flex flex-col items-center gap-2 relative bg-slate-100 opacity-60 cursor-not-allowed select-none min-h-[44px]"
            >
              {/* Lock Badge */}
              <div className="absolute top-2 right-2 bg-slate-700 text-white p-1 rounded-full border border-black shadow-sm">
                <Lock size={10} />
              </div>
              <div className="w-16 h-16 bg-slate-200 border-2 border-slate-400 rounded-full overflow-hidden shadow-inner relative flex items-center justify-center p-1 opacity-70">
                {/* Rara Cute Researcher inline SVG */}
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
              </div>
              <span className="font-extrabold text-xs text-slate-500">RARA</span>
              <span className="text-[8px] bg-slate-200 border border-slate-300 text-slate-600 font-bold px-2 py-0.5 rounded-full uppercase leading-none flex items-center gap-1">
                🔒 Terkunci
              </span>
            </div>
          </div>
        </PlayfulCard>

        {/* Start Game Action Button */}
        <div>
          <FunButton
            variant="yellow"
            onClick={onStart}
            className="w-full"
          >
            Mulai Penyelidikan! 🔎
          </FunButton>
        </div>

      </div>
    </div>
  );
};
export default WelcomeScreen;
