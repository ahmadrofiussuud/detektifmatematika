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
const PageIllustration = ({ chapterId, svgType, color }) => {
  // If chapterId is c5-2 (KPK dan FPB)
  if (chapterId === 'c5-2') {
    switch (svgType) {
      case 'intro': // Kelipatan frog jumps
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <defs>
              <marker id="arrow-c5-2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={color} />
              </marker>
            </defs>
            <text x="140" y="20" fontSize="10" fontWeight="bold" fill="#475569" textAnchor="middle">Kelipatan 3 (Loncat +3)</text>
            <g transform="translate(15, 30)">
              {[3, 6, 9, 12, 15].map((val, idx) => (
                <g key={idx} transform={`translate(${idx * 50}, 0)`}>
                  <circle cx="20" cy="30" r="14" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
                  <text x="20" y="34" fontSize="11" fontWeight="black" fill="#c2410c" textAnchor="middle">{val}</text>
                  {idx < 4 && (
                    <path d="M 32,20 Q 45,5 58,20" fill="none" stroke="#c2410c" strokeWidth="1.5" markerEnd="url(#arrow-c5-2)" />
                  )}
                </g>
              ))}
            </g>
          </svg>
        );
      case 'variable': // Factors of 12
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="50" y="15" width="180" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
            <text x="140" y="34" fontSize="12" fontWeight="black" fill="#1e293b" textAnchor="middle">Faktor dari 12:</text>
            <line x1="80" y1="42" x2="200" y2="42" stroke="black" strokeWidth="1" />
            <text x="100" y="60" fontSize="11" fontWeight="bold" fill="#475569">1 × 12 = 12</text>
            <text x="100" y="75" fontSize="11" fontWeight="bold" fill="#475569">2 × 6 = 12</text>
            <text x="100" y="90" fontSize="11" fontWeight="bold" fill="#475569">3 × 4 = 12</text>
          </svg>
        );
      case 'equation': // Prime numbers cloud
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="20" y="10" width="240" height="90" rx="12" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2" />
            <text x="140" y="30" fontSize="11" fontWeight="black" fill="#1e3a8a" textAnchor="middle">Bilangan Prima (Hanya 2 Faktor):</text>
            <g transform="translate(30, 45)">
              {[2, 3, 5, 7, 11, 13].map((val, idx) => (
                <g key={idx} transform={`translate(${idx * 37}, 0)`}>
                  <rect x="0" y="0" width="30" height="30" rx="8" fill="white" stroke="black" strokeWidth="1.5" />
                  <text x="15" y="20" fontSize="12" fontWeight="black" fill="#2563eb" textAnchor="middle">{val}</text>
                </g>
              ))}
            </g>
            <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#60a5fa" textAnchor="middle">Hanya bisa dibagi 1 dan angka itu sendiri</text>
          </svg>
        );
      case 'addition': // Factor Tree for 12
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            {/* Tree nodes */}
            <circle cx="140" cy="22" r="14" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
            <text x="140" y="26" fontSize="12" fontWeight="black" textAnchor="middle">12</text>
            
            <line x1="130" y1="34" x2="105" y2="52" stroke="black" strokeWidth="1.5" />
            <circle cx="95" cy="62" r="14" fill="#dcfce7" stroke="black" strokeWidth="1.5" />
            <text x="95" y="66" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
            
            <line x1="150" y1="34" x2="175" y2="52" stroke="black" strokeWidth="1.5" />
            <circle cx="185" cy="62" r="14" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
            <text x="185" y="66" fontSize="12" fontWeight="black" textAnchor="middle">6</text>
            
            <line x1="175" y1="74" x2="155" y2="90" stroke="black" strokeWidth="1.5" />
            <circle cx="145" cy="98" r="10" fill="#dcfce7" stroke="black" strokeWidth="1.2" />
            <text x="145" y="101" fontSize="9" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
            
            <line x1="195" y1="74" x2="215" y2="90" stroke="black" strokeWidth="1.5" />
            <circle cx="225" cy="98" r="10" fill="#dcfce7" stroke="black" strokeWidth="1.2" />
            <text x="225" y="101" fontSize="9" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
          </svg>
        );
      case 'subtraction': // Prime factorization formula
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="30" y="20" width="220" height="70" rx="10" fill="#fcf6ff" stroke="#f3e8ff" strokeWidth="2" />
            <text x="140" y="42" fontSize="12" fontWeight="bold" fill="#6b21a8" textAnchor="middle">Faktorisasi Prima dari 12:</text>
            <text x="140" y="70" fontSize="22" fontWeight="black" fill={color} textAnchor="middle">2² × 3</text>
          </svg>
        );
      case 'multiplication': // KPK Listing comparison
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <text x="30" y="30" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 4:</text>
            <text x="100" y="30" fontSize="10" fontWeight="black" fill="#4b5563">4, 8, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 16, 20...</text>
            <text x="30" y="55" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 6:</text>
            <text x="100" y="55" fontSize="10" fontWeight="black" fill="#4b5563">6, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 18, 24, 30...</text>
            <rect x="20" y="72" width="240" height="26" rx="6" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
            <text x="140" y="88" fontSize="10" fontWeight="black" fill="#c2410c" textAnchor="middle">KPK (Terkecil & Sama) = 12 ⏰</text>
          </svg>
        );
      case 'division': // Sengkedan division table
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="60" y="10" width="160" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
            {/* Vertical divider */}
            <line x1="110" y1="10" x2="110" y2="100" stroke="black" strokeWidth="1.5" />
            <line x1="165" y1="10" x2="165" y2="100" stroke="black" strokeWidth="1.5" />
            {/* Horizontal rows */}
            <line x1="60" y1="32" x2="220" y2="32" stroke="black" strokeWidth="1.5" />
            <line x1="60" y1="55" x2="220" y2="55" stroke="black" strokeWidth="1" strokeDasharray="2" />
            <line x1="60" y1="78" x2="220" y2="78" stroke="black" strokeWidth="1" strokeDasharray="2" />
            {/* Titles */}
            <text x="85" y="24" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">Bagi</text>
            <text x="137.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">12</text>
            <text x="192.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">18</text>
            {/* Row 1 */}
            <text x="85" y="47" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
            <text x="137.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">6</text>
            <text x="192.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">9</text>
            {/* Row 2 */}
            <text x="85" y="70" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
            <text x="137.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">2</text>
            <text x="192.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">3</text>
            {/* Row 3 */}
            <text x="85" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">Hasil</text>
            <text x="137.5" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">1</text>
            <text x="192.5" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">1</text>
          </svg>
        );
      case 'two_step': // FPB listing
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <text x="30" y="30" fontSize="10" fontWeight="bold" fill="#374151">Faktor 12:</text>
            <text x="100" y="30" fontSize="10" fontWeight="black" fill="#4b5563">1, 2, 3, 4, <tspan fill="#16a34a" fontWeight="black">6</tspan>, 12</text>
            <text x="30" y="55" fontSize="10" fontWeight="bold" fill="#374151">Faktor 18:</text>
            <text x="100" y="55" fontSize="10" fontWeight="black" fill="#4b5563">1, 2, 3, <tspan fill="#16a34a" fontWeight="black">6</tspan>, 9, 18</text>
            <rect x="20" y="72" width="240" height="26" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
            <text x="140" y="88" fontSize="10" fontWeight="black" fill="#166534" textAnchor="middle">FPB (Terbesar & Sama) = 6 ⚖️</text>
          </svg>
        );
      case 'word_problem': // Division of items in bags
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            {/* Basket 1 */}
            <rect x="40" y="25" width="80" height="55" rx="8" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
            <rect x="40" y="25" width="80" height="12" rx="4" fill="#fde047" stroke="black" strokeWidth="1.5" />
            <text x="80" y="52" fontSize="16" textAnchor="middle">🍎🍎</text>
            <text x="80" y="70" fontSize="9" fontWeight="black" fill="#713f12" textAnchor="middle">Keranjang 1</text>
            
            {/* Basket 2 */}
            <rect x="160" y="25" width="80" height="55" rx="8" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
            <rect x="160" y="25" width="80" height="12" rx="4" fill="#fde047" stroke="black" strokeWidth="1.5" />
            <text x="200" y="52" fontSize="16" textAnchor="middle">🍎🍎</text>
            <text x="200" y="70" fontSize="9" fontWeight="black" fill="#713f12" textAnchor="middle">Keranjang 2</text>
            <text x="140" y="98" fontSize="10" fontWeight="black" fill="#166534" textAnchor="middle">Jumlah apel dibagi rata!</text>
          </svg>
        );
      case 'summary': // FPB vs KPK summary table
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="15" y="10" width="250" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
            <line x1="140" y1="10" x2="140" y2="100" stroke="black" strokeWidth="1.5" />
            <line x1="15" y1="35" x2="265" y2="35" stroke="black" strokeWidth="1.5" />
            {/* Column Titles */}
            <text x="77.5" y="26" fontSize="11" fontWeight="black" fill="#c2410c" textAnchor="middle">KPK ⏰</text>
            <text x="202.5" y="26" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">FPB ⚖️</text>
            {/* KPK rows */}
            <text x="77.5" y="52" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Pangkat Terbesar</text>
            <text x="77.5" y="68" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Semua Faktor</text>
            <text x="77.5" y="85" fontSize="9" fontWeight="black" fill="#1e293b" textAnchor="middle">Soal Waktu/Jadwal</text>
            {/* FPB rows */}
            <text x="202.5" y="52" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Pangkat Terkecil</text>
            <text x="202.5" y="68" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Faktor Kembar Saja</text>
            <text x="202.5" y="85" fontSize="9" fontWeight="black" fill="#1e293b" textAnchor="middle">Soal Membagi Rata</text>
          </svg>
        );
      default:
        return null;
    }
  }

  // If chapterId is c5-3 (Operasi Hitung Pecahan)
  if (chapterId === 'c5-3') {
    switch (svgType) {
      case 'intro': // Circle split 8, 3 shaded
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <circle cx="140" cy="55" r="40" fill="none" stroke="black" strokeWidth="2" />
            {/* Shaded slices */}
            <path d="M 140,55 L 140,15 A 40,40 0 0,1 180,55 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
            <path d="M 140,55 L 180,55 A 40,40 0 0,1 140,95 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
            <path d="M 140,55 L 140,95 A 40,40 0 0,1 100,55 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
            
            {/* Other lines to split circle into 8 */}
            <line x1="100" y1="55" x2="180" y2="55" stroke="black" strokeWidth="1.5" />
            <line x1="140" y1="15" x2="140" y2="95" stroke="black" strokeWidth="1.5" />
            <line x1="111.7" y1="26.7" x2="168.3" y2="83.3" stroke="black" strokeWidth="1.5" />
            <line x1="111.7" y1="83.3" x2="168.3" y2="26.7" stroke="black" strokeWidth="1.5" />
            
            <text x="60" y="60" fontSize="16" fontWeight="black" fill={color} textAnchor="middle">3/8</text>
            <text x="220" y="52" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">3 Bagian Dimakan</text>
            <text x="220" y="66" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">dari 8 Potongan Utuh</text>
          </svg>
        );
      case 'variable': // Same denominator addition
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            {/* 2/7 block */}
            <g transform="translate(20, 20)">
              <rect x="0" y="0" width="70" height="20" rx="4" fill="white" stroke="black" strokeWidth="1.5" />
              <rect x="0" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
              <rect x="20" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
              <text x="35" y="35" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">2/7</text>
            </g>
            <text x="105" y="35" fontSize="16" fontWeight="black">+</text>
            {/* 3/7 block */}
            <g transform="translate(120, 20)">
              <rect x="0" y="0" width="70" height="20" rx="4" fill="white" stroke="black" strokeWidth="1.5" />
              <rect x="0" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
              <rect x="20" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
              <rect x="40" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
              <text x="35" y="35" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">3/7</text>
            </g>
            <text x="205" y="35" fontSize="16" fontWeight="black">=</text>
            {/* 5/7 block */}
            <g transform="translate(220, 20)">
              <rect x="0" y="0" width="50" height="20" rx="4" fill="white" stroke="black" strokeWidth="1.5" />
              <rect x="0" y="0" width="10" height="20" rx="2" fill="#bfdbfe" stroke="black" strokeWidth="1.2" />
              <rect x="10" y="0" width="10" height="20" rx="2" fill="#bfdbfe" stroke="black" strokeWidth="1.2" />
              <rect x="20" y="0" width="10" height="20" rx="2" fill="#bfdbfe" stroke="black" strokeWidth="1.2" />
              <rect x="30" y="0" width="10" height="20" rx="2" fill="#bfdbfe" stroke="black" strokeWidth="1.2" />
              <rect x="40" y="0" width="10" height="20" rx="2" fill="#bfdbfe" stroke="black" strokeWidth="1.2" />
              <text x="25" y="35" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">5/7</text>
            </g>
            <text x="140" y="85" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">2/7 + 3/7 = (2+3)/7 = 5/7 ✅</text>
          </svg>
        );
      case 'equation': // Mixed fraction conversion
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="40" y="15" width="200" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
            <text x="140" y="42" fontSize="14" fontWeight="black" fill="#1e293b" textAnchor="middle">Pecahan Campuran:</text>
            <text x="140" y="75" fontSize="22" fontWeight="black" fill={color} textAnchor="middle">5/2 = 2 ½</text>
          </svg>
        );
      case 'addition': // Different denominators addition
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <text x="140" y="24" fontSize="13" fontWeight="black" textAnchor="middle">1/2 + 1/3</text>
            <text x="140" y="52" fontSize="11" fontWeight="bold" fill="#6b21a8" textAnchor="middle">Samakan Penyebut (KPK dari 2 & 3 adalah 6):</text>
            <text x="140" y="76" fontSize="13" fontWeight="black" fill="#9333ea" textAnchor="middle">3/6 + 2/6 = 5/6</text>
            <text x="140" y="98" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 5/6 ✅</text>
          </svg>
        );
      case 'subtraction': // Fraction subtraction
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <text x="140" y="24" fontSize="13" fontWeight="black" textAnchor="middle">3/4 – 1/2</text>
            <text x="140" y="52" fontSize="11" fontWeight="bold" fill="#0369a1" textAnchor="middle">Samakan Penyebut (KPK 4 & 2 adalah 4):</text>
            <text x="140" y="76" fontSize="13" fontWeight="black" fill="#0284c7" textAnchor="middle">3/4 – 2/4 = 1/4</text>
            <text x="140" y="98" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 1/4 ✅</text>
          </svg>
        );
      case 'multiplication': // Fraction multiplication
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="30" y="15" width="220" height="80" rx="8" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="2" />
            <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#0d9488" textAnchor="middle">Atas × Atas, Bawah × Bawah:</text>
            <text x="140" y="65" fontSize="18" fontWeight="black" fill={color} textAnchor="middle">2/3 × 4/5 = 8/15</text>
            <text x="140" y="85" fontSize="9" fontWeight="bold" fill="#0d9488" textAnchor="middle">Tidak perlu menyamakan penyebut!</text>
          </svg>
        );
      case 'division': // Fraction division flip rule
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <text x="140" y="26" fontSize="14" fontWeight="black" textAnchor="middle">2/3 ÷ 3/5</text>
            <text x="140" y="52" fontSize="11" fontWeight="bold" fill="#be185d" textAnchor="middle">Ubah Tanda Bagi & Balik Pecahan Kedua:</text>
            <text x="140" y="80" fontSize="18" fontWeight="black" fill="#db2777" textAnchor="middle">2/3 × 5/3 = 10/9</text>
            <text x="140" y="98" fontSize="9" fontWeight="black" fill="#be185d" textAnchor="middle">Hasil = 1 1/9</text>
          </svg>
        );
      case 'two_step': // Division word problem visual
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            {/* Juice bottle to 4 glasses */}
            <rect x="50" y="20" width="30" height="60" rx="5" fill="#fef08a" stroke="black" strokeWidth="1.5" />
            <rect x="58" y="10" width="14" height="10" rx="2" fill="#fef08a" stroke="black" strokeWidth="1.5" />
            <text x="65" y="55" fontSize="11" fontWeight="black" fill="#a16207" textAnchor="middle">1/2 L</text>
            
            <text x="110" y="55" fontSize="22" fontWeight="black">÷ 4 =</text>
            
            {/* Glasses */}
            {[160, 185, 210, 235].map((cx, idx) => (
              <g key={idx} transform={`translate(${cx}, 35)`}>
                <polygon points="0,0 20,0 16,30 4,30" fill="#fef9c3" stroke="black" strokeWidth="1" />
                <text x="10" y="42" fontSize="8" fontWeight="bold" fill="#a16207" textAnchor="middle">1/8 L</text>
              </g>
            ))}
          </svg>
        );
      case 'word_problem': // Fractions calculation
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="30" y="20" width="220" height="70" rx="10" fill="#fffbeb" stroke="#fde047" strokeWidth="2" />
            <text x="140" y="45" fontSize="11" fontWeight="bold" fill="#a16207" textAnchor="middle">Beras Raka: 1 ½ kg. Memasak: ¼ kg.</text>
            <text x="140" y="70" fontSize="14" fontWeight="black" fill={color} textAnchor="middle">Sisa = 1 ½ – ¼ = 1 ²/4 – ¼ = 1 ¼ kg ✅</text>
          </svg>
        );
      case 'summary': // Fractions cheat sheet
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="15" y="10" width="250" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
            <line x1="140" y1="10" x2="140" y2="100" stroke="black" strokeWidth="1.5" />
            <line x1="15" y1="55" x2="265" y2="55" stroke="black" strokeWidth="1.5" />
            {/* Column Titles */}
            <text x="77.5" y="28" fontSize="10" fontWeight="black" fill="#0d9488" textAnchor="middle">➕ / ➖ Samakan Penyebut</text>
            <text x="77.5" y="45" fontSize="8" fontWeight="bold" fill="#64748b" textAnchor="middle">KPK dari Bawah</text>
            
            <text x="202.5" y="28" fontSize="10" fontWeight="black" fill="#b91c1c" textAnchor="middle">✖️ Kali Lurus Saja</text>
            <text x="202.5" y="45" fontSize="8" fontWeight="bold" fill="#64748b" textAnchor="middle">Atas × Atas, Bawah × Bawah</text>
            
            <text x="77.5" y="73" fontSize="10" fontWeight="black" fill="#4f46e5" textAnchor="middle">➗ Balik & Kalikan</text>
            <text x="77.5" y="90" fontSize="8" fontWeight="bold" fill="#64748b" textAnchor="middle">a/b ÷ c/d = a/b × d/c</text>
            
            <text x="202.5" y="73" fontSize="10" fontWeight="black" fill="#1e293b" textAnchor="middle">🍰 Hasil Sederhana</text>
            <text x="202.5" y="90" fontSize="8" fontWeight="bold" fill="#64748b" textAnchor="middle">Bagi Pembilang & Penyebut</text>
          </svg>
        );
      default:
        return null;
    }
  }

  // DEFAULT: If chapterId is c5-1 (Bilangan Cacah s.d. 100.000)
  switch (svgType) {
    case 'intro': // Welcome to Desa Padi, showing big number 85.420
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Billboard */}
          <rect x="40" y="25" width="200" height="50" rx="8" fill="#e8eaf6" stroke="black" strokeWidth="2.5" />
          <rect x="40" y="25" width="200" height="15" rx="4" fill="#3f51b5" stroke="black" strokeWidth="2" />
          <text x="140" y="36" fontSize="9" fontWeight="black" fill="white" textAnchor="middle">NILAI BILANGAN</text>
          <text x="140" y="65" fontSize="22" fontWeight="black" fill="#1a237e" textAnchor="middle">85.420</text>
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Dibaca: Delapan puluh lima ribu empat ratus dua puluh</text>
        </svg>
      );

    case 'variable': // Place value blocks
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {['PR', 'R', 'Ra', 'P', 'S'].map((val, idx) => (
            <g key={idx} transform={`translate(${idx * 52 + 12}, 25)`}>
              <rect x="0" y="0" width="46" height="46" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <rect x="0" y="0" width="46" height="12" rx="4" fill="#22c55e" stroke="black" strokeWidth="1.5" />
              <text x="23" y="9" fontSize="8" fontWeight="black" fill="white" textAnchor="middle">{val}</text>
              <text x="23" y="32" fontSize="16" fontWeight="black" fill="#166534" textAnchor="middle">
                {idx === 0 ? '8' : idx === 1 ? '5' : idx === 2 ? '4' : idx === 3 ? '2' : '0'}
              </text>
            </g>
          ))}
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#64748b" textAnchor="middle">PR: Puluh Ribu, R: Ribu, Ra: Ratus, P: Puluh, S: Satuan</text>
        </svg>
      );

    case 'equation': // Place value chart detail
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="30" y="15" width="220" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="140" y="38" fontSize="11" fontWeight="black" fill="#1e293b" textAnchor="middle">Uraian Nilai Tempat 85.420:</text>
          <line x1="50" y1="46" x2="230" y2="46" stroke="black" strokeWidth="1" />
          <text x="50" y="65" fontSize="10" fontWeight="bold" fill="#475569">8 Puluh Ribuan = 80.000</text>
          <text x="50" y="82" fontSize="10" fontWeight="bold" fill="#475569">5 Ribuan = 5.000</text>
          <text x="170" y="65" fontSize="10" fontWeight="bold" fill="#475569">4 Ratusan = 400</text>
          <text x="170" y="82" fontSize="10" fontWeight="bold" fill="#475569">2 Puluhan = 20</text>
        </svg>
      );

    case 'addition': // Comparison scale 75.200 > 75.100
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <path d="M 120,95 L 140,65 L 160,95 Z" fill="#94a3b8" stroke="black" strokeWidth="2" />
          <line x1="140" y1="95" x2="140" y2="65" stroke="black" strokeWidth="3" />
          <line x1="50" y1="65" x2="230" y2="65" stroke="black" strokeWidth="4" strokeLinecap="round" />
          
          <line x1="75" y1="65" x2="75" y2="45" stroke="black" strokeWidth="2" />
          <rect x="45" y="20" width="60" height="25" rx="6" fill="#dcfce7" stroke="black" strokeWidth="2" />
          <text x="75" y="37" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">75.200</text>
          
          <line x1="205" y1="65" x2="205" y2="45" stroke="black" strokeWidth="2" />
          <rect x="175" y="20" width="60" height="25" rx="6" fill="#fee2e2" stroke="black" strokeWidth="2" />
          <text x="205" y="37" fontSize="11" fontWeight="black" fill="#991b1b" textAnchor="middle">75.100</text>
          
          <text x="140" y="42" fontSize="20" fontWeight="black" fill={color} textAnchor="middle">&gt;</text>
        </svg>
      );

    case 'subtraction': // Number line
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <line x1="20" y1="60" x2="260" y2="60" stroke="black" strokeWidth="2" strokeLinecap="round" />
          <path d="M 255,55 L 265,60 L 255,65 Z" fill="black" stroke="black" />
          
          {[30, 85, 140, 195, 250].map((cx, idx) => (
            <g key={idx}>
              <line x1={cx} y1="55" x2={cx} y2="65" stroke="black" strokeWidth="2" />
              <text x={cx} y="80" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">
                {idx * 20 + 10}.000
              </text>
            </g>
          ))}
          <text x="140" y="25" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">Garis Bilangan Puluh Ribuan</text>
        </svg>
      );

    case 'multiplication': // Addition bersusun
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="70" y="15" width="140" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="150" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">45.200</text>
          <text x="150" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">38.400</text>
          <text x="170" y="58" fontSize="14" fontWeight="black">+</text>
          <line x1="85" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
          <text x="150" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#166534" textAnchor="end">83.600</text>
        </svg>
      );

    case 'division': // Subtraction bersusun
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="70" y="15" width="140" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="150" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">75.000</text>
          <text x="150" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">28.500</text>
          <text x="170" y="58" fontSize="14" fontWeight="black">-</text>
          <line x1="85" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
          <text x="150" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#991b1b" textAnchor="end">46.500</text>
        </svg>
      );

    case 'two_step': // Porogapit division
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {/* Porogapit symbol and numbers */}
          <text x="65" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">8</text>
          <path d="M 85,38 L 95,38 L 95,70" fill="none" stroke="black" strokeWidth="2" />
          <line x1="95" y1="38" x2="175" y2="38" stroke="black" strokeWidth="2" />
          <text x="105" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">72.000</text>
          {/* Answer on top */}
          <text x="105" y="30" fontSize="16" fontWeight="black" fill="#166534" fontFamily="monospace">9.000</text>
        </svg>
      );

    case 'word_problem': // Calculating cangkul prices
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="#fde047" strokeWidth="2" />
          <text x="45" y="42" fontSize="10" fontWeight="bold" fill="#713f12">Harga 3 cangkul:</text>
          <text x="155" y="42" fontSize="10" fontWeight="black" fill="#1e293b">3 × Rp25.000 = Rp75.000</text>
          
          <text x="45" y="65" fontSize="10" fontWeight="bold" fill="#713f12">Kembalian Uang:</text>
          <text x="155" y="65" fontSize="10" fontWeight="black" fill="#166534">Rp100.000 - Rp75.000 = Rp25.000</text>
          <text x="140" y="88" fontSize="9" fontWeight="bold" fill="#ca8a04" textAnchor="middle">💵 Dahulukan operasi perkalian!</text>
        </svg>
      );

    case 'summary': // Certificate of place values
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="10" fill="#f8fafc" stroke="black" strokeWidth="2" />
          <text x="140" y="36" fontSize="13" fontWeight="black" fill="#1e293b" textAnchor="middle">Rangkuman Bab 1 🏆</text>
          <text x="40" y="58" fontSize="9" fontWeight="bold" fill="#475569">⭐ Membaca & Menulis s.d 100.000</text>
          <text x="40" y="74" fontSize="9" fontWeight="bold" fill="#475569">⭐ Menguasai Nilai Tempat (PR, R, Ra, P, S)</text>
          <text x="40" y="90" fontSize="9" fontWeight="bold" fill="#475569">⭐ Mengerjakan Hitung Campuran (KABATAKU)</text>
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
                    <PageIllustration chapterId={chapterId} svgType={page.svgType} color={page.color} />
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
