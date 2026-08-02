import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, BookOpen, Lightbulb, CheckCircle } from 'lucide-react';
import { MATHEMATICS_BOOKS } from '../../data/algebraBook';

/* ─── PERTEMUAN METADATA FOR SELECTION SCREEN ───────────────────────────── */
const PERTEMUAN_METADATA = {
  "c5-1": {
    "pertemuan-1": { title: "Membaca & Nilai Tempat", desc: "Membaca dan menulis bilangan besar, serta memahami nilai tempat dari satuan sampai puluh ribuan.", icon: "🔢" },
    "pertemuan-2": { title: "Membandingkan & Mengurutkan", desc: "Menggunakan simbol >, <, =, mengurutkan angka besar, dan melengkapi deret pola bilangan.", icon: "⚖️" },
    "pertemuan-3": { title: "Hitung Campuran & Uang", desc: "Penjumlahan, pengurangan, perkalian, pembagian bersusun, aturan KABATAKU, dan kembalian belanja uang.", icon: "🪙" },
  },
  "c5-2": {
    "pertemuan-1": { title: "Kelipatan & Faktor Bilangan", desc: "Konsep dasar kelipatan, faktor bilangan, bilangan prima, pohon faktor, dan faktorisasi prima.", icon: "🌱" },
    "pertemuan-2": { title: "Kelipatan Terkecil (KPK)", desc: "Mencari KPK menggunakan kelipatan persekutuan, faktorisasi prima, serta menyelesaikan soal cerita bertema waktu.", icon: "⏰" },
    "pertemuan-3": { title: "Faktor Terbesar (FPB)", desc: "Mencari FPB, menggunakan pohon faktor/sengkedan, membedakan soal cerita KPK vs FPB, dan membagi barang secara rata.", icon: "🍎" },
  },
  "c5-3": {
    "pertemuan-1": { title: "Tambah & Kurang Pecahan", desc: "Mengulang pembilang & penyebut, menyamakan penyebut beda KPK, dan operasi hitung pecahan campuran.", icon: "🍰" },
    "pertemuan-2": { title: "Perkalian Pecahan", desc: "Rumus perkalian pecahan, metode coret penyederhanaan, bilangan bulat, dan soal cerita takaran resep/porsi ganda.", icon: "📖" },
    "pertemuan-3": { title: "Pembagian Pecahan", desc: "Rumus bagi pecahan (balik lalu kalikan), membagi bilangan bulat, serta memecahkan soal tali & botol cairan.", icon: "🍕" }
  }
};

