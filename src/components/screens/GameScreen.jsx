import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, HelpCircle, Lock, Unlock, AlertTriangle, ArrowLeft, Landmark, Award, Compass } from 'lucide-react';
import { HUD } from '../layout/HUD';
import { JournalPanel } from '../layout/JournalPanel';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { NodeButton } from '../ui/NodeButton';
import { TimerBar } from '../ui/TimerBar';
import { getAdaptiveQuestion } from '../../utils/getAdaptiveQuestion';
import { CLASS_CONFIG } from '../../data/classConfig';
import { FunButton } from '../ui/FunButton';
import { WorldBackground } from '../ui/WorldBackground';
import { LocationIllustration } from '../ui/LocationIllustration';
import { triggerConfetti } from '../ui/ConfettiEffect';
import { getCurrentBartleType, trackBehavior } from '../../utils/bartleDetector';

export const GameScreen = ({
  mission,
  character = 'sena',
  selectedClass,
  timeLeft,
  solvedNodes = [],
  intelCodes = ['?', '?', '?'],
  activeNode,
  setActiveNode,
  handleSolveNode,
  showEscape,
  setShowEscape,
  handleExtraction,
  errorMsg,
  inputValue,
  setInputValue,
  extractionCode,
  setExtractionCode,
  currentMissionIdx,
  onAbort,
  onReadMaterialAgain,
}) => {
  const [isShaking, setIsShaking] = useState(false);
  const [mascotMood, setMascotMood] = useState('idle');
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const dominantType = getCurrentBartleType();
  const progressData = JSON.parse(localStorage.getItem('ekspedisi_nusantara_progress') || '{}');
  const missionProgress = progressData.completedMissions?.[mission.id] || null;
  const bestStars = missionProgress ? missionProgress.stars : 0;
  const bestTime = localStorage.getItem(`rekor_waktu_${mission.id}`) || null;

  useEffect(() => {
    setWrongAttempts(0);
  }, [activeNode?.id]);

  // SYNTHESIZE SOUNDS USING BROWSER PURE WEB AUDIO API (NO ASSETS NEEDED!)
  const playDingSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Pleasant high-pitched "ding" chord
      const playNote = (freq, startOffset, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
        
        gain.gain.setValueAtTime(0.2, ctx.currentTime + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + startOffset);
        osc.stop(ctx.currentTime + startOffset + duration);
      };

      // Arpeggio
      playNote(523.25, 0, 0.4); // C5
      playNote(659.25, 0.08, 0.4); // E5
      playNote(783.99, 0.16, 0.5); // G5
      playNote(1046.50, 0.24, 0.6); // C6
    } catch (e) {
      console.warn('Web Audio not supported or blocked:', e);
    }
  };

  const playErrorSound = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(70, ctx.currentTime + 0.35);
      
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn('Web Audio error:', e);
    }
  };

  // Local handler to wrap solving node in sound and shaking
  const onSubmitLocal = (e) => {
    e.preventDefault();
    if (!activeNode) return;

    const classConfig = CLASS_CONFIG[selectedClass] || CLASS_CONFIG[1];
    const { answer } = getAdaptiveQuestion(activeNode, classConfig.phase);
    const isCorrect = inputValue.trim().toUpperCase() === answer.toString().toUpperCase();
    
    if (isCorrect) {
      playDingSound();
      setMascotMood('happy');
      triggerConfetti(15);
      setTimeout(() => setMascotMood('idle'), 2500);

      // Track HINT_IGNORED if correct on the first attempt (wrongAttempts === 0)
      if (wrongAttempts === 0) {
        trackBehavior('HINT_IGNORED');
      }

      handleSolveNode(e);
    } else {
      playErrorSound();
      setIsShaking(true);
      setMascotMood('sad');
      setWrongAttempts(prev => prev + 1);
      setTimeout(() => {
        setIsShaking(false);
      }, 500);
      setTimeout(() => setMascotMood('idle'), 3000);
      handleSolveNode(e);
    }
  };

  // Choose illustrative emojis based on node content for kid-friendly visual appeal
  const getNodeEmoji = (nodeName) => {
    const name = nodeName.toUpperCase();
    if (name.includes('PADI') || name.includes('JERAMI') || name.includes('SAWAH') || name.includes('BERAS')) return '🌾';
    if (name.includes('LURIK') || name.includes('BAKPIA') || name.includes('JERUK') || name.includes('PASAR') || name.includes('BELANJA')) return '🛍️';
    if (name.includes('KEPITING') || name.includes('PANTAI') || name.includes('PELAMPUNG') || name.includes('KAPAL')) return '🦀';
    if (name.includes('KOMODO') || name.includes('HEWAN')) return '🦎';
    if (name.includes('RAMBUTAN') || name.includes('PISANG') || name.includes('SOTO') || name.includes('TERAPUNG')) return '🍌';
    if (name.includes('SEMAR') || name.includes('ORANGUTAN') || name.includes('ANGGREK') || name.includes('PAKAN')) return '🦧';
    if (name.includes('MAHAKAM') || name.includes('PESUT') || name.includes('RAKIT') || name.includes('JALA')) return '🐬';
    if (name.includes('DESIMAL') || name.includes('PERSEN') || name.includes('ULOS') || name.includes('DANAU') || name.includes('TOBA')) return '🧣';
    if (name.includes('RATIO') || name.includes('PENYU') || name.includes('MUTIARA') || name.includes('AMPAT')) return '🦪';
    if (name.includes('TEBING') || name.includes('JAYAWIJAYA') || name.includes('RANSEL') || name.includes('SUHU') || name.includes('SALJU')) return '🏔️';
    return '❓';
  };

  const getActiveMascotMood = () => {
    if (mascotMood !== 'idle') return mascotMood;
    if (timeLeft < 60) return 'urgent';
    if (activeNode) return 'thinking';
    return 'idle';
  };

  const classConfig = CLASS_CONFIG[selectedClass] || CLASS_CONFIG[1];
  const adaptive = activeNode ? getAdaptiveQuestion(activeNode, classConfig.phase) : null;
  // Show hint: first wrong attempt shows Raka's tip, second shows the full hint text
  const showFirstHint = activeNode && wrongAttempts >= 1;
  const showFullHint  = activeNode && activeNode.hint && (classConfig.hintEnabled ? wrongAttempts >= 1 : wrongAttempts >= 2);

  // Helper to render cute visual counters for kids (e.g. 5 apples = 5 apple emojis)
  const renderVisualIllustrations = (question) => {
    const matches = question.match(/\b([1-9]|10)\b/g);
    if (matches && matches.length > 0) {
      const num = parseInt(matches[0]);
      let emoji = '⭐️';
      if (question.toUpperCase().includes('KOMODO')) emoji = '🦎';
      else if (question.toUpperCase().includes('APEL') || question.toUpperCase().includes('JERUK')) emoji = '🍊';
      else if (question.toUpperCase().includes('PISANG') || question.toUpperCase().includes('PISANG')) emoji = '🍌';
      else if (question.toUpperCase().includes('PADI') || question.toUpperCase().includes('IKAT')) emoji = '🌾';
      else if (question.toUpperCase().includes('KEPITING')) emoji = '🦀';
      else if (question.toUpperCase().includes('KAPAL') || question.toUpperCase().includes('PERAHU')) emoji = '🛶';
      else if (question.toUpperCase().includes('PESUT') || question.toUpperCase().includes('LUMBA')) emoji = '🐬';
      
      if (num <= 12) {
        return (
          <div className="flex flex-wrap justify-center gap-1.5 py-3 border-2 border-dashed border-indigo-200 rounded-xl bg-indigo-50/50 my-2">
            {Array.from({ length: num }).map((_, i) => (
              <span key={i} className="text-2xl animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
                {emoji}
              </span>
            ))}
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans relative overflow-hidden flex flex-col">
      <WorldBackground worldId={mission.worldId} />
      <div style={{ visibility: activeNode ? 'hidden' : 'visible', height: activeNode ? 0 : 'auto', overflow: 'hidden' }}>
        <HUD mission={mission} timeLeft={timeLeft} formatTime={() => {}} />
      </div>

      <main className="flex flex-col lg:flex-row flex-1 overflow-y-auto lg:overflow-hidden relative z-10">
        
        {/* Left journal catalog panel */}
        <JournalPanel 
          mission={mission} 
          solvedNodes={solvedNodes} 
          intelCodes={intelCodes} 
          onInitiateExtraction={() => setShowEscape(true)} 
        />

        {/* RIGHT PANEL - EXPEDITION MISSION MAP */}
        <section 
          className="flex-1 p-6 md:p-12 overflow-y-auto relative flex flex-col justify-center gap-6"
        >
          {/* Overlay grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] z-0"></div>

          {/* Top Panel info inside Map */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-3xl mx-auto p-4 bg-white border-3 border-black rounded-3xl playful-shadow flex flex-col sm:flex-row items-center justify-between gap-4 z-10"
          >
            {/* Mascot RAKA and active info */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center">
                <MascotDisplay expression={getActiveMascotMood()} size="sm" />
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border-2 border-black rounded-full overflow-hidden flex items-center justify-center p-0.5 shadow-md">
                  {character === 'sena' ? (
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="46" fill="#FFF9C4" stroke="black" strokeWidth="2.5" />
                      <circle cx="50" cy="55" r="30" fill="#FFE082" stroke="black" strokeWidth="2.5" />
                      <path d="M 28,45 C 32,30 45,28 50,35 C 55,28 68,30 72,45 C 60,40 40,40 28,45 Z" fill="#5D4037" stroke="black" strokeWidth="2" />
                      <path d="M 15,40 C 25,36 75,36 85,40 Z" fill="#81C784" stroke="black" strokeWidth="2.5" />
                      <path d="M 25,38 C 25,18 75,18 75,38 Z" fill="#4CAF50" stroke="black" strokeWidth="2.5" />
                      <circle cx="40" cy="56" r="4.5" fill="black" />
                      <circle cx="60" cy="56" r="4.5" fill="black" />
                      <path d="M 44,65 C 44,72 56,72 56,65" fill="none" stroke="black" strokeWidth="2.5" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="46" fill="#E1F5FE" stroke="black" strokeWidth="2.5" />
                      <circle cx="50" cy="58" r="28" fill="#FFE082" stroke="black" strokeWidth="2.5" />
                      <path d="M 23,48 C 30,35 45,35 50,42 C 55,35 70,35 77,48 Z" fill="#212121" stroke="black" strokeWidth="2" />
                      <circle cx="39" cy="56" r="8.5" fill="none" stroke="#E53935" strokeWidth="3.5" />
                      <circle cx="61" cy="56" r="8.5" fill="none" stroke="#E53935" strokeWidth="3.5" />
                      <circle cx="39" cy="56" r="3" fill="black" />
                      <circle cx="61" cy="56" r="3" fill="black" />
                      <path d="M 45,67 C 45,73 55,73 55,67" fill="none" stroke="black" strokeWidth="2.5" />
                    </svg>
                  )}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-black text-slate-800 leading-tight">Misi: {mission.title}</h3>
                  {CLASS_CONFIG[selectedClass] && (
                    <span 
                      className="text-[9px] font-black text-white px-2 py-0.5 rounded-full border border-black shadow-[1px_1px_0px_#000]"
                      style={{ backgroundColor: CLASS_CONFIG[selectedClass].color }}
                    >
                      {CLASS_CONFIG[selectedClass].label}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1 mt-1">
                  <p className="text-[10px] text-[#FF9800] font-black bg-yellow-50 border border-amber-200 rounded-full px-3 py-0.5 inline-block self-start">
                    Bantu Raka melewati 3 pos perjalanan!
                  </p>
                  {dominantType === 'achiever' && (
                    <p className="text-[9px] font-black text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5 inline-block self-start">
                      🏅 Bintang terbaik misimu: {bestStars > 0 ? '⭐'.repeat(bestStars) : 'Belum ada'}
                    </p>
                  )}
                  {dominantType === 'competitor' && (
                    <p className="text-[9px] font-black text-red-600 bg-red-50 border border-red-200 rounded-full px-2.5 py-0.5 inline-block self-start animate-pulse">
                      ⚡ Rekor waktu terbaikmu: {bestTime ? `${bestTime} detik` : 'Belum ada'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Timer bar integrated inside the map header with Reread Button */}
            <div className="w-full sm:w-64 shrink-0 flex flex-col items-stretch sm:items-end gap-2">
              <TimerBar timeLeft={timeLeft} totalTime={mission.timeLimit} isBossFight={!!mission.isBossFight} />
              <FunButton
                variant={dominantType === 'explorer' ? 'yellow' : 'blue'}
                onClick={onReadMaterialAgain}
                className={`!py-1 !px-2 !text-[9px] !min-h-0 border-2 border-black shadow-[1.5px_1.5px_0px_#000] cursor-pointer
                  ${dominantType === 'explorer' ? 'animate-bounce !py-1.5 !px-3.5 !text-[10px] font-black' : ''}`}
              >
                {dominantType === 'explorer' ? '💡 Lihat Materi Lagi' : 'Baca Lagi ↩'}
              </FunButton>
            </div>
          </motion.div>

          {/* Mini map checkpoint route */}
          <div className="w-full max-w-3xl mx-auto bg-white/80 p-3 border-3 border-black rounded-2xl shadow-sm z-10 flex items-center justify-around gap-2 text-[10px] font-black text-slate-500 uppercase">
            <span>🏁 Awal Penyelidikan</span>
            {[0, 1, 2].map(idx => {
              const done = solvedNodes.includes(mission.nodes[idx].id);
              return (
                <div key={idx} className="flex items-center gap-1.5">
                  <div className={`w-3.5 h-3.5 border-2 border-black rounded-full transition-colors duration-300
                    ${done ? 'bg-emerald-400' : 'bg-slate-200 animate-pulse'}`}
                  />
                  <span>Pos {idx + 1}</span>
                </div>
              );
            })}
            <span>Brankas Kasus 🔑</span>
          </div>

          {/* Map layout node buttons */}
          <div className="max-w-3xl w-full mx-auto relative flex flex-col justify-center items-center py-10 z-10">
            {/* Transparent Location Illustration under the map pins */}
            <div className="absolute inset-0 w-full h-full opacity-15 pointer-events-none z-0">
              <LocationIllustration locationId={mission.id} className="w-full h-full object-cover !border-none !playful-shadow-sm" />
            </div>
            {/* Path line */}
            <div className="absolute h-2 w-[80%] bg-slate-800/20 border-t-2 border-b-2 border-black/10 rounded-full z-0 top-[45%] hidden sm:block"></div>

            <div className="flex flex-col sm:flex-row items-center justify-around w-full gap-16 sm:gap-4 relative z-10">
              {mission.nodes.map((node, i) => {
                const isSolved = solvedNodes.includes(node.id);
                const emoji = getNodeEmoji(node.name || node.storyContext);

                return (
                  <NodeButton
                    key={node.id}
                    node={{ name: `POS ${i+1}` }}
                    isSolved={isSolved}
                    index={i}
                    emoji={emoji}
                    onClick={() => {
                      setMascotMood('thinking');
                      setActiveNode(node);
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Abort/Back button at bottom */}
          <div className="w-full max-w-3xl mx-auto z-10 flex justify-start">
            <FunButton
              variant="red"
              onClick={onAbort}
              className="!text-xs !py-2.5"
            >
              <ArrowLeft size={16} /> Menyerah & Keluar
            </FunButton>
          </div>

        </section>

        {/* Question Pop-up Modal */}
        <AnimatePresence>
          {activeNode && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                className={`w-full max-w-lg border-3 border-black bg-white rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] max-h-[95vh] flex flex-col overflow-hidden
                  ${isShaking ? 'animate-shake border-rose-500' : ''}`}
              >
                {/* Header */}
                <div className="p-3 border-b-3 border-black flex justify-between items-center bg-indigo-950 shrink-0">
                  <div className="flex items-center gap-2 text-white font-extrabold text-sm">
                    <BookOpen size={18} className="text-indigo-300 animate-bounce" />
                    <span className="text-indigo-100">MEMECAHKAN RINTANGAN</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Mini Timer di dalam modal */}
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border-2 border-black font-black text-sm tabular-nums
                      ${timeLeft < 60 ? 'bg-rose-500 text-white animate-pulse' : 'bg-yellow-400 text-[#0b1329]'}`}>
                      ⏱ {Math.floor(timeLeft / 60)}m {String(timeLeft % 60).padStart(2,'0')}d
                    </div>
                    <button 
                      onClick={() => {
                        setMascotMood('idle');
                        setActiveNode(null); 
                        setInputValue('');
                      }} 
                      className="p-1 hover:bg-rose-700 hover:text-white rounded-full border-2 border-indigo-400 bg-indigo-800 text-indigo-200 transition-colors cursor-pointer"
                    >
                      <X size={18} className="stroke-[2.5]" />
                    </button>
                  </div>
                </div>
                
                {/* Body Form */}
                <form onSubmit={onSubmitLocal} className="p-6 space-y-6 overflow-y-auto flex-1 scrollbar-hide">
                  
                  {/* Comic Book Panel Question Card */}
                  <div className="relative border-4 border-black rounded-3xl bg-white playful-shadow overflow-hidden flex flex-row min-h-[160px]">
                    {/* Thick color strip on left based on world */}
                    <div 
                      className="w-4 md:w-6 shrink-0 border-r-3 border-black" 
                      style={{ 
                        backgroundColor: mission.worldId === 1 ? 'var(--world1-primary)' : mission.worldId === 2 ? 'var(--world2-primary)' : 'var(--world3-primary)'
                      }}
                    />
                    
                    {/* Main content area */}
                    <div className="p-5 flex-1 space-y-4 relative">
                      {/* Location Emoji in top-right corner */}
                      <span className="absolute top-3 right-3 text-3xl select-none animate-bounce" style={{ animationDuration: '3s' }}>
                        {getNodeEmoji(activeNode.name || activeNode.storyContext)}
                      </span>

                      {/* Story Context / Raka dialogue */}
                      <div className="pr-10">
                        <span className="text-[10px] font-black text-indigo-300 bg-indigo-950/50 border border-indigo-500/30 rounded-full px-2.5 py-0.5 uppercase tracking-wide">
                          Catatan Perjalanan Raka 🧭
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 font-extrabold leading-relaxed mt-1.5">
                          {activeNode.storyContext}
                        </p>
                      </div>

                      {/* Teka Teki Question */}
                      <div className="p-4 bg-amber-950/40 border border-amber-500/30 rounded-2xl">
                        <p className="text-[8px] font-black text-amber-400 uppercase tracking-widest mb-0.5">Teka-Teki:</p>
                        <p className="text-[20px] sm:text-[22px] font-black text-slate-100 leading-normal">
                          {adaptive ? adaptive.question : activeNode.question}
                        </p>
                      </div>

                      {/* Visual aid counters */}
                      {renderVisualIllustrations(adaptive ? adaptive.question : activeNode.question)}
                    </div>
                  </div>

                  {/* Hint box — supportive multi-level */}
                  <AnimatePresence>
                    {showFirstHint && !showFullHint && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-3 bg-sky-950/40 border border-sky-500/30 rounded-2xl flex items-start gap-3 text-slate-100 font-bold text-sm relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-sky-500/55" />
                        <span className="text-lg shrink-0">🤔</span>
                        <div>
                          <p className="text-[10px] font-black text-sky-400 uppercase tracking-widest mb-0.5">Coba pikirkan lagi...</p>
                          <p className="text-slate-200 font-bold leading-relaxed text-xs">
                            Petunjuk: {adaptive?.hint || activeNode.hint}
                          </p>
                        </div>
                      </motion.div>
                    )}
                    {showFullHint && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-4 bg-amber-950/40 border border-amber-500/30 rounded-2xl flex items-start gap-3 text-slate-100 font-bold text-sm relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-500/55" />
                        <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-bounce" />
                        <div>
                          <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-0.5">Petunjuk dari Raka: 🦜</p>
                          <p className="text-slate-200 font-bold leading-relaxed">{adaptive?.hint || activeNode.hint}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Input Block */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <label className="text-sm font-bold text-slate-500 uppercase">Ketik Jawabanmu:</label>
                      <span className="text-xs text-indigo-600 animate-pulse font-bold">Menunggu Input...</span>
                    </div>
                    <input 
                      autoFocus
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full bg-slate-50 border-3 border-black p-4 text-2xl text-center rounded-2xl focus:bg-white focus:border-indigo-500 outline-none font-black text-slate-800"
                      placeholder={
                        activeNode.answerType === 'fraction' ? "Contoh: 1/2 atau 3/4" :
                        activeNode.answerType === 'text' ? "Ketik teks jawabanmu" :
                        "Ketik angka jawabanmu"
                      }
                    />
                    {/* No-penalty reassurance */}
                    <p className="text-center text-[10px] text-slate-400 font-bold">
                      😊 Tidak ada hukuman untuk jawaban salah
                    </p>
                  </div>

                  <AnimatePresence>
                    {errorMsg && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 bg-rose-100 border-2 border-black rounded-xl text-rose-700 text-center text-sm font-extrabold shadow-sm"
                      >
                        <AlertTriangle size={16} className="inline mr-2 -mt-0.5 text-rose-600 animate-bounce" /> {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <FunButton 
                    type="submit"
                    variant="green"
                    className="w-full"
                  >
                    Kirim Jawaban 👍
                  </FunButton>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Extraction Gate Treasure Box Modal */}
        <AnimatePresence>
          {showEscape && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.8, rotate: -2 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0.8, rotate: 2 }}
                className="w-full max-w-lg border-3 border-black bg-[#fffef0] rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] max-h-[95vh] flex flex-col overflow-hidden"
              >
                <div className="p-4 border-b-3 border-black flex justify-between items-center bg-rose-50 shrink-0">
                  <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm">
                    <Compass size={20} className="animate-spin-slow text-rose-600" />
                    <span>SISTEM PENGUNCI BRANKAS KASUS</span>
                  </div>
                  <button 
                    onClick={() => setShowEscape(false)} 
                    className="p-1 hover:bg-rose-100 hover:text-rose-600 rounded-full border-2 border-black bg-white transition-colors cursor-pointer"
                  >
                    <X size={20} className="stroke-[2.5]" />
                  </button>
                </div>
                
                <form onSubmit={handleExtraction} className="p-6 md:p-8 space-y-8 overflow-y-auto flex-1 scrollbar-hide">
                  <div className="text-center space-y-2">
                    <div className="text-5xl mb-2 animate-bounce">🗝️</div>
                     <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Brankas Misteri</h3>
                     <p className="text-xs font-bold text-slate-500 leading-normal max-w-xs mx-auto">
                       Masukkan kombinasi 3 sandi kunci yang kamu peroleh dari Buku Catatan Kasus!
                    </p>
                  </div>

                  {/* 3 boxes input code */}
                  <div className="flex justify-center gap-4">
                    {[0, 1, 2].map((i) => (
                      <input
                        key={i}
                        maxLength={1}
                        className="w-16 h-20 bg-white border-3 border-black text-center text-4xl font-black text-rose-600 focus:bg-rose-50
                          focus:border-rose-600 outline-none uppercase transition-all rounded-2xl shadow-inner"
                        value={extractionCode[i]}
                        onChange={(e) => {
                          const newCode = [...extractionCode];
                          newCode[i] = e.target.value;
                          setExtractionCode(newCode);
                          if (e.target.value && i < 2) {
                            const inputs = e.target.parentElement.querySelectorAll('input');
                            inputs[i + 1]?.focus();
                          }
                        }}
                      />
                    ))}
                  </div>

                  <AnimatePresence>
                    {errorMsg && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-rose-100 border-2 border-black rounded-xl text-rose-700 text-center text-xs font-bold shadow-sm"
                      >
                        {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-2 gap-4">
                    <FunButton 
                      type="button"
                      variant="blue"
                      onClick={() => setShowEscape(false)}
                      className="!text-xs"
                    >
                      Batal
                    </FunButton>
                    <FunButton 
                      type="submit"
                      variant="yellow"
                      className="!text-xs"
                    >
                      Buka Brankas! 🔑
                    </FunButton>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
export default GameScreen;
