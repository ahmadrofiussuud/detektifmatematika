import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { FunButton } from '../ui/FunButton';
import { Plus, User, Sparkles, AlertCircle, ArrowRight, X } from 'lucide-react';

const EMOJI_PIN_OPTIONS = ['🍉', '🍭', '⭐', '🎈', '🎨', '🚀', '🐱', '🍕'];

const ANIMAL_AVATARS = [
  { char: '🐯', name: 'Tora si Harimau' },
  { char: '🐘', name: 'Elphy si Gajah' },
  { char: '🦧', name: 'Uta si Orangutan' },
  { char: '🦜', name: 'Raka si Cendrawasih' }
];

const THEME_COLORS = [
  { value: 'green', label: 'Hijau Daun', bg: 'bg-emerald-100 hover:bg-emerald-200 border-emerald-400' },
  { value: 'sky', label: 'Biru Awan', bg: 'bg-sky-100 hover:bg-sky-200 border-sky-400' },
  { value: 'amber', label: 'Kuning Madu', bg: 'bg-amber-100 hover:bg-amber-200 border-amber-400' },
  { value: 'rose', label: 'Merah Stroberi', bg: 'bg-rose-100 hover:bg-rose-200 border-rose-400' }
];

export const LoginProfileScreen = ({ 
  profilesList = [], 
  createProfile, 
  loginProfile, 
  onLoginSuccess 
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedProfileForLogin, setSelectedProfileForLogin] = useState(null);
  
  // Login Form states
  const [loginPin, setLoginPin] = useState([]);
  
  // Create Form states
  const [newName, setNewName] = useState('');
  const [selectedColor, setSelectedColor] = useState('sky');
  const [selectedAnimal, setSelectedAnimal] = useState('🦜');
  const [createPin, setCreatePin] = useState([]);
  
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectEmojiPin = (emoji, isLogin = false) => {
    if (isLogin) {
      if (loginPin.length < 2) {
        const nextPin = [...loginPin, emoji];
        setLoginPin(nextPin);
        if (nextPin.length === 2) {
          // Trigger Login
          setTimeout(() => {
            const res = loginProfile(selectedProfileForLogin.name, nextPin);
            if (res.success) {
              onLoginSuccess();
            } else {
              setErrorMsg(res.message);
              setLoginPin([]);
              setTimeout(() => setErrorMsg(''), 3000);
            }
          }, 300);
        }
      }
    } else {
      if (createPin.length < 2) {
        setCreatePin([...createPin, emoji]);
      }
    }
  };

  const handleCreateProfileSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      setErrorMsg('Masukkan namamu terlebih dahulu ya!');
      return;
    }
    if (createPin.length !== 2) {
      setErrorMsg('Pilih 2 Emoji sebagai kunci rahasiamu!');
      return;
    }

    const res = createProfile(newName.trim(), selectedColor, selectedAnimal, createPin);
    if (res.success) {
      // Clear form
      setNewName('');
      setCreatePin([]);
      setShowCreateModal(false);
      onLoginSuccess();
    } else {
      setErrorMsg(res.message);
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  return (
    <div className="min-h-screen text-[#1A1A2E] font-sans p-6 md:p-12 flex flex-col items-center justify-start md:justify-center relative overflow-y-auto bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50">
      
      {/* Cartoon Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-10 left-10 w-24 h-24 bg-white rounded-full blur-sm"></div>
        <div className="absolute bottom-10 right-10 w-36 h-36 bg-white rounded-full blur-sm"></div>
      </div>

      <div className="max-w-3xl w-full text-center space-y-8 relative z-10 flex flex-col items-center">
        
        {/* Mascot Raka smiling */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="flex justify-center"
        >
          <MascotDisplay expression="happy" size="lg" className="rounded-full bg-white border-3 border-black p-1 shadow-md" />
        </motion.div>

        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none">
            SIAPA YANG MAU <span className="text-amber-500">MENYELIDIKI KASUS?</span> 🔎
          </h1>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Pilih profilmu atau daftarkan nama barumu!
          </p>
        </div>

        {/* Profile Grid Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 py-4 justify-center">
          {profilesList.map((p) => (
            <motion.button
              key={p.name}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedProfileForLogin(p);
                setLoginPin([]);
              }}
              className={`p-5 rounded-3xl border-3 border-black playful-shadow text-left transition-all relative overflow-hidden cursor-pointer min-h-[140px] flex flex-col justify-between
                ${p.color === 'green' ? 'bg-emerald-100 hover:bg-emerald-200' : ''}
                ${p.color === 'sky' ? 'bg-sky-100 hover:bg-sky-200' : ''}
                ${p.color === 'amber' ? 'bg-amber-100 hover:bg-amber-200' : ''}
                ${p.color === 'rose' ? 'bg-rose-100 hover:bg-rose-200' : ''}
              `}
            >
              <div className="absolute top-0 left-0 w-3 h-full bg-black/10"></div>
              
              <div className="flex justify-between items-start w-full">
                <span className="text-4xl filter drop-shadow-sm">{p.animal}</span>
                <span className="text-[9px] font-black text-black/30 bg-black/5 rounded-full px-2 py-0.5 uppercase tracking-wider leading-none">
                  Siswa Aktif
                </span>
              </div>
              
              <div className="mt-3">
                <h3 className="text-lg font-black text-slate-800 uppercase leading-none truncate">{p.name}</h3>
                <span className="text-[10px] text-slate-500 font-bold leading-relaxed">Ketuk untuk masuk 🗝️</span>
              </div>
            </motion.button>
          ))}

          {/* Add New Profile Card */}
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setNewName('');
              setCreatePin([]);
              setErrorMsg('');
              setShowCreateModal(true);
            }}
            className="p-5 rounded-3xl border-3 border-dashed border-slate-300 hover:border-black bg-white/70 hover:bg-white playful-shadow flex flex-col items-center justify-center gap-3 cursor-pointer min-h-[140px]"
          >
            <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center">
              <Plus className="text-slate-400" size={24} />
            </div>
            <div className="text-center">
              <span className="font-extrabold text-sm text-slate-700 block">Daftar Baru 🕵️</span>
              <span className="text-[9px] text-slate-400 font-bold uppercase">Buat profil detektif</span>
            </div>
          </motion.button>
        </div>

      </div>

      {/* MODAL: LOGIN PIN EMOJI */}
      <AnimatePresence>
        {selectedProfileForLogin && (
          <>
            <div 
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs cursor-pointer"
              onClick={() => setSelectedProfileForLogin(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white border-3 border-black rounded-3xl p-6 shadow-[5px_5px_0px_#000] z-50 text-center space-y-6"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  🔑 Validasi Detektif
                </span>
                <button 
                  onClick={() => setSelectedProfileForLogin(null)}
                  className="p-1 hover:bg-slate-100 rounded-full border border-black/10 transition-colors cursor-pointer"
                >
                  <X size={14} className="text-slate-600" />
                </button>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-800 uppercase">
                  Halo, {selectedProfileForLogin.name}! {selectedProfileForLogin.animal}
                </h3>
                <p className="text-xs font-bold text-slate-500">
                  Masukkan 2 Emoji Kunci Rahasiamu:
                </p>
              </div>

              {/* Display entered PIN slots */}
              <div className="flex justify-center gap-4 py-2">
                {[0, 1].map(idx => (
                  <div 
                    key={idx} 
                    className="w-14 h-14 bg-slate-50 border-2 border-black rounded-2xl flex items-center justify-center text-2xl shadow-inner font-bold"
                  >
                    {loginPin[idx] || '❓'}
                  </div>
                ))}
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-700 text-xs font-bold rounded-2xl flex items-center justify-center gap-2">
                  <AlertCircle size={14} /> {errorMsg}
                </div>
              )}

              {/* Emoji keyboard */}
              <div className="grid grid-cols-4 gap-3 bg-yellow-50 p-4 border-2 border-dashed border-amber-300 rounded-3xl">
                {EMOJI_PIN_OPTIONS.map(emoji => (
                  <motion.button
                    key={emoji}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.85 }}
                    onClick={() => handleSelectEmojiPin(emoji, true)}
                    className="w-12 h-12 bg-white border-2 border-black rounded-2xl flex items-center justify-center text-xl shadow-sm hover:bg-yellow-100 transition-colors cursor-pointer"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-2">
                <FunButton
                  variant="red"
                  onClick={() => setLoginPin([])}
                  className="w-full !text-xs !py-2.5"
                >
                  Reset PIN ↩
                </FunButton>
                <FunButton
                  variant="blue"
                  onClick={() => setSelectedProfileForLogin(null)}
                  className="w-full !text-xs !py-2.5"
                >
                  Batal
                </FunButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MODAL: CREATE PROFILE */}
      <AnimatePresence>
        {showCreateModal && (
          <>
            <div 
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs cursor-pointer"
              onClick={() => setShowCreateModal(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white border-3 border-black rounded-3xl p-6 shadow-[5px_5px_0px_#000] z-50 space-y-5 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  🕵️ Pendaftaran Detektif Baru
                </span>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 hover:bg-slate-100 rounded-full border border-black/10 transition-colors cursor-pointer"
                >
                  <X size={14} className="text-slate-600" />
                </button>
              </div>

              <form onSubmit={handleCreateProfileSubmit} className="space-y-4 text-left">
                {/* Name Input */}
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                    Nama Detektifmu:
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Masukkan nama panggilanmu..."
                    className="w-full p-3 border-2 border-black rounded-2xl text-sm font-extrabold focus:outline-none focus:bg-sky-50 shadow-inner"
                  />
                </div>

                {/* Color Theme Selector */}
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                    Pilih Warna Kartumu:
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {THEME_COLORS.map(color => (
                      <button
                        type="button"
                        key={color.value}
                        onClick={() => setSelectedColor(color.value)}
                        className={`p-2 border-2 rounded-xl text-[10px] font-black uppercase text-center transition-all cursor-pointer truncate
                          ${selectedColor === color.value ? 'border-black shadow-md scale-103 bg-slate-50' : 'opacity-60 bg-white border-slate-200'}`}
                      >
                        {color.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animal Avatar Selector */}
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block">
                    Pilih Karakter Hewan Rekan Detektif:
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {ANIMAL_AVATARS.map(avatar => (
                      <button
                        type="button"
                        key={avatar.char}
                        onClick={() => setSelectedAnimal(avatar.char)}
                        className={`p-2 border-2 rounded-2xl flex flex-col items-center gap-1 transition-all cursor-pointer
                          ${selectedAnimal === avatar.char ? 'bg-amber-100 border-black shadow-md scale-103' : 'bg-white border-slate-100 opacity-60'}`}
                      >
                        <span className="text-2xl">{avatar.char}</span>
                        <span className="text-[8px] font-extrabold text-slate-600 block text-center truncate w-full">{avatar.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pin Emoji creation */}
                <div className="space-y-1 bg-yellow-50/50 p-4 border-2 border-dashed border-amber-300 rounded-3xl">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-wider block text-center">
                    Buat Kunci Sandi Rahasiamu (Pilih 2 Emoji):
                  </label>
                  
                  <div className="flex justify-center gap-3 py-2">
                    {[0, 1].map(idx => (
                      <div 
                        key={idx} 
                        className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center text-xl shadow-inner font-bold"
                      >
                        {createPin[idx] || '❓'}
                      </div>
                    ))}
                  </div>

                  {/* Keyboard for PIN */}
                  <div className="grid grid-cols-4 gap-2 pt-2 justify-center">
                    {EMOJI_PIN_OPTIONS.map(emoji => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => handleSelectEmojiPin(emoji, false)}
                        className="w-10 h-10 bg-white border border-black rounded-xl flex items-center justify-center text-lg shadow-xs hover:bg-yellow-100 transition-colors cursor-pointer"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-center mt-2">
                    <button
                      type="button"
                      onClick={() => setCreatePin([])}
                      className="text-[9px] font-black text-rose-600 uppercase border border-rose-300 bg-white rounded-full px-3 py-1 hover:bg-rose-50 cursor-pointer"
                    >
                      Reset Kunci Emoji ↩
                    </button>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-50 border-2 border-rose-300 text-rose-700 text-xs font-bold rounded-2xl flex items-center justify-center gap-2">
                    <AlertCircle size={14} /> {errorMsg}
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <FunButton
                    variant="red"
                    onClick={() => setShowCreateModal(false)}
                    className="w-full !text-xs !py-2.5"
                  >
                    Batal
                  </FunButton>
                  <FunButton
                    variant="yellow"
                    type="submit"
                    className="w-full !text-xs !py-2.5"
                  >
                    Daftar & Masuk! <ArrowRight size={16} />
                  </FunButton>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default LoginProfileScreen;