/* ─── Mini SVG Illustrations per page type ──────────────────────────────── */
const PageIllustration = ({ svgType, color }) => {
  switch (svgType) {
    case 'intro':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>
          {/* Mystery box */}
          <rect x="100" y="35" width="80" height="60" rx="10" fill="#FFF9C4" stroke="black" strokeWidth="2.5" />
          <rect x="100" y="35" width="80" height="15" rx="5" fill="#FFE082" stroke="black" strokeWidth="2.5" />
          <text x="140" y="47" fontSize="11" fontWeight="black" textAnchor="middle">?</text>
          {/* X label */}
          <text x="140" y="80" fontSize="28" fontWeight="black" fill={color} textAnchor="middle">x</text>
          {/* Texts and Arrows */}
          <text x="45" y="70" fontSize="11" fontWeight="black" fill="#475569" textAnchor="middle">angka</text>
          <path d="M 70,66 L 90,66" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          
          <text x="235" y="70" fontSize="11" fontWeight="black" fill="#475569" textAnchor="middle">misteri!</text>
          <path d="M 210,66 L 190,66" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)" />
          {/* Stars */}
          <text x="50" y="35" fontSize="18" textAnchor="middle">⭐</text>
          <text x="230" y="35" fontSize="18" textAnchor="middle">✨</text>
        </svg>
      );

    case 'variable':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {[{ l: 'x', v: '8', cx: 30 }, { l: 'y', v: '12', cx: 110 }, { l: 'n', v: '5', cx: 190 }].map((item, i) => (
            <g key={i}>
              <rect x={item.cx} y="25" width="60" height="55" rx="12" fill="#dbeafe" stroke="black" strokeWidth="2" />
              <text x={item.cx + 30} y="60" fontSize="26" fontWeight="black" fill={color} textAnchor="middle">{item.l}</text>
              <text x={item.cx + 30} y="98" fontSize="11" fontWeight="black" fill="#334155" textAnchor="middle">= {item.v}</text>
            </g>
          ))}
          <text x="140" y="16" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Huruf = Angka Tersembunyi</text>
        </svg>
      );

    case 'equation':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Stand */}
          <path d="M 120,95 L 140,65 L 160,95 Z" fill="#94a3b8" stroke="black" strokeWidth="2" />
          <line x1="140" y1="95" x2="140" y2="65" stroke="black" strokeWidth="3" />
          {/* Balance beam */}
          <line x1="50" y1="65" x2="230" y2="65" stroke="black" strokeWidth="4" strokeLinecap="round" />
          {/* Left pan */}
          <line x1="75" y1="65" x2="75" y2="45" stroke="black" strokeWidth="2" />
          <rect x="45" y="20" width="60" height="25" rx="6" fill="#fee2e2" stroke="black" strokeWidth="2" />
          <text x="75" y="37" fontSize="12" fontWeight="black" textAnchor="middle">x + 2</text>
          {/* Right pan */}
          <line x1="205" y1="65" x2="205" y2="45" stroke="black" strokeWidth="2" />
          <rect x="175" y="20" width="60" height="25" rx="6" fill="#dcfce7" stroke="black" strokeWidth="2" />
          <text x="205" y="38" fontSize="14" fontWeight="black" textAnchor="middle">6</text>
          {/* Equal sign */}
          <text x="140" y="42" fontSize="20" fontWeight="black" fill={color} textAnchor="middle">=</text>
        </svg>
      );

    case 'addition':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ef4444" />
            </marker>
          </defs>
          {/* HIGHLIGHT CIRCLE DRAWN BEHIND */}
          <circle cx="156" cy="34" r="16" fill="#fecdd3" stroke="black" strokeWidth="1.5" opacity="0.8" />
          
          <text x="140" y="42" fontSize="22" fontWeight="black" textAnchor="middle">
            x <tspan fill={color}>+ 7</tspan> = 15
          </text>
          {/* Curved arrow from +7 to right side */}
          <path d="M 156,54 Q 185,75 205,52" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="3" markerEnd="url(#arrow)" />
          
          <text x="140" y="80" fontSize="13" fontWeight="bold" fill="#ef4444" textAnchor="middle">
            x = 15 – 7
          </text>
          <text x="140" y="100" fontSize="15" fontWeight="black" fill="#22c55e" textAnchor="middle">
            x = 8 ✅
          </text>
        </svg>
      );

    case 'subtraction':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#9333ea" />
            </marker>
          </defs>
          {/* HIGHLIGHT CIRCLE DRAWN BEHIND */}
          <circle cx="156" cy="34" r="16" fill="#e9d5ff" stroke="black" strokeWidth="1.5" opacity="0.8" />
          
          <text x="140" y="42" fontSize="22" fontWeight="black" textAnchor="middle">
            n <tspan fill={color}>– 6</tspan> = 10
          </text>
          {/* Curved arrow from -6 to right side */}
          <path d="M 156,54 Q 185,75 205,52" fill="none" stroke="#9333ea" strokeWidth="2" strokeDasharray="3" markerEnd="url(#arrow)" />
          
          <text x="140" y="80" fontSize="13" fontWeight="bold" fill="#9333ea" textAnchor="middle">
            n = 10 + 6
          </text>
          <text x="140" y="100" fontSize="15" fontWeight="black" fill="#22c55e" textAnchor="middle">
            n = 16 ✅
          </text>
        </svg>
      );

    case 'multiplication':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* 3 groups of x */}
          {[45, 100, 155].map((cx, i) => (
            <g key={i}>
              <rect x={cx} y="15" width="40" height="40" rx="8" fill="#cffafe" stroke="black" strokeWidth="2" />
              <text x={cx + 20} y="41" fontSize="20" fontWeight="black" fill={color} textAnchor="middle">x</text>
            </g>
          ))}
          <text x="220" y="41" fontSize="22" fontWeight="black" textAnchor="middle">= 24</text>
          
          <text x="140" y="78" fontSize="12" fontWeight="bold" fill="#0891b2" textAnchor="middle">
            3x = 24  →  x = 24 ÷ 3
          </text>
          <text x="140" y="98" fontSize="15" fontWeight="black" fill="#22c55e" textAnchor="middle">
            x = 8 ✅
          </text>
        </svg>
      );

    case 'division':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Big box split into 4 */}
          <rect x="50" y="35" width="180" height="35" rx="8" fill="#fed7aa" stroke="black" strokeWidth="2.5" />
          {/* Split lines */}
          <line x1="95" y1="35" x2="95" y2="70" stroke="black" strokeWidth="1.5" strokeDasharray="3" />
          <line x1="140" y1="35" x2="140" y2="70" stroke="black" strokeWidth="1.5" strokeDasharray="3" />
          <line x1="185" y1="35" x2="185" y2="70" stroke="black" strokeWidth="1.5" strokeDasharray="3" />
          
          {/* Values */}
          <text x="72.5" y="57" fontSize="13" fontWeight="black" textAnchor="middle">5</text>
          <text x="117.5" y="57" fontSize="13" fontWeight="black" textAnchor="middle">5</text>
          <text x="162.5" y="57" fontSize="13" fontWeight="black" textAnchor="middle">5</text>
          <text x="207.5" y="57" fontSize="13" fontWeight="black" textAnchor="middle">5</text>
          
          {/* Label x top bracket */}
          <text x="140" y="24" fontSize="12" fontWeight="black" fill={color} textAnchor="middle">Kotak Utuh = x</text>
          
          {/* Equation */}
          <text x="140" y="90" fontSize="12" fontWeight="bold" fill="#d97706" textAnchor="middle">
            x ÷ 4 = 5  →  x = 5 × 4
          </text>
          <text x="140" y="106" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">
            x = 20 ✅
          </text>
        </svg>
      );

    case 'two_step':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" />
            </marker>
          </defs>
          {/* Step 1 */}
          <g transform="translate(10, 10)">
            <rect x="0" y="0" width="115" height="48" rx="8" fill="#fef9c3" stroke="black" strokeWidth="1.5" />
            <text x="57.5" y="20" fontSize="11" fontWeight="black" textAnchor="middle">① Pindahkan +3</text>
            <text x="57.5" y="38" fontSize="11" fontWeight="bold" fill="#854d0e" textAnchor="middle">2x = 11 - 3 = 8</text>
          </g>
          {/* Arrow */}
          <path d="M 132,34 L 148,34" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
          {/* Step 2 */}
          <g transform="translate(155, 10)">
            <rect x="0" y="0" width="115" height="48" rx="8" fill="#dcfce7" stroke="black" strokeWidth="1.5" />
            <text x="57.5" y="20" fontSize="11" fontWeight="black" textAnchor="middle">② Pindahkan ×2</text>
            <text x="57.5" y="38" fontSize="11" fontWeight="bold" fill="#166534" textAnchor="middle">x = 8 ÷ 2 = 4 ✅</text>
          </g>
          <text x="140" y="85" fontSize="12" fontWeight="black" textAnchor="middle">
            Selesai dalam 2 langkah mudah! 🧅
          </text>
        </svg>
      );

    case 'word_problem':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Pencils */}
          {[40, 80, 120].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, 15)`}>
              <path d="M 5,0 L 15,0 L 10,-10 Z" fill="#f59e0b" stroke="black" strokeWidth="1" />
              <rect x="5" y="0" width="10" height="25" fill="#fef08a" stroke="black" strokeWidth="1.5" />
              <rect x="5" y="25" width="10" height="5" fill="#f87171" stroke="black" strokeWidth="1" />
            </g>
          ))}
          <text x="175" y="38" fontSize="16" fontWeight="black" textAnchor="middle">= Rp9.000</text>
          
          <text x="140" y="78" fontSize="12" fontWeight="bold" fill="#78350f" textAnchor="middle">
            3x = 9.000  →  x = 9.000 ÷ 3
          </text>
          <text x="140" y="98" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">
            x = Rp3.000 ✅
          </text>
        </svg>
      );

    case 'summary':
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Cheatsheet background */}
          <rect x="10" y="10" width="260" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          
          <text x="25" y="32" fontSize="10" fontWeight="bold" fill="#0f172a">➕ x + a = b  →  x = b – a</text>
          <text x="25" y="52" fontSize="10" fontWeight="bold" fill="#0f172a">➖ x – a = b  →  x = b + a</text>
          <text x="25" y="72" fontSize="10" fontWeight="bold" fill="#0f172a">✖️ ax = b     →  x = b ÷ a</text>
          <text x="25" y="92" fontSize="10" fontWeight="bold" fill="#0f172a">➗ x ÷ a = b  →  x = b × a</text>
          
          <circle cx="215" cy="55" r="28" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text x="215" y="63" fontSize="28" textAnchor="middle">🏆</text>
        </svg>
      );

    default:
      return null;
  }
};

/* ─── Main Modal Component ───────────────────────────────────────────────── */
export const AlgebraBookModal = ({ chapter, initialPertemuan = null, onClose, onStartExpedition }) => {
  const [selectedPertemuan, setSelectedPertemuan] = useState(initialPertemuan); // 'pertemuan-1', 'pertemuan-2', 'pertemuan-3', or null
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1); // 1=forward, -1=backward
  const [readPages, setReadPages] = useState(new Set([0]));

  const chapterId = (chapter && chapter.id) || 'c5-1';
  const chapterTitle = (chapter && chapter.title) || 'Matematika Kelas V';
  const bookData = MATHEMATICS_BOOKS[chapterId] || MATHEMATICS_BOOKS['c5-1'];
  
  // Reset book variables when switching meetings
  const handleSelectPertemuan = (key) => {
    setSelectedPertemuan(key);
    setCurrentPage(0);
    setReadPages(new Set([0]));
  };

  const pages = selectedPertemuan ? bookData[selectedPertemuan] : [];
  const page = pages[currentPage];
  const totalPages = pages.length;

  const goNext = () => {
    if (currentPage < totalPages - 1) {
      setDirection(1);
      const next = currentPage + 1;
      setCurrentPage(next);
      setReadPages(prev => new Set([...prev, next]));
    }
  };

  const goPrev = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(p => p - 1);
    }
  };

  const goToPage = (idx) => {
    setDirection(idx > currentPage ? 1 : -1);
    setCurrentPage(idx);
    setReadPages(prev => new Set([...prev, idx]));
  };

  const progressPercent = totalPages > 0 ? ((readPages.size) / totalPages) * 100 : 0;

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  const currentMetadata = PERTEMUAN_METADATA[chapterId] || PERTEMUAN_METADATA['c5-1'];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />

      {/* Modal Container */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[94%] sm:w-full max-w-xl z-50 bg-white border-4 border-black rounded-3xl shadow-[5px_5px_0px_#000] sm:shadow-[8px_8px_0px_#000] overflow-hidden max-h-[92vh] flex flex-col"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        
        {/* VIEW 1: SELECTION MENU */}
        {!selectedPertemuan ? (
          <>
            {/* Color header band */}
            <div className="h-2 w-full bg-indigo-500" />

            <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b-2 border-black/10 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-lg sm:text-xl bg-indigo-100 border-2 border-black shadow-[2px_2px_0px_#000]">
                  📚
                </div>
                <div>
                  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-indigo-500">
                    Buku Belajar Siswa
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-slate-800 leading-tight">{chapterTitle}</h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border-2 border-black/20 hover:bg-slate-100 cursor-pointer transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            {/* Selection list */}
            <div className="overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4 flex-1">
              <div className="text-center space-y-1 mb-2">
                <h4 className="text-xs sm:text-sm font-black text-slate-700">Pilih Pertemuan Pembelajaran</h4>
                <p className="text-[10px] sm:text-[11px] font-bold text-slate-400">Setiap pertemuan berdurasi 10 halaman komplit dengan contoh soal</p>
              </div>

              {Object.keys(currentMetadata).map((key, index) => {
                const item = currentMetadata[key];
                const itemColor = index === 0 ? '#4CAF50' : index === 1 ? '#FF9800' : '#E91E63';
                
                return (
                  <motion.button
                    key={key}
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelectPertemuan(key)}
                    className="w-full text-left p-3 sm:p-4 border-2 border-black rounded-2xl shadow-[4px_4px_0px_#000] hover:shadow-[5px_5px_0px_#000] cursor-pointer bg-white transition-all flex items-start gap-3 sm:gap-4"
                  >
                    <div 
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 border-black flex items-center justify-center text-xl sm:text-2xl shrink-0 shadow-[2px_2px_0px_#000]"
                      style={{ backgroundColor: `${itemColor}22` }}
                    >
                      {item.icon}
                    </div>
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider shrink-0" style={{ color: itemColor }}>
                          Pertemuan {index + 1}
                        </span>
                        <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 shrink-0">10 Halaman</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-black text-slate-800 leading-snug truncate">{item.title}</h4>
                      <p className="text-[10px] sm:text-[11px] font-bold text-slate-500 leading-relaxed break-words">{item.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Selection Footer */}
            <div className="px-4 sm:px-5 py-3 border-t-2 border-black/10 bg-slate-50 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border-2 border-black font-black text-xs text-slate-700 bg-white hover:bg-slate-100 transition-all cursor-pointer shadow-[2px_2px_0px_#000] active:translate-y-[1px] active:shadow-none"
              >
                Tutup Buku
              </button>
            </div>
          </>
        ) : (
          
          /* VIEW 2: 10-PAGE BOOK READER */
          <>
            {/* Color strip + header */}
            <div className="h-2 w-full" style={{ backgroundColor: page.color }} />

            <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3 border-b-2 border-black/10 bg-white">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                <div
                  className="hidden xs:flex w-8 h-8 sm:w-10 sm:h-10 rounded-xl items-center justify-center text-lg sm:text-xl border-2 border-black shadow-[2px_2px_0px_#000] shrink-0"
                  style={{ backgroundColor: page.bgColor }}
                >
                  {page.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest block truncate"
                    style={{ color: page.color }}
                  >
                    📚 {selectedPertemuan.toUpperCase().replace('-', ' ')} — Halaman {page.page} / {totalPages}
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-slate-800 leading-tight truncate">{page.title}</h3>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={() => setSelectedPertemuan(null)}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-xl border-2 border-black/20 text-[9px] sm:text-[10px] font-black text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <BookOpen size={11} /> <span className="hidden xs:inline">Menu Buku</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border-2 border-black/20 hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="px-3 sm:px-5 pt-3 pb-1">
              <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-black uppercase text-slate-400 mb-1">
                <span>Progress Membaca</span>
                <span style={{ color: page.color }}>{readPages.size}/{totalPages} Halaman</span>
              </div>
              <div className="h-1.5 sm:h-2 bg-slate-100 rounded-full border border-black/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: page.color }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Page dots */}
            <div className="flex flex-wrap gap-1 sm:gap-1.5 justify-center px-3 sm:px-5 py-2">
              {pages.map((p, i) => (
                <button
                  key={i}
                  onClick={() => goToPage(i)}
                  className="cursor-pointer transition-all duration-200"
                  title={`Halaman ${i + 1}: ${p.title}`}
                >
                  {readPages.has(i) ? (
                    <div
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-black flex items-center justify-center"
                      style={{ backgroundColor: i === currentPage ? p.color : '#d1fae5' }}
                    >
                      {i === currentPage
                        ? <span className="text-[6px] sm:text-[7px] font-black text-white">{i + 1}</span>
                        : <CheckCircle size={8} className="text-green-600" />
                      }
                    </div>
                  ) : (
                    <div
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-black/20"
                      style={{ backgroundColor: i === currentPage ? page.color : '#f1f5f9' }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Scrollable content with page animation */}
            <div className="overflow-y-auto flex-1 px-3 sm:px-5 pb-2">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentPage}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="space-y-3"
                >
                  {/* Subtitle */}
                  <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest" style={{ color: page.color }}>
                    {page.subtitle}
                  </p>

                  {/* Main content */}
                  <div
                    className="p-3 sm:p-4 rounded-2xl border-2 border-black/10 text-xs sm:text-sm font-bold text-slate-700 leading-relaxed"
                    style={{ backgroundColor: page.bgColor }}
                  >
                    {page.content}
                  </div>

                  {/* SVG Illustration */}
                  <div className="p-2 sm:p-3 bg-white border-2 border-dashed rounded-2xl flex flex-col items-center" style={{ borderColor: page.color + '55' }}>
                    <span className="text-[8px] font-black uppercase mb-1 flex items-center gap-1" style={{ color: page.color }}>
                      <Lightbulb size={9} /> Ilustrasi Konsep
                    </span>
                    <PageIllustration svgType={page.svgType} color={page.color} />
                  </div>

                  {/* Key Points */}
                  <div className="rounded-2xl border-2 border-black/10 p-3 sm:p-4 space-y-2" style={{ backgroundColor: page.bgColor }}>
                    <h4 className="text-[9px] sm:text-[10px] font-black text-slate-700 uppercase flex items-center gap-1.5">
                      <BookOpen size={12} style={{ color: page.color }} /> Poin Penting
                    </h4>
                    {page.keyPoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: page.color }} />
                        <p className="text-[11px] sm:text-xs font-bold text-slate-700 leading-relaxed">{pt}</p>
                      </div>
                    ))}
                  </div>

                  {/* Example */}
                  <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-3 sm:p-4">
                    <h4 className="text-[9px] sm:text-[10px] font-black text-amber-800 uppercase mb-2 flex items-center gap-1.5">
                      📝 Contoh Soal & Penyelesaian
                    </h4>
                    <p className="text-[11px] sm:text-xs font-bold text-slate-700 leading-relaxed mb-2">
                      {page.example.soal}
                    </p>
                    <div className="bg-white rounded-xl border-2 border-amber-200 p-2.5 sm:p-3 font-mono text-[11px] sm:text-xs text-slate-800 font-bold whitespace-pre-line leading-relaxed">
                      {page.example.penyelesaian}
                    </div>
                  </div>

                  {/* Raka hint */}
                  <div className="rounded-2xl bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-amber-300 p-3 sm:p-4 flex gap-2.5 sm:gap-3 items-start">
                    <span className="text-xl sm:text-2xl shrink-0">🐦</span>
                    <div className="min-w-0 flex-1">
                      <span className="text-[8px] sm:text-[9px] font-black uppercase text-amber-700 block mb-0.5">Pesan Raka!</span>
                      <p className="text-[11px] sm:text-xs font-bold text-amber-900 italic leading-relaxed break-words">{page.rakaHint}</p>
                    </div>
                  </div>

                  {/* Spacer for scroll */}
                  <div className="h-2" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer navigation */}
            <div className="px-3 sm:px-5 py-2.5 sm:py-3 border-t-2 border-black/10 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={goPrev}
                disabled={currentPage === 0}
                className="flex items-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-2 border-black/20 font-black text-[10px] sm:text-xs text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} /> Sebelumnya
              </button>

              <span className="text-[9px] sm:text-[10px] font-black text-slate-400">
                {currentPage + 1} / {totalPages}
              </span>

              {currentPage < totalPages - 1 ? (
                <button
                  onClick={goNext}
                  className="flex items-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-2 border-black font-black text-[10px] sm:text-xs text-white transition-all cursor-pointer shadow-[2px_2px_0px_#000] active:translate-y-[1px] active:shadow-none"
                  style={{ backgroundColor: page.color }}
                >
                  Lanjut <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    onClose();
                    onStartExpedition && onStartExpedition();
                  }}
                  className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border-2 border-black font-black text-[10px] sm:text-xs text-white bg-green-500 transition-all cursor-pointer shadow-[2px_2px_0px_#000] active:translate-y-[1px] active:shadow-none animate-pulse"
                >
                  🚀 Mulai Ekspedisi!
                </button>
              )}
            </div>
          </>
        )}
      </motion.div>
    </>
  );
};

export default AlgebraBookModal;
