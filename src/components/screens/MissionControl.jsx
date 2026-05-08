import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, AlertTriangle, Shield, Check, Lock, Unlock } from 'lucide-react';
import { HUD } from '../layout/HUD';
import { IntelPanel } from '../layout/IntelPanel';
import { TacticalFrame } from '../ui/TacticalFrame';

export const MissionControl = ({ 
  mission, 
  timeLeft, 
  formatTime, 
  solvedNodes, 
  intelCodes, 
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
  currentMissionIdx
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-emerald-400 font-mono crt relative overflow-hidden flex flex-col">
      <HUD mission={mission} timeLeft={timeLeft} formatTime={formatTime} />

      <main className="flex flex-col lg:flex-row flex-1 overflow-y-auto lg:overflow-hidden relative">
        <IntelPanel 
          mission={mission} 
          solvedNodes={solvedNodes} 
          intelCodes={intelCodes} 
          onInitiateExtraction={() => setShowEscape(true)} 
        />

        {/* RIGHT PANEL - TACTICAL MAP */}
        <section 
          className="flex-1 p-12 overflow-y-auto relative"
          style={{ 
            backgroundImage: `url('${mission.bgImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Tactical Overlays */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-0"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 z-0"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>
          
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="mb-12 border-l-4 border-emerald-500 pl-6 flex justify-between items-end"
            >
              <div>
                <h2 className="text-3xl font-black tracking-tighter uppercase italic">Mission Map</h2>
                <p className="text-sm text-emerald-500/60 uppercase tracking-widest">{mission.name} Environment</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase opacity-40">Grid Sector</p>
                <p className="text-xl font-bold tracking-mono text-emerald-500/80">0X-{currentMissionIdx + 1}7F</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {mission.nodes.map((node, i) => {
                const isSolved = solvedNodes.includes(node.id);
                const Icon = node.icon;
                return (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={node.id}
                    onClick={() => !isSolved && setActiveNode(node)}
                    className={`group relative p-8 border-2 transition-all duration-300 text-left overflow-hidden min-h-[220px] flex flex-col justify-between
                      ${isSolved 
                        ? 'border-emerald-500/20 bg-emerald-500/5 cursor-default' 
                        : 'border-emerald-500/40 bg-black/60 hover:border-emerald-500 hover:bg-emerald-500/10 hover:-translate-y-1 shadow-[0_4px_0_rgba(16,185,129,0.2)] hover:shadow-[0_8px_20px_rgba(16,185,129,0.3)]'
                      }`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                      <Icon size={80} />
                    </div>
                    
                    <div className="relative z-10 space-y-4">
                      <motion.div 
                        animate={isSolved ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
                        className={`w-14 h-14 flex items-center justify-center border-2 transition-all duration-500
                        ${isSolved 
                          ? 'border-emerald-500/20 text-emerald-500/30 bg-emerald-500/5' 
                          : 'border-emerald-500 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black'
                        }
                      `}>
                        {isSolved ? <Check size={32} /> : <Icon size={32} />}
                      </motion.div>
                      
                      <div>
                        <h3 className={`font-bold text-lg mb-1 tracking-tight uppercase italic ${isSolved ? 'opacity-40' : ''}`}>{node.name}</h3>
                        <p className={`text-[10px] uppercase tracking-[0.2em] mb-4 font-black ${isSolved ? 'opacity-20' : 'opacity-60'}`}>{node.desc}</p>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-[10px] font-black italic">
                      {isSolved ? (
                        <span className="text-emerald-500/40 flex items-center gap-1 uppercase tracking-widest"><Unlock size={10} /> Sector Secured</span>
                      ) : (
                        <span className="flex items-center gap-1 group-hover:text-emerald-400 transition-colors uppercase tracking-widest">
                          <Lock size={10} /> Ready for Override
                        </span>
                      )}
                    </div>

                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-500/40 group-hover:border-emerald-500"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-500/40 group-hover:border-emerald-500"></div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Puzzle Modal */}
        <AnimatePresence>
          {activeNode && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-full max-w-lg border-2 border-emerald-500 bg-black shadow-[0_0_100px_rgba(16,185,129,0.3)] max-h-[95vh] overflow-y-auto scrollbar-hide"
              >
                <div className="p-4 border-b-2 border-emerald-500/30 flex justify-between items-center bg-emerald-500/5">
                  <div className="flex items-center gap-3">
                    <Terminal size={20} className="text-emerald-400" />
                    <span className="font-black tracking-widest text-[10px] uppercase">Node Decryption Protocol</span>
                  </div>
                  <button onClick={() => {setActiveNode(null); setInputValue('');}} className="p-1 hover:bg-rose-500/20 hover:text-rose-500 transition-colors">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleSolveNode} className="p-8 space-y-8">
                  <div className="relative group overflow-hidden border-2 border-emerald-500/20">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    <div className="absolute inset-0 z-10 bg-emerald-500/10 mix-blend-overlay"></div>
                    <div className="absolute inset-0 z-10 crt pointer-events-none opacity-30"></div>
                    
                    <motion.img 
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      src={activeNode.image} 
                      alt={activeNode.name}
                      className="w-full h-48 object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                    />

                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1 bg-emerald-500 text-black text-[10px] font-black uppercase italic tracking-widest">
                      <activeNode.icon size={12} /> Visual Analysis Active
                    </div>

                    <div className="absolute bottom-4 left-4 z-20">
                      <p className="text-[10px] text-emerald-500/50 uppercase font-black tracking-widest mb-0.5">Subject Identity:</p>
                      <h3 className="text-xl font-black italic tracking-tighter uppercase text-white">{activeNode.name}</h3>
                    </div>
                  </div>

                  <div className="p-8 bg-black border-2 border-emerald-500/10 relative overflow-hidden group">
                    <motion.div 
                      animate={{ y: ['-100%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                      className="absolute left-0 w-full h-px bg-emerald-500/30 z-0"
                    />
                    <p className="text-[10px] font-black text-center opacity-40 uppercase mb-4 tracking-[0.4em] relative z-10">Data Challenge</p>
                    <p className="text-4xl font-black text-center py-6 tracking-tighter text-white relative z-10 italic">
                      {activeNode.question}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-60 italic">Manual Entry Required:</label>
                      <span className="text-[10px] text-emerald-500/40 animate-pulse uppercase">Awaiting_Input...</span>
                    </div>
                    <input 
                      autoFocus
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full bg-slate-900 border-2 border-emerald-500/50 p-5 text-4xl text-center focus:border-emerald-500 outline-none font-black tracking-widest text-emerald-400 placeholder:opacity-10"
                      placeholder="00.00"
                    />
                  </div>

                  <AnimatePresence>
                    {errorMsg && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 bg-rose-500/10 border border-rose-500/50 text-rose-500 text-center text-xs font-black uppercase tracking-widest"
                      >
                        <AlertTriangle size={14} className="inline mr-2 -mt-1" /> {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-5 bg-emerald-500 text-black font-black tracking-[0.4em] hover:bg-emerald-400 transition-all shadow-[0_6px_0_#059669] hover:shadow-none hover:translate-y-1 uppercase italic"
                  >
                    Execute Decryption
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Extraction Modal */}
        <AnimatePresence>
          {showEscape && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl"
            >
              <motion.div 
                initial={{ scale: 0.8, rotate: -2 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0.8, rotate: 2 }}
                className="w-full max-w-lg border-2 border-rose-500 bg-black shadow-[0_0_100px_rgba(244,63,94,0.4)]"
              >
                <div className="p-4 border-b-2 border-rose-500/30 flex justify-between items-center bg-rose-500/10">
                  <div className="flex items-center gap-3 text-rose-500">
                    <Shield size={20} className="animate-pulse" />
                    <span className="font-black tracking-[0.3em] text-[10px] uppercase">Extraction Auth Phase</span>
                  </div>
                  <button onClick={() => setShowEscape(false)} className="p-1 hover:bg-rose-500/20 hover:text-rose-500 transition-colors">
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleExtraction} className="p-10 space-y-12">
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl font-black text-rose-500 italic tracking-tighter uppercase leading-none">Authentication Required</h3>
                    <p className="text-[10px] opacity-60 uppercase tracking-[0.4em] font-black">Sync fragmented code sequence</p>
                  </div>

                  <div className="flex justify-center gap-6">
                    {[0, 1, 2].map((i) => (
                      <input
                        key={i}
                        maxLength={1}
                        className="w-20 h-28 bg-slate-900 border-2 border-rose-500/40 text-center text-6xl font-black text-rose-500 focus:border-rose-500 focus:bg-rose-500/10 outline-none uppercase transition-all shadow-inner"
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
                        className="p-3 bg-rose-500/10 border border-rose-500/50 text-rose-500 text-center text-[10px] font-black uppercase tracking-widest animate-pulse"
                      >
                        {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-2 gap-8">
                    <button 
                      type="button"
                      onClick={() => setShowEscape(false)}
                      className="py-5 border-2 border-rose-500/30 text-rose-500 font-black hover:bg-rose-500/10 transition-colors uppercase tracking-widest italic"
                    >
                      Abort Mission
                    </button>
                    <button 
                      type="submit"
                      className="py-5 bg-rose-500 text-black font-black tracking-[0.3em] hover:bg-rose-400 active:scale-[0.98] transition-all shadow-[0_8px_0_#9f1239] hover:shadow-none hover:translate-y-2 uppercase italic"
                    >
                      Exfiltrate
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 p-4 opacity-10 pointer-events-none">
        <p className="text-[8px] font-black uppercase tracking-widest">Active_Session_ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
      </div>
    </div>
  );
};
