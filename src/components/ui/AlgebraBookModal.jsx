import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, BookOpen, Lightbulb, CheckCircle } from 'lucide-react';
import { MATHEMATICS_BOOKS } from '../../data/algebraBook';
import { CLASS_4_BOOKS } from '../../data/class4Book';

/* ─── PERTEMUAN METADATA FOR SELECTION SCREEN ───────────────────────────── */
const PERTEMUAN_METADATA = {
  "c4-1": {
    "pertemuan-1": { title: "Membaca & Nilai Tempat", desc: "Membaca dan menulis bilangan ribuan, serta memahami nilai tempat dari satuan sampai ribuan.", icon: "🔢" },
    "pertemuan-2": { title: "Membandingkan & Pola", desc: "Menggunakan simbol >, <, =, mengurutkan angka ribuan, dan melengkapi deret pola bilangan.", icon: "⚖️" },
    "pertemuan-3": { title: "Perkalian & Pembagian", desc: "Perkalian dan pembagian bilangan cacah sampai 100 dengan trik dan visualisasi menarik.", icon: "✖️" },
    "pertemuan-4": { title: "Hitung Campuran & Uang", desc: "Aturan urutan pengerjaan KABATAKU, nilai rupiah, dan memecahkan soal cerita uang kembalian.", icon: "🪙" },
  },
  "c4-2": {
    "pertemuan-1": { title: "Pecahan Senilai", desc: "Konsep dasar pecahan senilai, menyederhanakan pecahan, dan pecahan campuran.", icon: "🍰" },
    "pertemuan-2": { title: "Bandingkan & Bentuk", desc: "Membandingkan pecahan berpenyebut beda, mengurutkan pecahan, dan mengubah bentuk pecahan.", icon: "⚖️" },
    "pertemuan-3": { title: "Tambah & Kurang", desc: "Operasi penjumlahan dan pengurangan pecahan dengan penyebut sama, serta soal cerita.", icon: "🍎" },
  },
  "c4-3": {
    "pertemuan-1": { title: "Mengenal Segi Banyak", desc: "Membedakan segi banyak beraturan (sisi/sudut sama) dan segi banyak tidak beraturan.", icon: "📐" },
    "pertemuan-2": { title: "Keliling Bangun Datar", desc: "Menghitung keliling persegi, persegi panjang, dan segitiga menggunakan sisi-sisinya.", icon: "📏" },
    "pertemuan-3": { title: "Luas Bangun Datar", desc: "Menghitung luas daerah persegi, persegi panjang, dan segitiga menggunakan rumus luas.", icon: "🟩" }
  },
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

const PageIllustration = ({ chapterId: initialChapterId, pertemuan: initialPertemuan, pageNum, svgType, color }) => {
  const isClass4 = initialChapterId.startsWith('c4-');
  
  let pertemuan = initialPertemuan;
  if (initialChapterId === 'c4-1') {
    if (initialPertemuan === 'pertemuan-4') {
      pertemuan = 'pertemuan-3'; // maps c4-1 pertemuan-4 to c5-1 pertemuan-3 illustrations
    }
  }
  
  const chapterId = initialChapterId === 'c4-1' ? 'c5-1' : initialChapterId === 'c4-2' ? 'c5-3' : initialChapterId === 'c4-3' ? 'c5-2' : initialChapterId;
  const markerArrowId = `arrow-${chapterId}-${pertemuan}-${pageNum}`;

  if (initialChapterId === 'c4-1' && initialPertemuan === 'pertemuan-3') {
    // Custom illustrations for Perkalian & Pembagian s.d. 100
    if (pageNum === 1) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#b45309" textAnchor="middle">Konsep Perkalian (Penjumlahan Berulang) ✖️</text>
          <g transform="translate(60, 42)">
            <rect x="0" y="0" width="40" height="30" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
            <text x="20" y="20" fontSize="12" textAnchor="middle">⭐⭐⭐⭐</text>
            <rect x="60" y="0" width="40" height="30" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
            <text x="80" y="20" fontSize="12" textAnchor="middle">⭐⭐⭐⭐</text>
            <rect x="120" y="0" width="40" height="30" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
            <text x="140" y="20" fontSize="12" textAnchor="middle">⭐⭐⭐⭐</text>
          </g>
          <text x="140" y="92" fontSize="10" fontWeight="bold" fill="#78350f" textAnchor="middle">3 Kelompok × 4 = 4 + 4 + 4 = 12</text>
        </svg>
      );
    } else if (pageNum === 2) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f0f9ff" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#0369a1" textAnchor="middle">Tabel Perkalian Dasar (Kunci Hitung Cepat) ⚡</text>
          <g transform="translate(40, 38)">
            <rect x="0" y="0" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="30" y="13" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">7 × 5 = 35</text>
            <rect x="70" y="0" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="100" y="13" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">8 × 6 = 48</text>
            <rect x="140" y="0" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="170" y="13" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">9 × 9 = 81</text>
            <rect x="0" y="25" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="30" y="38" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">6 × 4 = 24</text>
            <rect x="70" y="25" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="100" y="38" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">7 × 8 = 56</text>
            <rect x="140" y="25" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="170" y="38" fontSize="8" fontWeight="bold" fill="#0369a1" textAnchor="middle">9 × 6 = 54</text>
          </g>
        </svg>
      );
    } else if (pageNum === 3) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#be185d" textAnchor="middle">Sifat Komutatif (Pertukaran) ⚖️</text>
          <g transform="translate(30, 42)">
            <text x="40" y="20" fontSize="14" fontWeight="bold" fill="#be185d">3 × 8 = 24</text>
            <text x="110" y="20" fontSize="14" fontWeight="bold" fill="#475569">sama dengan</text>
            <text x="180" y="20" fontSize="14" fontWeight="bold" fill="#be185d">8 × 3 = 24</text>
          </g>
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#db2777" textAnchor="middle">Posisi dibalik, hasilnya tetap sama besar!</text>
        </svg>
      );
    } else if (pageNum === 4) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="70" y="15" width="140" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="140" y="42" fontSize="16" fontWeight="black" fontFamily="monospace" textAnchor="end">12</text>
          <text x="140" y="60" fontSize="16" fontWeight="black" fontFamily="monospace" textAnchor="end">4</text>
          <text x="155" y="60" fontSize="16" fontWeight="black">×</text>
          <line x1="85" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
          <text x="140" y="86" fontSize="16" fontWeight="black" fontFamily="monospace" fill="#166534" textAnchor="end">48</text>
        </svg>
      );
    } else if (pageNum === 5) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f5f3ff" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#6b21a8" textAnchor="middle">Trik Perkalian 10 & 100 🚀</text>
          <text x="60" y="55" fontSize="12" fontWeight="black" fill="#6b21a8">15 × 10 = 150</text>
          <text x="60" y="75" fontSize="12" fontWeight="black" fill="#6b21a8">15 × 100 = 1.500</text>
          <text x="150" y="65" fontSize="9" fontWeight="bold" fill="#7c3aed" textAnchor="start">Cukup tambahkan angka 0 di belakang!</text>
        </svg>
      );
    } else if (pageNum === 6) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">Konsep Pembagian (Pengurangan Berulang) ➗</text>
          <g transform="translate(45, 42)">
            <rect x="0" y="0" width="190" height="30" rx="4" fill="#dcfce7" stroke="#166534" strokeWidth="1.5" />
            <text x="95" y="20" fontSize="12" textAnchor="middle">🍊🍊🍊🍊 │ 🍊🍊🍊🍊 │ 🍊🍊🍊🍊</text>
          </g>
          <text x="140" y="92" fontSize="10" fontWeight="bold" fill="#14532d" textAnchor="middle">12 Jeruk dibagi ke 3 piring = 4 jeruk per piring (12 ÷ 3 = 4)</text>
        </svg>
      );
    } else if (pageNum === 7) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">Pembagian Habis Dibagi (Sisa 0) 🍰</text>
          <text x="140" y="55" fontSize="14" fontWeight="bold" fill="#15803d" textAnchor="middle">24 ÷ 6 = 4</text>
          <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#166534" textAnchor="middle">Dikurangi 6 sebanyak 4 kali pas menyentuh angka 0!</text>
        </svg>
      );
    } else if (pageNum === 8) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#c2410c" textAnchor="middle">Pembagian Bersisa (Ada Sisa) 🍎</text>
          <text x="140" y="55" fontSize="14" fontWeight="bold" fill="#c2410c" textAnchor="middle">22 ÷ 5 = 4 sisa 2</text>
          <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#ea580c" textAnchor="middle">Karena 5 × 4 = 20, dan masih tersisa 2 buah apel!</text>
        </svg>
      );
    } else if (pageNum === 9) {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
          <text x="140" y="28" fontSize="11" fontWeight="black" fill="#991b1b" textAnchor="middle">Hubungan Perkalian & Pembagian 🔄</text>
          <g transform="translate(40, 42)">
            <text x="30" y="20" fontSize="12" fontWeight="bold" fill="#991b1b" textAnchor="middle">7 × 8 = 56</text>
            <text x="100" y="20" fontSize="12" fontWeight="bold" fill="#991b1b" textAnchor="middle">56 ÷ 8 = 7</text>
          </g>
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#b91c1c" textAnchor="middle">Pembagian adalah kebalikan dari perkalian!</text>
        </svg>
      );
    } else {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
          <text x="140" y="32" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">Rangkuman Kasus Distribusi 📦</text>
          <text x="40" y="55" fontSize="8" fontWeight="bold" fill="#475569">⭐ Perkalian: Menghitung gabungan kelompok barang</text>
          <text x="40" y="70" fontSize="8" fontWeight="bold" fill="#475569">⭐ Pembagian: Membagi rata barang secara adil</text>
          <text x="40" y="85" fontSize="8" fontWeight="bold" fill="#475569">⭐ Sisa: Menemukan kelebihan logistik yang tertinggal</text>
        </svg>
      );
    }
  }

  if (initialChapterId === 'c4-1' && initialPertemuan === 'pertemuan-4') {
    // Show money and mixed operation dynamic overlays for Class 4!
    // Since it calls chapterId === c5-1, let's map these cases dynamically below by setting isClass4 = true
  }

  if (initialChapterId === 'c4-3') {
    if (pertemuan === 'pertemuan-1') {
      if (pageNum <= 5) {
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="20" y="10" width="240" height="90" rx="8" fill="#f5f3ff" stroke="black" strokeWidth="1.5" />
            <text x="140" y="28" fontSize="11" fontWeight="black" fill="#6b21a8" textAnchor="middle">Segi Banyak Beraturan ⭐</text>
            <polygon points="140,35 160,50 160,75 140,90 120,75 120,50" fill="#d8b4fe" stroke="#6b21a8" strokeWidth="2" />
            <text x="140" y="67" fontSize="8" fontWeight="bold" fill="#581c87" textAnchor="middle">Hexagon</text>
          </svg>
        );
      } else {
        return (
          <svg viewBox="0 0 280 110" className="w-full h-auto">
            <rect x="20" y="10" width="240" height="90" rx="8" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
            <text x="140" y="28" fontSize="11" fontWeight="black" fill="#c2410c" textAnchor="middle">Segi Banyak Tidak Beraturan 📐</text>
            <polygon points="110,45 170,45 190,85 90,85" fill="#ffedd5" stroke="#ea580c" strokeWidth="2" />
            <text x="140" y="70" fontSize="8" fontWeight="bold" fill="#7c2d12" textAnchor="middle">Trapesium</text>
          </svg>
        );
      }
    }
    
    if (pertemuan === 'pertemuan-2') {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
          <text x="140" y="26" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">Keliling Persegi Panjang 📏</text>
          <rect x="100" y="38" width="80" height="40" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <text x="140" y="34" fontSize="8" fontWeight="black" fill="#1e3a8a" textAnchor="middle">panjang = 10 cm</text>
          <text x="188" y="62" fontSize="8" fontWeight="black" fill="#1e3a8a">lebar = 5 cm</text>
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#1d4ed8" textAnchor="middle">Keliling = 2 × (10 + 5) = 30 cm</text>
        </svg>
      );
    }
    
    if (pertemuan === 'pertemuan-3') {
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
          <text x="140" y="26" fontSize="10" fontWeight="black" fill="#166534" textAnchor="middle">Luas Segitiga 🔺</text>
          <polygon points="140,38 180,78 100,78" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <line x1="140" y1="38" x2="140" y2="78" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3" />
          <text x="140" y="88" fontSize="8" fontWeight="black" fill="#14532d" textAnchor="middle">alas = 8 cm, tinggi = 6 cm</text>
          <text x="140" y="98" fontSize="9" fontWeight="bold" fill="#15803d" textAnchor="middle">Luas = 1/2 × 8 × 6 = 24 cm²</text>
        </svg>
      );
    }
  }

  // ==========================================
  // BAB 1: BILANGAN CACAH S.D. 100.000 (c5-1)
  // ==========================================
  if (chapterId === 'c5-1') {
    if (pertemuan === 'pertemuan-1') {
      // Pertemuan 1: Membaca & Nilai Tempat
      // Pertemuan 1: Membaca & Nilai Tempat
      switch (pageNum) {
        case 1: // Selamat Datang
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="20" width="220" height="70" rx="10" fill="#e8eaf6" stroke="black" strokeWidth="2" />
              <rect x="30" y="20" width="220" height="15" rx="4" fill="#3f51b5" stroke="black" strokeWidth="2" />
              <text x="140" y="31" fontSize="8" fontWeight="black" fill="white" textAnchor="middle">DESA PADI</text>
              <text x="140" y="62" fontSize="20" fontWeight="black" fill="#1a237e" textAnchor="middle">{isClass4 ? "8.542 kg Padi 🌾" : "85.420 kg Padi 🌾"}</text>
              <text x="140" y="82" fontSize="8" fontWeight="bold" fill="#475569" textAnchor="middle">{isClass4 ? "Selamat Datang di Dunia Bilangan s.d 10.000!" : "Selamat Datang di Dunia Angka Besar!"}</text>
            </svg>
          );
        case 2: // Pemisah Ribuan (Titik)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="15" width="200" height="80" rx="8" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="35" fontSize="14" fontWeight="black" fill="#b45309" textAnchor="middle">Pola Titik Ribuan:</text>
              <text x="140" y="65" fontSize="22" fontWeight="black" fill="#78350f" textAnchor="middle">
                {isClass4 ? <>8<tspan fill="#e11d48" fontSize="26">.</tspan>542</> : <>85<tspan fill="#e11d48" fontSize="26">.</tspan>420</>}
              </text>
              <text x="140" y="85" fontSize="8" fontWeight="bold" fill="#ca8a04" textAnchor="middle">Titik memisahkan kelas Ribuan dengan Ratusan</text>
            </svg>
          );
        case 3: // Membaca Puluh Ribuan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="20" width="220" height="70" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="11" fontWeight="bold" fill="#166534" textAnchor="middle">Membaca Bilangan:</text>
              <text x="140" y="65" fontSize="15" fontWeight="black" fill="#14532d" textAnchor="middle">{isClass4 ? "9.350" : "93.500"}</text>
              <text x="140" y="82" fontSize="9" fontWeight="bold" fill="#15803d" textAnchor="middle">{isClass4 ? '"Sembilan ribu tiga ratus lima puluh"' : '"Sembilan puluh tiga ribu lima ratus"'}</text>
            </svg>
          );
        case 4: // Menulis Bilangan besar
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#faf5ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="35" fontSize="9" fontWeight="bold" fill="#6b21a8" textAnchor="middle">{isClass4 ? "Tulis 'enam ribu dua ratus delapan puluh':" : "Tulis 'enam puluh dua ribu delapan ratus':"}</text>
              <path d="M 50,50 L 230,50" stroke="#a855f7" strokeWidth="2" strokeDasharray="3" />
              <text x="140" y="75" fontSize="22" fontWeight="black" fill="#581c87" textAnchor="middle">{isClass4 ? "6.280" : "62.800"}</text>
            </svg>
          );
        case 5: // Konsep Nilai Tempat
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="20" width="240" height="70" rx="8" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="12" fontWeight="black" fill="#1e3a8a" textAnchor="middle">Apartemen Nilai Tempat</text>
              <text x="140" y="60" fontSize="10" fontWeight="bold" fill="#2563eb" textAnchor="middle">Satuan → Puluhan → Ratusan → Ribuan → Puluh Ribuan</text>
              <text x="140" y="78" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Semakin ke kiri nilainya ×10 kali lipat!</text>
            </svg>
          );
        case 6: // Satuan dan Puluhan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              {/* Ones cube and Tens rod */}
              <g transform="translate(60, 25)">
                <rect x="0" y="10" width="40" height="40" rx="4" fill="#fee2e2" stroke="black" strokeWidth="1.5" />
                <text x="20" y="34" fontSize="16" textAnchor="middle">📦</text>
                <text x="20" y="62" fontSize="9" fontWeight="black" fill="#991b1b" textAnchor="middle">Satuan (5)</text>
              </g>
              <g transform="translate(140, 25)">
                <rect x="0" y="10" width="40" height="40" rx="4" fill="#fee2e2" stroke="black" strokeWidth="1.5" />
                <text x="20" y="34" fontSize="16" textAnchor="middle">📦📦</text>
                <text x="20" y="62" fontSize="9" fontWeight="black" fill="#991b1b" textAnchor="middle">Puluhan (40)</text>
              </g>
            </svg>
          );
        case 7: // Ratusan dan Ribuan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <g transform="translate(60, 25)">
                <rect x="0" y="10" width="50" height="42" rx="4" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
                <text x="25" y="36" fontSize="18" textAnchor="middle">🏦</text>
                <text x="25" y="64" fontSize="9" fontWeight="black" fill="#0369a1" textAnchor="middle">Ratusan (200)</text>
              </g>
              <g transform="translate(150, 25)">
                <rect x="0" y="10" width="50" height="42" rx="4" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
                <text x="25" y="36" fontSize="18" textAnchor="middle">🏰</text>
                <text x="25" y="64" fontSize="9" fontWeight="black" fill="#0369a1" textAnchor="middle">Ribuan (7.000)</text>
              </g>
            </svg>
          );
        case 8: // Kamar Puluh Ribuan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="15" width="200" height="80" rx="8" fill="#eef2ff" stroke="black" strokeWidth="1.5" />
              <rect x="40" y="15" width="200" height="15" rx="4" fill="#3f51b5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="26" fontSize="8" fontWeight="black" fill="white" textAnchor="middle">KAMAR RAJA</text>
              <text x="140" y="52" fontSize="18" fontWeight="black" fill="#1e1b4b" textAnchor="middle">{isClass4 ? "Ribuan 👑" : "Puluh Ribuan 👑"}</text>
              <text x="140" y="78" fontSize="10" fontWeight="bold" fill="#312e81" textAnchor="middle">{isClass4 ? "Nilai digit × 1.000 (8 → 8.000)" : "Nilai digit × 10.000 (8 → 80.000)"}</text>
            </svg>
          );
        case 9: // Mari Berlatih Nilai Tempat
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="15" y="10" width="250" height="90" rx="8" fill="#fdf8f5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="30" fontSize="11" fontWeight="black" fill="#7c2d12" textAnchor="middle">{isClass4 ? "Uraian 6.745:" : "Uraian 67.245:"}</text>
              <text x="140" y="55" fontSize="12" fontWeight="bold" fill="#431407" textAnchor="middle">{isClass4 ? "6.000 + 700 + 40 + 5" : "60.000 + 7.000 + 200 + 40 + 5"}</text>
              <line x1="30" y1="65" x2="250" y2="65" stroke="black" strokeWidth="1" />
              <text x="140" y="85" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">{isClass4 ? "Jumlah Pas = 6.745 ✅" : "Jumlah Pas = 67.245 ✅"}</text>
            </svg>
          );
        case 10: // Rangkuman & Kuis Mini
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="10" width="240" height="90" rx="10" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="12" fontWeight="black" fill="#991b1b" textAnchor="middle">🎯 KUIS MINI 🎯</text>
              <text x="140" y="55" fontSize="9" fontWeight="bold" fill="#374151" textAnchor="middle">{isClass4 ? "Tulis 'lima ribu empat ratus delapan':" : "Tulis 'lima puluh empat ribu seratus delapan':"}</text>
              <text x="140" y="85" fontSize="22" fontWeight="black" fill="#22c55e" textAnchor="middle">{isClass4 ? "5.408 🏆" : "54.108 🏆"}</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-2') {
      // Pertemuan 2: Membandingkan & Mengurutkan
      switch (pageNum) {
        case 1: // Membandingkan Bilangan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="20" width="220" height="70" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="11" fontWeight="bold" fill="#166534" textAnchor="middle">Membandingkan Hasil Panen:</text>
              <text x="80" y="70" fontSize="13" fontWeight="black" fill="#15803d" textAnchor="middle">45.000 kg 🌾</text>
              <text x="140" y="70" fontSize="16" fontWeight="black" fill="#166534" textAnchor="middle">&gt;</text>
              <text x="200" y="70" fontSize="13" fontWeight="black" fill="#991b1b" textAnchor="middle">43.000 kg 🌾</text>
            </svg>
          );
        case 2: // Simbol Perbandingan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="15" y="15" width="250" height="80" rx="8" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
              <text x="65" y="40" fontSize="10" fontWeight="bold" fill="#1e40af"> Lebih Besar</text>
              <text x="65" y="68" fontSize="20" fontWeight="black" fill="#1d4ed8" textAnchor="middle">&gt;</text>
              <text x="140" y="40" fontSize="10" fontWeight="bold" fill="#991b1b"> Lebih Kecil</text>
              <text x="140" y="68" fontSize="20" fontWeight="black" fill="#b91c1c" textAnchor="middle">&lt;</text>
              <text x="215" y="40" fontSize="10" fontWeight="bold" fill="#166534"> Sama Dengan</text>
              <text x="215" y="68" fontSize="20" fontWeight="black" fill="#15803d" textAnchor="middle">=</text>
            </svg>
          );
        case 3: // Mulai dari Digit Kiri
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="9" fontWeight="bold" fill="#c2410c" textAnchor="middle">{isClass4 ? "Bandingkan 8.500 dengan 7.900:" : "Bandingkan 85.000 dengan 79.000:"}</text>
              <text x="75" y="65" fontSize="18" fontWeight="black" fill="#475569">{isClass4 ? <><tspan fill="#ea580c">8</tspan>.500</> : <><tspan fill="#ea580c">8</tspan>5.000</>}</text>
              <text x="140" y="65" fontSize="18" fontWeight="black" fill="#ea580c" textAnchor="middle">&gt;</text>
              <text x="205" y="65" fontSize="18" fontWeight="black" fill="#475569">{isClass4 ? <><tspan fill="#94a3b8">7</tspan>.900</> : <><tspan fill="#94a3b8">7</tspan>9.000</>}</text>
              <text x="140" y="88" fontSize="8" fontWeight="bold" fill="#7c2d12" textAnchor="middle">{isClass4 ? "Lihat digit ribuan: 8 > 7. Otomatis menang!" : "Lihat digit puluh ribuan: 8 > 7. Otomatis menang!"}</text>
            </svg>
          );
        case 4: // Jika Digit Pertama Sama
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="9" fontWeight="bold" fill="#be185d" textAnchor="middle">{isClass4 ? "Bandingkan 5.435 dengan 5.438:" : "Bandingkan 54.350 dengan 54.380:"}</text>
              <text x="140" y="55" fontSize="11" fontWeight="bold" fill="#475569" textAnchor="middle">{isClass4 ? "Ribu (5=5), Ratus (4=4), Puluh (3=3)" : "Puluh Ribu (5=5), Ribu (4=4), Ratus (3=3)"}</text>
              <text x="140" y="78" fontSize="13" fontWeight="black" fill="#be185d" textAnchor="middle">{isClass4 ? <>Satuan: 5 <tspan fill="#db2777">&lt;</tspan> 8  →  5.435 &lt; 5.438</> : <>Puluhan: 5 <tspan fill="#db2777">&lt;</tspan> 8  →  54.350 &lt; 54.380</>}</text>
            </svg>
          );
        case 5: // Mengurutkan dari Terkecil
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="140" y="20" fontSize="10" fontWeight="bold" fill="#475569" textAnchor="middle">Mengurutkan Naik 📈</text>
              <g transform="translate(40, 30)">
                <rect x="0" y="40" width="50" height="20" rx="4" fill="#a5f3fc" stroke="black" strokeWidth="1.5" />
                <text x="25" y="53" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "1.200" : "12.000"}</text>
                
                <rect x="65" y="20" width="50" height="40" rx="4" fill="#67e8f9" stroke="black" strokeWidth="1.5" />
                <text x="90" y="43" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "2.400" : "24.000"}</text>
                
                <rect x="130" y="0" width="50" height="60" rx="4" fill="#22d3ee" stroke="black" strokeWidth="1.5" />
                <text x="155" y="33" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "3.500" : "35.000"}</text>
              </g>
            </svg>
          );
        case 6: // Mengurutkan dari Terbesar
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="140" y="20" fontSize="10" fontWeight="bold" fill="#475569" textAnchor="middle">Mengurutkan Turun 📉</text>
              <g transform="translate(40, 30)">
                <rect x="0" y="0" width="50" height="60" rx="4" fill="#fbcfe8" stroke="black" strokeWidth="1.5" />
                <text x="25" y="33" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "9.000" : "90.000"}</text>
                
                <rect x="65" y="20" width="50" height="40" rx="4" fill="#f9a8d4" stroke="black" strokeWidth="1.5" />
                <text x="90" y="43" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "8.000" : "80.000"}</text>
                
                <rect x="130" y="40" width="50" height="20" rx="4" fill="#f472b6" stroke="black" strokeWidth="1.5" />
                <text x="155" y="53" fontSize="9" fontWeight="black" textAnchor="middle">{isClass4 ? "7.000" : "70.000"}</text>
              </g>
            </svg>
          );
        case 7: // Garis Bilangan Besar
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <line x1="20" y1="55" x2="260" y2="55" stroke="black" strokeWidth="2" strokeLinecap="round" />
              <polygon points="255,50 265,55 255,60" fill="black" />
              {[30, 85, 140, 195, 250].map((cx, idx) => (
                <g key={idx}>
                  <line x1={cx} y1="50" x2={cx} y2="60" stroke="black" strokeWidth="1.5" />
                  <circle cx={cx} cy="55" r="3.5" fill={idx === 2 ? '#3b82f6' : 'white'} stroke="black" />
                  <text x={cx} y="75" fontSize="8" fontWeight="black" fill="#475569" textAnchor="middle">
                    {isClass4 ? (idx * 500 + 2500).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : (idx * 5 + 25) + ".000"}
                  </text>
                </g>
              ))}
              <text x="140" y="94" fontSize="8" fontWeight="bold" fill="#3b82f6" textAnchor="middle">{isClass4 ? "Titik biru berada di posisi 3.500" : "Titik biru berada di posisi 35.000"}</text>
            </svg>
          );
        case 8: // Pola Bilangan (Deret)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <defs>
                <marker id={`arrow-${markerArrowId}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#3b82f6" />
                </marker>
              </defs>
              <g transform="translate(15, 30)">
                {[10, 15, 20, 25].map((val, idx) => (
                  <g key={idx} transform={`translate(${idx * 65}, 0)`}>
                    <circle cx="20" cy="30" r="14" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
                    <text x="20" y="34" fontSize="9" fontWeight="black" fill="#1e3a8a" textAnchor="middle">
                      {isClass4 ? (val * 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : val + ".000"}
                    </text>
                    {idx < 3 && (
                      <g>
                        <path d="M 36,20 Q 52,5 68,20" fill="none" stroke="#2563eb" strokeWidth="1.5" markerEnd={`url(#arrow-${markerArrowId})`} />
                        <text x="52" y="5" fontSize="7" fontWeight="black" fill="#2563eb" textAnchor="middle">
                          {isClass4 ? "+500" : "+5.000"}
                        </text>
                      </g>
                    )}
                  </g>
                ))}
              </g>
            </svg>
          );
        case 9: // Contoh Soal Mengurutkan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fafaf9" stroke="black" strokeWidth="1.5" />
              <text x="140" y="35" fontSize="9" fontWeight="bold" fill="#44403c" textAnchor="middle">{isClass4 ? "Urutkan dari terkecil: 4.250, 4.500, 5.400" : "Urutkan dari terkecil: 45.000, 54.000, 42.500"}</text>
              <line x1="45" y1="46" x2="235" y2="46" stroke="black" strokeWidth="1" strokeDasharray="3" />
              <text x="140" y="70" fontSize="12" fontWeight="black" fill="#16a34a" textAnchor="middle">{isClass4 ? "4.250 < 4.500 < 5.400 ✅" : "42.500 < 45.000 < 54.000 ✅"}</text>
            </svg>
          );
        case 10: // Rangkuman Pertemuan 2
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="10" width="240" height="90" rx="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="12" fontWeight="black" fill="#ca8a04" textAnchor="middle">🎯 TANTANGAN MINI 🎯</text>
              <text x="140" y="55" fontSize="8" fontWeight="bold" fill="#374151" textAnchor="middle">{isClass4 ? "Lengkapi deret: 9.500, 9.000, 8.500, ..., 7.500" : "Lengkapi deret: 95.000, 90.000, 85.000, ..., 75.000"}</text>
              <text x="140" y="85" fontSize="22" fontWeight="black" fill="#22c55e" textAnchor="middle">{isClass4 ? "8.000 🏆" : "80.000 🏆"}</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-3') {
      // Pertemuan 3: Hitung Campuran & Uang
      switch (pageNum) {
        case 1: // Penjumlahan Bersusun
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="80" y="15" width="120" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <text x="155" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "4.520" : "45.200"}</text>
              <text x="155" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "3.840" : "38.400"}</text>
              <text x="175" y="58" fontSize="14" fontWeight="black">+</text>
              <line x1="95" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
              <text x="155" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#166534" textAnchor="end">{isClass4 ? "8.360" : "83.600"}</text>
            </svg>
          );
        case 2: // Pengurangan Bersusun
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="80" y="15" width="120" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <text x="155" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "7.500" : "75.000"}</text>
              <text x="155" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "2.850" : "28.500"}</text>
              <text x="175" y="58" fontSize="14" fontWeight="black">-</text>
              <line x1="95" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
              <text x="155" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#991b1b" textAnchor="end">{isClass4 ? "4.650" : "46.500"}</text>
            </svg>
          );
        case 3: // Perkalian Bersusun
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="15" width="200" height="80" rx="8" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="12" fontWeight="bold" fill="#c2410c" textAnchor="middle">Trik Kali Cepat:</text>
              <text x="140" y="60" fontSize="13" fontWeight="black" fill="#7c2d12" textAnchor="middle">15 × 6 = 90</text>
              <text x="140" y="82" fontSize="11" fontWeight="bold" fill="#ca8a04" textAnchor="middle">{isClass4 ? "Tempel 2 nol di belakang → 9.000 🪙" : "Tempel 3 nol di belakang → 90.000 🪙"}</text>
            </svg>
          );
        case 4: // Pembagian Bersusun (Porogapit)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="65" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">8</text>
              <path d="M 85,38 L 95,38 L 95,70" fill="none" stroke="black" strokeWidth="2" />
              <line x1="95" y1="38" x2="175" y2="38" stroke="black" strokeWidth="2" />
              <text x="105" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">{isClass4 ? "7.200" : "72.000"}</text>
              <text x="105" y="30" fontSize="16" fontWeight="black" fill="#166534" fontFamily="monospace">{isClass4 ? "900" : "9.000"}</text>
            </svg>
          );
        case 5: // Hitung Campuran (KABATAKU)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fdf4ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="10" fontWeight="bold" fill="#701a75" textAnchor="middle">Urutan KABATAKU: Kurung () → Kali/Bagi → Tambah/Kurang</text>
              <text x="140" y="58" fontSize="12" fontWeight="black" fill="#4a044e" textAnchor="middle">{isClass4 ? "5.000 - 3 × 1.200" : "50.000 - 3 × 12.000"}</text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">{isClass4 ? "5.000 - 3.600 = 1.400 🔄" : "50.000 - 36.000 = 14.000 🔄"}</text>
            </svg>
          );
        case 6: // Uang Rupiah
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <g transform="translate(30, 20)">
                <rect x="0" y="0" width="100" height="45" rx="4" fill="#e0e7ff" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="100" height="10" rx="2" fill="#818cf8" stroke="black" strokeWidth="1.5" />
                <text x="50" y="30" fontSize="13" fontWeight="black" fill="#1e1b4b" textAnchor="middle">{isClass4 ? "Rp2.000" : "Rp50.000"}</text>
              </g>
              <g transform="translate(150, 20)">
                <rect x="0" y="0" width="100" height="45" rx="4" fill="#fee2e2" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="100" height="10" rx="2" fill="#f87171" stroke="black" strokeWidth="1.5" />
                <text x="50" y="30" fontSize="13" fontWeight="black" fill="#7f1d1d" textAnchor="middle">{isClass4 ? "Rp10.000" : "Rp100.000"}</text>
              </g>
              <text x="140" y="90" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">Lembaran Uang Rupiah Baru</text>
            </svg>
          );
        case 7: // Menghitung Kembalian
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <text x="50" y="40" fontSize="11" fontWeight="bold" fill="#334155">Bayar:</text>
              <text x="160" y="40" fontSize="11" fontWeight="black" fill="#0f172a">{isClass4 ? "Rp10.000" : "Rp100.000"}</text>
              <text x="50" y="60" fontSize="11" fontWeight="bold" fill="#334155">Belanja:</text>
              <text x="160" y="60" fontSize="11" fontWeight="black" fill="#991b1b">{isClass4 ? "Rp7.500" : "Rp75.000"}</text>
              <line x1="45" y1="68" x2="235" y2="68" stroke="black" strokeWidth="1.5" />
              <text x="50" y="85" fontSize="11" fontWeight="black" fill="#166534">{isClass4 ? "Kembalian = Rp2.500 🛍️" : "Kembalian = Rp25.000 🛍️"}</text>
            </svg>
          );
        case 8: // Soal Cerita Pertanian
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="40" y="40" fontSize="10" fontWeight="bold" fill="#166534">Total Panen:</text>
              <text x="150" y="40" fontSize="10" fontWeight="black" fill="#14532d">{isClass4 ? "20 karung × 5 kg = 100 kg" : "20 karung × 50 kg = 1.000 kg"}</text>
              <text x="40" y="60" fontSize="10" fontWeight="bold" fill="#166534">Bagi Warga:</text>
              <text x="150" y="60" fontSize="10" fontWeight="black" fill="#991b1b">{isClass4 ? "-30 kg" : "-300 kg"}</text>
              <line x1="35" y1="68" x2="245" y2="68" stroke="black" strokeWidth="1.5" />
              <text x="140" y="85" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">{isClass4 ? "Sisa Beras Pak Tani = 70 kg 🌾" : "Sisa Beras Pak Tani = 700 kg 🌾"}</text>
            </svg>
          );
        case 9: // Cara Mengerjakan Soal Kompleks
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="35" fontSize="10" fontWeight="bold" fill="#713f12" textAnchor="middle">{isClass4 ? "Belanja: (2 × Rp2.000) + Rp3.500 = Rp7.500" : "Belanja: (2 × Rp20.000) + Rp35.000 = Rp75.000"}</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#713f12" textAnchor="middle">{isClass4 ? "Bayar: Rp10.000" : "Bayar: Rp100.000"}</text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">{isClass4 ? "Kembalian = Rp2.500 ✅" : "Kembalian = Rp25.000 ✅"}</text>
            </svg>
          );
        case 10: // Rangkuman Bab 1
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="black" fill="#991b1b" textAnchor="middle">🎯 TANTANGAN AKHIR 🎯</text>
              <text x="140" y="60" fontSize="9" fontWeight="bold" fill="#374151" textAnchor="middle">{isClass4 ? "Belanja 5 kantong benih @Rp1.500, Bayar Rp8.000:" : "Belanja 5 kantong benih @Rp15.000, Bayar Rp80.000:"}</text>
              <text x="140" y="85" fontSize="15" fontWeight="black" fill="#22c55e" textAnchor="middle">{isClass4 ? "Kembalian = Rp500 🏆" : "Kembalian = Rp5.000 🏆"}</text>
            </svg>
          );
        default:
          return null;
      }
    }
  }

  // ==========================================
  // BAB 2: KPK DAN FPB (c5-2)
  // ==========================================
  if (chapterId === 'c5-2') {
    if (pertemuan === 'pertemuan-1') {
      // Pertemuan 1: Kelipatan & Faktor Bilangan
      switch (pageNum) {
        case 1: // Kelipatan Bilangan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <defs>
                <marker id={`arrow-${markerArrowId}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#c2410c" />
                </marker>
              </defs>
              <text x="140" y="20" fontSize="10" fontWeight="bold" fill="#475569" textAnchor="middle">Kelipatan 5 (Loncat +5)</text>
              <g transform="translate(15, 30)">
                {[5, 10, 15, 20, 25].map((val, idx) => (
                  <g key={idx} transform={`translate(${idx * 50}, 0)`}>
                    <circle cx="20" cy="30" r="14" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
                    <text x="20" y="34" fontSize="11" fontWeight="black" fill="#c2410c" textAnchor="middle">{val}</text>
                    {idx < 4 && (
                      <path d="M 32,20 Q 45,5 58,20" fill="none" stroke="#c2410c" strokeWidth="1.5" markerEnd={`url(#arrow-${markerArrowId})`} />
                    )}
                  </g>
                ))}
              </g>
            </svg>
          );
        case 2: // Kelipatan Persekutuan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="30" y="30" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 3:</text>
              <text x="100" y="30" fontSize="10" fontWeight="black" fill="#4b5563">3, 6, 9, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 15, 18, 21, <tspan fill="#ea580c" fontWeight="black">24</tspan>...</text>
              <text x="30" y="55" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 4:</text>
              <text x="100" y="55" fontSize="10" fontWeight="black" fill="#4b5563">4, 8, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 16, 20, <tspan fill="#ea580c" fontWeight="black">24</tspan>, 28...</text>
              <rect x="20" y="72" width="240" height="26" rx="6" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
              <text x="140" y="88" fontSize="10" fontWeight="black" fill="#c2410c" textAnchor="middle">Kelipatan Persekutuan = 12, 24, 36... 🤝</text>
            </svg>
          );
        case 3: // Faktor Bilangan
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
        case 4: // Faktor Persekutuan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="30" y="30" fontSize="10" fontWeight="bold" fill="#374151">Faktor 12:</text>
              <text x="100" y="30" fontSize="10" fontWeight="black" fill="#4b5563"><tspan fill="#16a34a">1</tspan>, <tspan fill="#16a34a">2</tspan>, <tspan fill="#16a34a">3</tspan>, 4, <tspan fill="#16a34a">6</tspan>, 12</text>
              <text x="30" y="55" fontSize="10" fontWeight="bold" fill="#374151">Faktor 18:</text>
              <text x="100" y="55" fontSize="10" fontWeight="black" fill="#4b5563"><tspan fill="#16a34a">1</tspan>, <tspan fill="#16a34a">2</tspan>, <tspan fill="#16a34a">3</tspan>, <tspan fill="#16a34a">6</tspan>, 9, 18</text>
              <rect x="20" y="72" width="240" height="26" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
              <text x="140" y="88" fontSize="10" fontWeight="black" fill="#166534" textAnchor="middle">Faktor Persekutuan = 1, 2, 3, 6 🤝</text>
            </svg>
          );
        case 5: // Bilangan Prima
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
        case 6: // Bilangan Komposit
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="10" width="240" height="90" rx="12" fill="#fff5f5" stroke="#fecaca" strokeWidth="2" />
              <text x="140" y="30" fontSize="11" fontWeight="black" fill="#991b1b" textAnchor="middle">Bilangan Komposit (Lebih dari 2 Faktor):</text>
              <g transform="translate(30, 45)">
                {[4, 6, 8, 9, 10, 12].map((val, idx) => (
                  <g key={idx} transform={`translate(${idx * 37}, 0)`}>
                    <rect x="0" y="0" width="30" height="30" rx="8" fill="white" stroke="black" strokeWidth="1.5" />
                    <text x="15" y="20" fontSize="12" fontWeight="black" fill="#dc2626" textAnchor="middle">{val}</text>
                  </g>
                ))}
              </g>
              <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#f87171" textAnchor="middle">Memiliki pembagi selain 1 dan dirinya sendiri</text>
            </svg>
          );
        case 7: // Pohon Faktor (12)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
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
        case 8: // Pohon Faktor (18)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="22" r="14" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="26" fontSize="12" fontWeight="black" textAnchor="middle">18</text>
              <line x1="130" y1="34" x2="105" y2="52" stroke="black" strokeWidth="1.5" />
              <circle cx="95" cy="62" r="14" fill="#dcfce7" stroke="black" strokeWidth="1.5" />
              <text x="95" y="66" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
              <line x1="150" y1="34" x2="175" y2="52" stroke="black" strokeWidth="1.5" />
              <circle cx="185" cy="62" r="14" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="185" y="66" fontSize="12" fontWeight="black" textAnchor="middle">9</text>
              <line x1="175" y1="74" x2="155" y2="90" stroke="black" strokeWidth="1.5" />
              <circle cx="145" cy="98" r="10" fill="#dcfce7" stroke="black" strokeWidth="1.2" />
              <text x="145" y="101" fontSize="9" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
              <line x1="195" y1="74" x2="215" y2="90" stroke="black" strokeWidth="1.5" />
              <circle cx="225" cy="98" r="10" fill="#dcfce7" stroke="black" strokeWidth="1.2" />
              <text x="225" y="101" fontSize="9" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
            </svg>
          );
        case 9: // Faktorisasi Prima
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#faf5ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#6b21a8" textAnchor="middle">Menulis Faktorisasi Prima:</text>
              <text x="140" y="62" fontSize="14" fontWeight="black" fill="#4c1d95" textAnchor="middle">12 = 2 × 2 × 3  →  2² × 3</text>
              <text x="140" y="84" fontSize="14" fontWeight="black" fill="#4c1d95" textAnchor="middle">18 = 2 × 3 × 3  →  2 × 3²</text>
            </svg>
          );
        case 10: // Rangkuman kelipatan & faktor
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="10" width="220" height="90" rx="10" fill="#f6ffed" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="12" fontWeight="black" fill="#389e0d" textAnchor="middle">🎯 KUIS MINI 🎯</text>
              <text x="140" y="55" fontSize="9" fontWeight="bold" fill="#374151" textAnchor="middle">Tulis faktorisasi prima dari 30:</text>
              <text x="140" y="85" fontSize="22" fontWeight="black" fill="#22c55e" textAnchor="middle">2 × 3 × 5 🏆</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-2') {
      // Pertemuan 2: Kelipatan Terkecil (KPK)
      switch (pageNum) {
        case 1: // Mengenal KPK
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="20" width="200" height="70" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="12" fontWeight="black" fill="#15803d" textAnchor="middle">Kelipatan Terkecil (KPK) ⏰</text>
              <text x="140" y="65" fontSize="10" fontWeight="bold" fill="#166534" textAnchor="middle">Kapan bus jadwalnya bersamaan?</text>
              <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Digunakan untuk urusan waktu & jadwal</text>
            </svg>
          );
        case 2: // Mendaftar Kelipatan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="30" y="30" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 4:</text>
              <text x="100" y="30" fontSize="10" fontWeight="black" fill="#4b5563">4, 8, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 16, 20...</text>
              <text x="30" y="55" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 6:</text>
              <text x="100" y="55" fontSize="10" fontWeight="black" fill="#4b5563">6, <tspan fill="#ea580c" fontWeight="black">12</tspan>, 18, 24...</text>
              <rect x="20" y="72" width="240" height="26" rx="6" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
              <text x="140" y="88" fontSize="10" fontWeight="black" fill="#c2410c" textAnchor="middle">KPK (Terkecil & Sama) = 12 ⏰</text>
            </svg>
          );
        case 3: // KPK dengan Pohon Faktor
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fff8e1" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="10" fontWeight="bold" fill="#b78103" textAnchor="middle">12 = 2² × 3  |  18 = 2 × 3²</text>
              <text x="140" y="55" fontSize="11" fontWeight="black" fill="#78350f" textAnchor="middle">Aturan KPK: Ambil pangkat terbesar</text>
              <text x="140" y="82" fontSize="18" fontWeight="black" fill="#ea580c" textAnchor="middle">2² × 3² = 4 × 9 = 36 🌳</text>
            </svg>
          );
        case 4: // Metode Sengkedan (Tabel)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="60" y="10" width="160" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <line x1="110" y1="10" x2="110" y2="100" stroke="black" strokeWidth="1.5" />
              <line x1="165" y1="10" x2="165" y2="100" stroke="black" strokeWidth="1.5" />
              <line x1="60" y1="32" x2="220" y2="32" stroke="black" strokeWidth="1.5" />
              <line x1="60" y1="55" x2="220" y2="55" stroke="black" strokeWidth="1" strokeDasharray="2" />
              <line x1="60" y1="78" x2="220" y2="78" stroke="black" strokeWidth="1" strokeDasharray="2" />
              <text x="85" y="24" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">Bagi</text>
              <text x="137.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">12</text>
              <text x="192.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">18</text>
              <text x="85" y="47" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
              <text x="137.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">6</text>
              <text x="192.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">9</text>
              <text x="85" y="70" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
              <text x="137.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">2</text>
              <text x="192.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">3</text>
              <text x="85" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">Hasil</text>
              <text x="137.5" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">1</text>
              <text x="192.5" y="93" fontSize="10" fontWeight="black" fill="#64748b" textAnchor="middle">1</text>
            </svg>
          );
        case 5: // Soal Cerita Lampu Hias
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffdfa" stroke="black" strokeWidth="1.5" />
              <text x="80" y="45" fontSize="18" textAnchor="middle">💡 4s</text>
              <text x="200" y="45" fontSize="18" textAnchor="middle">💡 6s</text>
              <text x="140" y="80" fontSize="12" fontWeight="black" fill="#ea580c" textAnchor="middle">KPK(4, 6) = 12 detik bersama! ⏰</text>
            </svg>
          );
        case 6: // Soal Cerita Bus Kota
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
              <text x="80" y="45" fontSize="16" textAnchor="middle">🚌 15m</text>
              <text x="200" y="45" fontSize="16" textAnchor="middle">🚌 20m</text>
              <text x="140" y="80" fontSize="12" fontWeight="black" fill="#1d4ed8" textAnchor="middle">KPK(15, 20) = 60 menit bersama! ⏰</text>
            </svg>
          );
        case 7: // Soal Cerita Renang
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="80" y="45" fontSize="16" textAnchor="middle">🏊 3 hari</text>
              <text x="200" y="45" fontSize="16" textAnchor="middle">🏊 4 hari</text>
              <text x="140" y="80" fontSize="12" fontWeight="black" fill="#166534" textAnchor="middle">KPK(3, 4) = 12 hari bersama! 🏊</text>
            </svg>
          );
        case 8: // KPK 3 Bilangan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fafaf9" stroke="black" strokeWidth="1.5" />
              <text x="140" y="36" fontSize="11" fontWeight="black" fill="#44403c" textAnchor="middle">KPK dari 6, 8, dan 12:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#78716c" textAnchor="middle">6 = 2×3 | 8 = 2³ | 12 = 2²×3</text>
              <text x="140" y="84" fontSize="16" fontWeight="black" fill="#ea580c" textAnchor="middle">KPK = 2³ × 3 = 24 ⏰</text>
            </svg>
          );
        case 9: // Contoh Soal Evaluasi
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="10" fontWeight="bold" fill="#ca8a04" textAnchor="middle">Kuis KPK dari 15 dan 20:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#7c2d12" textAnchor="middle">15 = 3 × 5  |  20 = 2² × 5</text>
              <text x="140" y="82" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">KPK = 2² × 3 × 5 = 60 🏆</text>
            </svg>
          );
        case 10: // KPK winner cup
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="35" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="140" y="65" fontSize="36" textAnchor="middle">🏆</text>
              <text x="140" y="103" fontSize="9" fontWeight="black" fill="#b45309" textAnchor="middle">KAMU MENGUASAI KPK!</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-3') {
      // Pertemuan 3: Faktor Terbesar (FPB)
      switch (pageNum) {
        case 1: // Mengenal FPB
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="20" width="200" height="70" rx="8" fill="#f5f3ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="12" fontWeight="black" fill="#6b21a8" textAnchor="middle">Faktor Terbesar (FPB) ⚖️</text>
              <text x="140" y="65" fontSize="10" fontWeight="bold" fill="#7c3aed" textAnchor="middle">Membagi barang secara adil</text>
              <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Digunakan untuk urusan pembagian merata</text>
            </svg>
          );
        case 2: // Mendaftar Faktor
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
        case 3: // FPB Pohon Faktor
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fcf6ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="10" fontWeight="bold" fill="#6b21a8" textAnchor="middle">12 = 2² × 3  |  18 = 2 × 3²</text>
              <text x="140" y="55" fontSize="11" fontWeight="black" fill="#701a75" textAnchor="middle">Aturan FPB: Ambil pangkat terkecil yang kembar</text>
              <text x="140" y="82" fontSize="18" fontWeight="black" fill="#9333ea" textAnchor="middle">2 × 3 = 6 🌳</text>
            </svg>
          );
        case 4: // FPB Sengkedan (Circled)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="60" y="10" width="160" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <line x1="110" y1="10" x2="110" y2="100" stroke="black" strokeWidth="1.5" />
              <line x1="165" y1="10" x2="165" y2="100" stroke="black" strokeWidth="1.5" />
              <line x1="60" y1="32" x2="220" y2="32" stroke="black" strokeWidth="1.5" />
              <line x1="60" y1="55" x2="220" y2="55" stroke="black" strokeWidth="1" strokeDasharray="2" />
              <line x1="60" y1="78" x2="220" y2="78" stroke="black" strokeWidth="1" strokeDasharray="2" />
              <text x="85" y="24" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">Bagi</text>
              <text x="137.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">12</text>
              <text x="192.5" y="24" fontSize="10" fontWeight="black" textAnchor="middle">18</text>
              <circle cx="85" cy="44" r="8" fill="none" stroke="#22c55e" strokeWidth="1.5" />
              <text x="85" y="47" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">2</text>
              <text x="137.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">6</text>
              <text x="192.5" y="47" fontSize="10" fontWeight="bold" textAnchor="middle">9</text>
              <circle cx="85" cy="67" r="8" fill="none" stroke="#22c55e" strokeWidth="1.5" />
              <text x="85" y="70" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">3</text>
              <text x="137.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">2</text>
              <text x="192.5" y="70" fontSize="10" fontWeight="bold" textAnchor="middle">3</text>
              <text x="140" y="93" fontSize="8" fontWeight="black" fill="#166534" textAnchor="middle">FPB = 2 × 3 = 6 ✅</text>
            </svg>
          );
        case 5: // Soal Cerita Paket Makanan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="70" y="45" fontSize="16" textAnchor="middle">🍪 12 Kue</text>
              <text x="210" y="45" fontSize="16" textAnchor="middle">🍬 18 Permen</text>
              <text x="140" y="80" fontSize="12" fontWeight="black" fill="#b45309" textAnchor="middle">Dibagi ke 6 anak terbanyak! ⚖️</text>
            </svg>
          );
        case 6: // Soal Cerita Kelompok Siswa
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
              <text x="70" y="45" fontSize="16" textAnchor="middle">👦 24 Putra</text>
              <text x="210" y="45" fontSize="16" textAnchor="middle">👧 36 Putri</text>
              <text x="140" y="80" fontSize="11" fontWeight="black" fill="#be185d" textAnchor="middle">FPB(24, 36) = 12 kelompok rata! 👥</text>
            </svg>
          );
        case 7: // Soal Cerita Rangkaian Bunga
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#f5f3ff" stroke="black" strokeWidth="1.5" />
              <text x="70" y="45" fontSize="16" textAnchor="middle">🌹 15 Mawar</text>
              <text x="210" y="45" fontSize="16" textAnchor="middle">🌻 20 Melati</text>
              <text x="140" y="80" fontSize="11" fontWeight="black" fill="#6b21a8" textAnchor="middle">FPB(15, 20) = 5 vas bunga rata! 💐</text>
            </svg>
          );
        case 8: // FPB vs KPK comparison checklist
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="15" y="10" width="250" height="90" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
              <text x="140" y="30" fontSize="11" fontWeight="black" textAnchor="middle">Kata Kunci Soal Cerita:</text>
              <line x1="20" y1="36" x2="260" y2="36" stroke="black" strokeWidth="1.5" />
              <text x="25" y="55" fontSize="9" fontWeight="bold" fill="#ea580c">⏰ KPK: "Bersama lagi", "Bersamaan"</text>
              <text x="25" y="75" fontSize="9" fontWeight="bold" fill="#16a34a">⚖️ FPB: "Paling banyak", "Membagi rata"</text>
              <text x="25" y="92" fontSize="8" fontWeight="bold" fill="#64748b">Selalu baca teliti kata kuncinya!</text>
            </svg>
          );
        case 9: // FPB 24 dan 36
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="10" fontWeight="bold" fill="#991b1b" textAnchor="middle">Kuis FPB dari 24 dan 36:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#4b5563">24 = 2³ × 3  |  36 = 2² × 3²</text>
              <text x="140" y="82" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">FPB = 2² × 3 = 12 🏆</text>
            </svg>
          );
        case 10: // FPB crown
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="35" fill="#fdf4ff" stroke="#d946ef" strokeWidth="2.5" />
              <text x="140" y="65" fontSize="36" textAnchor="middle">👑</text>
              <text x="140" y="103" fontSize="9" fontWeight="black" fill="#a21caf" textAnchor="middle">KAMU MENGUASAI FPB!</text>
            </svg>
          );
        default:
          return null;
      }
    }
  }

  // ==========================================
  // BAB 3: OPERASI HITUNG PECAHAN (c5-3)
  // ==========================================
  if (chapterId === 'c5-3') {
    if (pertemuan === 'pertemuan-1') {
      // Pertemuan 1: Tambah & Kurang Pecahan
      switch (pageNum) {
        case 1: // Mengingat Pecahan Circle
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="40" fill="none" stroke="black" strokeWidth="2" />
              <path d="M 140,55 L 140,15 A 40,40 0 0,1 180,55 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
              <path d="M 140,55 L 180,55 A 40,40 0 0,1 140,95 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
              <path d="M 140,55 L 140,95 A 40,40 0 0,1 100,55 Z" fill="#fae8ff" stroke="black" strokeWidth="1.5" />
              <line x1="100" y1="55" x2="180" y2="55" stroke="black" strokeWidth="1.5" />
              <line x1="140" y1="15" x2="140" y2="95" stroke="black" strokeWidth="1.5" />
              <line x1="111.7" y1="26.7" x2="168.3" y2="83.3" stroke="black" strokeWidth="1.5" />
              <line x1="111.7" y1="83.3" x2="168.3" y2="26.7" stroke="black" strokeWidth="1.5" />
              <text x="60" y="60" fontSize="16" fontWeight="black" fill={color} textAnchor="middle">3/8</text>
              <text x="220" y="52" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">3 Bagian Dimakan</text>
              <text x="220" y="66" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">dari 8 Potongan Utuh</text>
            </svg>
          );
        case 2: // Penyebut yang Sama
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <g transform="translate(20, 20)">
                <rect x="0" y="0" width="70" height="20" rx="4" fill="white" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
                <rect x="20" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
                <text x="35" y="35" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">2/7</text>
              </g>
              <text x="105" y="35" fontSize="16" fontWeight="black">+</text>
              <g transform="translate(120, 20)">
                <rect x="0" y="0" width="70" height="20" rx="4" fill="white" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
                <rect x="20" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
                <rect x="40" y="0" width="20" height="20" rx="4" fill="#dbeafe" stroke="black" strokeWidth="1.5" />
                <text x="35" y="35" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">3/7</text>
              </g>
              <text x="205" y="35" fontSize="16" fontWeight="black">=</text>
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
        case 3: // Konsep KPK untuk Pecahan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fff7ed" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="10" fontWeight="bold" fill="#b78103" textAnchor="middle">Pecahan 1/2 + 1/3:</text>
              <text x="140" y="56" fontSize="11" fontWeight="black" fill="#78350f" textAnchor="middle">Penyebut berbeda! KPK dari 2 dan 3 adalah 6.</text>
              <text x="140" y="80" fontSize="14" fontWeight="black" fill="#ea580c" textAnchor="middle">Penyebut Baru = 6 🔑</text>
            </svg>
          );
        case 4: // Penyebut yang Berbeda
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="140" y="24" fontSize="13" fontWeight="black" textAnchor="middle">1/2 + 1/3</text>
              <text x="140" y="52" fontSize="11" fontWeight="bold" fill="#6b21a8" textAnchor="middle">Ubah pecahan senilai dengan penyebut 6:</text>
              <text x="140" y="76" fontSize="13" fontWeight="black" fill="#9333ea" textAnchor="middle">3/6 + 2/6 = 5/6</text>
              <text x="140" y="98" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 5/6 ➕</text>
            </svg>
          );
        case 5: // Pengurangan Pecahan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <text x="140" y="24" fontSize="13" fontWeight="black" textAnchor="middle">3/4 – 1/2</text>
              <text x="140" y="52" fontSize="11" fontWeight="bold" fill="#0369a1" textAnchor="middle">Ubah pecahan senilai dengan penyebut 4:</text>
              <text x="140" y="76" fontSize="13" fontWeight="black" fill="#0284c7" textAnchor="middle">3/4 – 2/4 = 1/4</text>
              <text x="140" y="98" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 1/4 ➖</text>
            </svg>
          );
        case 6: // Mengenal Pecahan Campuran
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="60" cy="45" r="20" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
              <text x="60" y="85" fontSize="10" fontWeight="bold" textAnchor="middle">1 Utuh</text>
              <circle cx="120" cy="45" r="20" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
              <text x="120" y="85" fontSize="10" fontWeight="bold" textAnchor="middle">1 Utuh</text>
              <circle cx="180" cy="45" r="20" fill="none" stroke="black" strokeWidth="1.5" />
              <path d="M 180,45 L 180,25 A 20,20 0 0,1 197.3,35 Z" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
              <text x="180" y="85" fontSize="10" fontWeight="bold" textAnchor="middle">1/3 Bagian</text>
              <text x="235" y="50" fontSize="18" fontWeight="black" fill="#0369a1">2 ⅓</text>
            </svg>
          );
        case 7: // Menjumlahkan Pecahan Campuran
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#faf5ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#6b21a8" textAnchor="middle">1 ½ + 2 ⅓</text>
              <text x="140" y="58" fontSize="11" fontWeight="bold" fill="#701a75" textAnchor="middle">Jumlahkan bulat: 1 + 2 = 3</text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">Jumlahkan pecahan: 3/6 + 2/6 = 5/6  →  3 5/6 ✅</text>
            </svg>
          );
        case 8: // Mengurangkan Pecahan Campuran
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#be185d" textAnchor="middle">3 ¾ – 1 ½</text>
              <text x="140" y="58" fontSize="11" fontWeight="bold" fill="#9d174d" textAnchor="middle">Samakan: 3 ¾ – 1 ²/4</text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 2 ¼ ✅</text>
            </svg>
          );
        case 9: // Contoh Tambah Kurang Lanjutan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="10" fontWeight="bold" fill="#ca8a04" textAnchor="middle">Kuis: Hitung 3/5 - 1/10</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#7c2d12" textAnchor="middle">Samakan penyebut 10: 6/10 - 1/10</text>
              <text x="140" y="82" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 5/10 = 1/2 🏆</text>
            </svg>
          );
        case 10: // Rangkuman tambah kurang
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="35" fill="#fdf4ff" stroke="#d946ef" strokeWidth="2.5" />
              <text x="140" y="65" fontSize="36" textAnchor="middle">🍰</text>
              <text x="140" y="103" fontSize="9" fontWeight="black" fill="#a21caf" textAnchor="middle">KAMU BISA TAMBAH KURANG PECAHAN!</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-2') {
      // Pertemuan 2: Perkalian Pecahan
      switch (pageNum) {
        case 1: // Konsep Perkalian Pecahan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="20" width="200" height="70" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="12" fontWeight="black" fill="#0d9488" textAnchor="middle">Perkalian Pecahan ✖️</text>
              <text x="140" y="65" fontSize="10" fontWeight="bold" fill="#0f766e" textAnchor="middle">Lebih mudah! Atas × Atas, Bawah × Bawah</text>
              <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Tidak perlu menyamakan penyebut!</text>
            </svg>
          );
        case 2: // Atas Kali Atas, Bawah Kali Bawah
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="8" fill="#f0fdf4" stroke="#99f6e4" strokeWidth="2" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#0d9488" textAnchor="middle">Atas × Atas, Bawah × Bawah:</text>
              <text x="140" y="65" fontSize="18" fontWeight="black" fill={color} textAnchor="middle">2/3 × 4/5 = 8/15</text>
            </svg>
          );
        case 3: // Metode Sederhana (Coret-Coret)
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fff8e1" stroke="black" strokeWidth="1.5" />
              <text x="140" y="34" fontSize="11" fontWeight="black" fill="#78350f" textAnchor="middle">Metode Coret Silang:</text>
              <text x="140" y="58" fontSize="14" fontWeight="black" fill="#ea580c" textAnchor="middle">
                2/<tspan fill="#ef4444">3</tspan> × <tspan fill="#ef4444">3</tspan>/4  →  2/4
              </text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">Sederhanakan = 1/2 ✅</text>
            </svg>
          );
        case 4: // Perkalian Pecahan dengan Bilangan Bulat
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fcf6ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#6b21a8" textAnchor="middle">Bulat × Pecahan:</text>
              <text x="140" y="60" fontSize="15" fontWeight="black" fill="#4c1d95" textAnchor="middle">3 × 1/4 = 3/1 × 1/4</text>
              <text x="140" y="82" fontSize="15" fontWeight="black" fill="#166534" textAnchor="middle">Hasil = 3/4 ✅</text>
            </svg>
          );
        case 5: // Bilangan Bulat dengan Pecahan Lanjutan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#1e40af" textAnchor="middle">Pecahan × Bulat dengan Coret:</text>
              <text x="140" y="60" fontSize="15" fontWeight="black" fill="#1e3a8a" textAnchor="middle">2/5 × 10 = 2 × (10÷5)</text>
              <text x="140" y="82" fontSize="15" fontWeight="black" fill="#166534" textAnchor="middle">Hasil = 2 × 2 = 4 ✅</text>
            </svg>
          );
        case 6: // Mengalikan Pecahan Campuran
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="9" fontWeight="bold" fill="#be185d" textAnchor="middle">Ubah ke Pecahan Biasa Dulu!</text>
              <text x="140" y="55" fontSize="12" fontWeight="black" fill="#475569" textAnchor="middle">1 ½ × 2 ⅓  →  3/2 × 7/3</text>
              <text x="140" y="78" fontSize="13" fontWeight="black" fill="#be185d" textAnchor="middle">Coret 3  →  7/2 = 3 ½ ✅</text>
            </svg>
          );
        case 7: // Soal Cerita Luas Tanah
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="60" y="20" width="160" height="60" rx="4" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="40" fontSize="10" fontWeight="bold" fill="#166534" textAnchor="middle">Panjang: 1/2 m  |  Lebar: 2/3 m</text>
              <text x="140" y="65" fontSize="12" fontWeight="black" fill="#15803d" textAnchor="middle">Luas = 1/2 × 2/3 = 1/3 m² 🌾</text>
            </svg>
          );
        case 8: // Soal Cerita Resep Masakan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="25" y="15" width="230" height="80" rx="8" fill="#fffdfa" stroke="black" strokeWidth="1.5" />
              <text x="140" y="36" fontSize="11" fontWeight="black" fill="#b45309" textAnchor="middle">Membuat 3 porsi kue:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#78350f" textAnchor="middle">Setiap porsi butuh 1/4 kg gula</text>
              <text x="140" y="84" fontSize="14" fontWeight="black" fill="#ea580c" textAnchor="middle">Total Gula = 3 × 1/4 = 3/4 kg 🍰</text>
            </svg>
          );
        case 9: // Contoh Soal Evaluasi Mandiri
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="10" fontWeight="bold" fill="#ca8a04" textAnchor="middle">Kuis: Hitung 4/9 × 3/8</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#7c2d12" textAnchor="middle">Coret silang: 4 & 8 (jadi 1 & 2), 3 & 9 (jadi 1 & 3)</text>
              <text x="140" y="82" fontSize="14" fontWeight="black" fill="#22c55e" textAnchor="middle">Hasil = 1/3 × 1/2 = 1/6 🏆</text>
            </svg>
          );
        case 10: // Perkalian crown
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="35" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="140" y="65" fontSize="36" textAnchor="middle">🏆</text>
              <text x="140" y="103" fontSize="9" fontWeight="black" fill="#b45309" textAnchor="middle">KAMU MENGUASAI PERKALIAN PECAHAN!</text>
            </svg>
          );
        default:
          return null;
      }
    }

    if (pertemuan === 'pertemuan-3') {
      // Pertemuan 3: Pembagian Pecahan
      switch (pageNum) {
        case 1: // Mengenal Pembagian Pecahan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="40" y="20" width="200" height="70" rx="8" fill="#f5f3ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="42" fontSize="12" fontWeight="black" fill="#6b21a8" textAnchor="middle">Pembagian Pecahan ➗</text>
              <text x="140" y="65" fontSize="10" fontWeight="bold" fill="#7c3aed" textAnchor="middle">Berapa banyak potongan setengah kue?</text>
              <text x="140" y="80" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">Balik pecahan pembagi lalu kalikan!</text>
            </svg>
          );
        case 2: // Balik Lalu Kalikan!
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="8" fill="#fdf2f8" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="black" textAnchor="middle">2/3 ÷ 3/5</text>
              <text x="140" y="65" fontSize="15" fontWeight="black" fill="#db2777" textAnchor="middle">
                = 2/3 <tspan fill="#ef4444">×</tspan> <tspan fill="#ef4444">5/3</tspan> = 10/9
              </text>
              <text x="140" y="85" fontSize="11" fontWeight="bold" fill="#c084fc" textAnchor="middle">Hasil = 1 1/9 🔁</text>
            </svg>
          );
        case 3: // Pembagian Pecahan dengan Bilangan Bulat
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="60" cy="45" r="20" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
              <path d="M 60,45 L 60,25 A 20,20 0 0,1 60,65 Z" fill="white" stroke="black" opacity="0.4" />
              <text x="60" y="85" fontSize="9" fontWeight="bold" textAnchor="middle">1/2 Kue</text>
              
              <text x="110" y="50" fontSize="16" fontWeight="black">÷ 3 =</text>
              
              {/* Three 1/6 slices */}
              <circle cx="180" cy="45" r="20" fill="none" stroke="black" strokeWidth="1.5" />
              <path d="M 180,45 L 180,25 A 20,20 0 0,1 197.3,35 Z" fill="#e0f2fe" stroke="black" strokeWidth="1.5" />
              <text x="180" y="85" fontSize="9" fontWeight="bold" textAnchor="middle">1/6 Bagian</text>
              <text x="235" y="50" fontSize="14" fontWeight="black" fill="#0369a1">1/6 🍰</text>
            </svg>
          );
        case 4: // Pembagian Bilangan Bulat dengan Pecahan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="bold" fill="#166534" textAnchor="middle">Bagi Pecahan:</text>
              <text x="140" y="60" fontSize="15" fontWeight="black" fill="#14532d" textAnchor="middle">4 ÷ 1/3 = 4/1 × 3/1</text>
              <text x="140" y="82" fontSize="15" fontWeight="black" fill="#16a34a" textAnchor="middle">Hasil = 12 ✅</text>
            </svg>
          );
        case 5: // Membagi Pecahan Campuran
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
              <text x="140" y="32" fontSize="9" fontWeight="bold" fill="#991b1b" textAnchor="middle">Ubah ke Pecahan Biasa Dulu!</text>
              <text x="140" y="55" fontSize="12" fontWeight="black" fill="#475569" textAnchor="middle">1 ½ ÷ 3/4  →  3/2 ÷ 3/4</text>
              <text x="140" y="78" fontSize="13" fontWeight="black" fill="#991b1b" textAnchor="middle">3/2 × 4/3 = 12/6 = 2 ✅</text>
            </svg>
          );
        case 6: // Soal Cerita Memotong Tali
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <line x1="30" y1="40" x2="250" y2="40" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
              <line x1="85" y1="30" x2="85" y2="50" stroke="black" strokeWidth="1.5" strokeDasharray="2" />
              <line x1="140" y1="30" x2="140" y2="50" stroke="black" strokeWidth="1.5" strokeDasharray="2" />
              <line x1="195" y1="30" x2="195" y2="50" stroke="black" strokeWidth="1.5" strokeDasharray="2" />
              <text x="140" y="24" fontSize="9" fontWeight="bold" fill="#78350f" textAnchor="middle">Tali panjang 3 meter:</text>
              <text x="140" y="78" fontSize="11" fontWeight="black" fill="#ca8a04" textAnchor="middle">Potongan 1/2 m  →  3 ÷ 1/2 = 3 × 2 = 6 bagian ✂️</text>
            </svg>
          );
        case 7: // Soal Cerita Membagikan Cokelat
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#fdf4ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="11" fontWeight="black" fill="#701a75" textAnchor="middle">2/3 bagian cokelat dibagikan rata:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#78350f" textAnchor="middle">Dibagi ke 4 orang anak</text>
              <text x="140" y="84" fontSize="14" fontWeight="black" fill="#4a044e" textAnchor="middle">Bagian = 2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = 1/6 🍫</text>
            </svg>
          );
        case 8: // Soal Cerita Takaran Air
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="30" y="15" width="220" height="80" rx="10" fill="#eff6ff" stroke="black" strokeWidth="1.5" />
              <text x="140" y="38" fontSize="10" fontWeight="black" fill="#1e40af" textAnchor="middle">Susu 1 ½ Liter ditakar ke gelas ¼ Liter:</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#1e3a8a" textAnchor="middle">1 ½ ÷ ¼  →  3/2 × 4/1 = 12/2</text>
              <text x="140" y="84" fontSize="14" fontWeight="black" fill="#2563eb" textAnchor="middle">Total = 6 Gelas Susu 🥛</text>
            </svg>
          );
        case 9: // Operasi Perkalian-Pembagian Gabungan
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <rect x="20" y="15" width="240" height="80" rx="8" fill="#f6ffed" stroke="black" strokeWidth="1.5" />
              <text x="140" y="35" fontSize="10" fontWeight="bold" fill="#389e0d" textAnchor="middle">Hitung: 1/2 × 2/3 ÷ 1/4</text>
              <text x="140" y="58" fontSize="10" fontWeight="bold" fill="#475569" textAnchor="middle">Perkalian dulu: 1/2 × 2/3 = 1/3</text>
              <text x="140" y="82" fontSize="12" fontWeight="black" fill="#22c55e" textAnchor="middle">Pembagian: 1/3 ÷ 1/4 = 1/3 × 4 = 1 ⅓ 🏆</text>
            </svg>
          );
        case 10: // Rangkuman Bab 3
          return (
            <svg viewBox="0 0 280 110" className="w-full h-auto">
              <circle cx="140" cy="55" r="35" fill="#f5f5f5" stroke="#d9d9d9" strokeWidth="2.5" />
              <text x="140" y="65" fontSize="36" textAnchor="middle">🍕</text>
              <text x="140" y="103" fontSize="9" fontWeight="black" fill="#595959" textAnchor="middle">KAMU SELESAI BELAJAR PECAHAN!</text>
            </svg>
          );
        default:
          return null;
      }
    }
  }

  // DEFAULT: If chapterId is c5-1 (Bilangan Cacah s.d. 100.000)
  // or fallback to generic types (compatible with generic fallback)
  switch (svgType) {
    case 'intro': // Welcome to Desa Padi, showing big number 8.542 / 85.420
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="40" y="25" width="200" height="50" rx="8" fill="#e8eaf6" stroke="black" strokeWidth="2.5" />
          <rect x="40" y="25" width="200" height="15" rx="4" fill="#3f51b5" stroke="black" strokeWidth="2" />
          <text x="140" y="36" fontSize="9" fontWeight="black" fill="white" textAnchor="middle">NILAI BILANGAN</text>
          <text x="140" y="65" fontSize="22" fontWeight="black" fill="#1a237e" textAnchor="middle">{isClass4 ? "8.542" : "85.420"}</text>
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#475569" textAnchor="middle">
            {isClass4 ? "Dibaca: Delapan ribu lima ratus empat puluh dua" : "Dibaca: Delapan puluh lima ribu empat ratus dua puluh"}
          </text>
        </svg>
      );
    case 'variable': // Place value blocks
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          {isClass4 ? (
            ['R', 'Ra', 'P', 'S'].map((val, idx) => (
              <g key={idx} transform={`translate(${idx * 60 + 26}, 25)`}>
                <rect x="0" y="0" width="46" height="46" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="46" height="12" rx="4" fill="#22c55e" stroke="black" strokeWidth="1.5" />
                <text x="23" y="9" fontSize="8" fontWeight="black" fill="white" textAnchor="middle">{val}</text>
                <text x="23" y="32" fontSize="16" fontWeight="black" fill="#166534" textAnchor="middle">
                  {idx === 0 ? '8' : idx === 1 ? '5' : idx === 2 ? '4' : '2'}
                </text>
              </g>
            ))
          ) : (
            ['PR', 'R', 'Ra', 'P', 'S'].map((val, idx) => (
              <g key={idx} transform={`translate(${idx * 52 + 12}, 25)`}>
                <rect x="0" y="0" width="46" height="46" rx="8" fill="#f0fdf4" stroke="black" strokeWidth="1.5" />
                <rect x="0" y="0" width="46" height="12" rx="4" fill="#22c55e" stroke="black" strokeWidth="1.5" />
                <text x="23" y="9" fontSize="8" fontWeight="black" fill="white" textAnchor="middle">{val}</text>
                <text x="23" y="32" fontSize="16" fontWeight="black" fill="#166534" textAnchor="middle">
                  {idx === 0 ? '8' : idx === 1 ? '5' : idx === 2 ? '4' : idx === 3 ? '2' : '0'}
                </text>
              </g>
            ))
          )}
          <text x="140" y="92" fontSize="9" fontWeight="bold" fill="#64748b" textAnchor="middle">
            {isClass4 ? "R: Ribu, Ra: Ratus, P: Puluh, S: Satuan" : "PR: Puluh Ribu, R: Ribu, Ra: Ratus, P: Puluh, S: Satuan"}
          </text>
        </svg>
      );
    case 'equation': // Place value chart detail
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="30" y="15" width="220" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="140" y="38" fontSize="11" fontWeight="black" fill="#1e293b" textAnchor="middle">
            {isClass4 ? "Uraian Nilai Tempat 8.542:" : "Uraian Nilai Tempat 85.420:"}
          </text>
          <line x1="50" y1="46" x2="230" y2="46" stroke="black" strokeWidth="1" />
          {isClass4 ? (
            <>
              <text x="50" y="65" fontSize="10" fontWeight="bold" fill="#475569">8 Ribuan = 8.000</text>
              <text x="50" y="82" fontSize="10" fontWeight="bold" fill="#475569">5 Ratusan = 500</text>
              <text x="170" y="65" fontSize="10" fontWeight="bold" fill="#475569">4 Puluhan = 40</text>
              <text x="170" y="82" fontSize="10" fontWeight="bold" fill="#475569">2 Satuan = 2</text>
            </>
          ) : (
            <>
              <text x="50" y="65" fontSize="10" fontWeight="bold" fill="#475569">8 Puluh Ribuan = 80.000</text>
              <text x="50" y="82" fontSize="10" fontWeight="bold" fill="#475569">5 Ribuan = 5.000</text>
              <text x="170" y="65" fontSize="10" fontWeight="bold" fill="#475569">4 Ratusan = 400</text>
              <text x="170" y="82" fontSize="10" fontWeight="bold" fill="#475569">2 Puluhan = 20</text>
            </>
          )}
        </svg>
      );
    case 'addition': // Comparison scale 7.520 > 7.100 / 75.200 > 75.100
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <path d="M 120,95 L 140,65 L 160,95 Z" fill="#94a3b8" stroke="black" strokeWidth="2" />
          <line x1="140" y1="95" x2="140" y2="65" stroke="black" strokeWidth="3" />
          <line x1="50" y1="65" x2="230" y2="65" stroke="black" strokeWidth="4" strokeLinecap="round" />
          <line x1="75" y1="65" x2="75" y2="45" stroke="black" strokeWidth="2" />
          <rect x="45" y="20" width="60" height="25" rx="6" fill="#dcfce7" stroke="black" strokeWidth="2" />
          <text x="75" y="37" fontSize="11" fontWeight="black" fill="#166534" textAnchor="middle">{isClass4 ? "7.520" : "75.200"}</text>
          <line x1="205" y1="65" x2="205" y2="45" stroke="black" strokeWidth="2" />
          <rect x="175" y="20" width="60" height="25" rx="6" fill="#fee2e2" stroke="black" strokeWidth="2" />
          <text x="205" y="37" fontSize="11" fontWeight="black" fill="#991b1b" textAnchor="middle">{isClass4 ? "7.100" : "75.100"}</text>
          <text x="140" y="42" fontSize="20" fontWeight="black" fill={color} textAnchor="middle">&gt;</text>
        </svg>
      );
    case 'subtraction': // Number line
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <line x1="20" y1="60" x2="260" y2="60" stroke="black" strokeWidth="2" strokeLinecap="round" />
          <path d="M 255,55 L 265,60 L 255,65 Z" fill="black" stroke="black" />
          {isClass4 ? (
            [30, 85, 140, 195, 250].map((cx, idx) => (
              <g key={idx}>
                <line x1={cx} y1="55" x2={cx} y2="65" stroke="black" strokeWidth="2" />
                <text x={cx} y="80" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">
                  {(idx * 2 + 1) + ".000"}
                </text>
              </g>
            ))
          ) : (
            [30, 85, 140, 195, 250].map((cx, idx) => (
              <g key={idx}>
                <line x1={cx} y1="55" x2={cx} y2="65" stroke="black" strokeWidth="2" />
                <text x={cx} y="80" fontSize="9" fontWeight="black" fill="#475569" textAnchor="middle">
                  {idx * 20 + 10}.000
                </text>
              </g>
            ))
          )}
          <text x="140" y="25" fontSize="10" fontWeight="bold" fill="#64748b" textAnchor="middle">
            {isClass4 ? "Garis Bilangan Ribuan" : "Garis Bilangan Puluh Ribuan"}
          </text>
        </svg>
      );
    case 'multiplication': // Addition bersusun
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="70" y="15" width="140" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="150" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "4.520" : "45.200"}</text>
          <text x="150" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "3.840" : "38.400"}</text>
          <text x="170" y="58" fontSize="14" fontWeight="black">+</text>
          <line x1="85" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
          <text x="150" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#166534" textAnchor="end">{isClass4 ? "8.360" : "83.600"}</text>
        </svg>
      );
    case 'division': // Subtraction bersusun
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="70" y="15" width="140" height="80" rx="8" fill="#f8fafc" stroke="black" strokeWidth="1.5" />
          <text x="150" y="40" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "7.500" : "75.000"}</text>
          <text x="150" y="58" fontSize="14" fontWeight="black" fontFamily="monospace" textAnchor="end">{isClass4 ? "2.850" : "28.500"}</text>
          <text x="170" y="58" fontSize="14" fontWeight="black">-</text>
          <line x1="85" y1="68" x2="185" y2="68" stroke="black" strokeWidth="2" />
          <text x="150" y="86" fontSize="14" fontWeight="black" fontFamily="monospace" fill="#991b1b" textAnchor="end">{isClass4 ? "4.650" : "46.500"}</text>
        </svg>
      );
    case 'two_step': // Porogapit division
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <text x="65" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">8</text>
          <path d="M 85,38 L 95,38 L 95,70" fill="none" stroke="black" strokeWidth="2" />
          <line x1="95" y1="38" x2="175" y2="38" stroke="black" strokeWidth="2" />
          <text x="105" y="58" fontSize="16" fontWeight="black" fontFamily="monospace">{isClass4 ? "7.200" : "72.000"}</text>
          <text x="105" y="30" fontSize="16" fontWeight="black" fill="#166534" fontFamily="monospace">{isClass4 ? "900" : "9.000"}</text>
        </svg>
      );
    case 'word_problem': // Calculating cangkul prices
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="30" y="15" width="220" height="80" rx="10" fill="#fffbeb" stroke="#fde047" strokeWidth="2" />
          <text x="45" y="42" fontSize="10" fontWeight="bold" fill="#713f12">Harga 3 cangkul:</text>
          <text x="155" y="42" fontSize="10" fontWeight="black" fill="#1e293b">{isClass4 ? "3 × Rp2.500 = Rp7.500" : "3 × Rp25.000 = Rp75.000"}</text>
          <text x="45" y="65" fontSize="10" fontWeight="bold" fill="#713f12">Kembalian Uang:</text>
          <text x="155" y="65" fontSize="10" fontWeight="black" fill="#166534">{isClass4 ? "Rp10.000 - Rp7.500 = Rp2.500" : "Rp100.000 - Rp75.000 = Rp25.000"}</text>
          <text x="140" y="88" fontSize="9" fontWeight="bold" fill="#ca8a04" textAnchor="middle">💵 Dahulukan operasi perkalian!</text>
        </svg>
      );
    case 'summary': // Certificate of place values
      return (
        <svg viewBox="0 0 280 110" className="w-full h-auto">
          <rect x="20" y="10" width="240" height="90" rx="10" fill="#fff5f5" stroke="black" strokeWidth="1.5" />
          <text x="140" y="36" fontSize="13" fontWeight="black" fill="#991b1b" textAnchor="middle">{isClass4 ? "Rangkuman Bab 1 🏆" : "Rangkuman Bab 1 🏆"}</text>
          <text x="40" y="58" fontSize="9" fontWeight="bold" fill="#475569">{isClass4 ? "⭐ Membaca & Menulis s.d 10.000" : "⭐ Membaca & Menulis s.d 100.000"}</text>
          <text x="40" y="74" fontSize="9" fontWeight="bold" fill="#475569">{isClass4 ? "⭐ Menguasai Nilai Tempat (R, Ra, P, S)" : "⭐ Menguasai Nilai Tempat (PR, R, Ra, P, S)"}</text>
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
  const bookData = chapterId.startsWith('c4-') 
    ? (CLASS_4_BOOKS[chapterId] || CLASS_4_BOOKS['c4-1'])
    : (MATHEMATICS_BOOKS[chapterId] || MATHEMATICS_BOOKS['c5-1']);
  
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
                const colors = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63'];
                const itemColor = colors[index % colors.length];
                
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
                  <div className="p-3 sm:p-4 rounded-2xl border border-indigo-500/30 text-xs sm:text-sm font-bold text-slate-200 leading-relaxed bg-slate-950/60">
                    {page.content}
                  </div>

                  {/* SVG Illustration */}
                  <div className="p-2 sm:p-3 bg-slate-900/50 border border-dashed rounded-2xl flex flex-col items-center" style={{ borderColor: page.color + '77' }}>
                    <span className="text-[8px] font-black uppercase mb-1 flex items-center gap-1" style={{ color: page.color }}>
                      <Lightbulb size={9} /> Ilustrasi Konsep
                    </span>
                    <PageIllustration 
                      chapterId={chapterId} 
                      pertemuan={selectedPertemuan} 
                      pageNum={page.page} 
                      svgType={page.svgType} 
                      color={page.color} 
                    />
                  </div>

                  {/* Key Points */}
                  <div className="rounded-2xl border border-slate-700/40 p-3 sm:p-4 space-y-2 bg-slate-900/40">
                    <h4 className="text-[9px] sm:text-[10px] font-black text-slate-200 uppercase flex items-center gap-1.5">
                      <BookOpen size={12} style={{ color: page.color }} /> Poin Penting
                    </h4>
                    {page.keyPoints.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: page.color }} />
                        <p className="text-[11px] sm:text-xs font-bold text-slate-200 leading-relaxed">{pt}</p>
                      </div>
                    ))}
                  </div>

                  {/* Example */}
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-950/30 p-3 sm:p-4">
                    <h4 className="text-[9px] sm:text-[10px] font-black text-amber-400 uppercase mb-2 flex items-center gap-1.5">
                      📝 Contoh Soal & Penyelesaian
                    </h4>
                    <p className="text-[11px] sm:text-xs font-bold text-slate-200 leading-relaxed mb-2">
                      {page.example.soal}
                    </p>
                    <div className="bg-slate-950/80 rounded-xl border border-amber-500/20 p-2.5 sm:p-3 font-mono text-[11px] sm:text-xs text-slate-200 font-bold whitespace-pre-line leading-relaxed">
                      {page.example.penyelesaian}
                    </div>
                  </div>

                  {/* Raka hint */}
                  <div className="rounded-2xl bg-slate-900/50 border border-yellow-500/30 p-3 sm:p-4 flex gap-2.5 sm:gap-3 items-start">
                    <span className="text-xl sm:text-2xl shrink-0">🐦</span>
                    <div className="min-w-0 flex-1">
                      <span className="text-[8px] sm:text-[9px] font-black uppercase text-yellow-400 block mb-0.5">Pesan Raka!</span>
                      <p className="text-[11px] sm:text-xs font-bold text-slate-200 italic leading-relaxed break-words">{page.rakaHint}</p>
                    </div>
                  </div>

                  {/* Spacer for scroll */}
                  <div className="h-2" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer navigation */}
            <div className="px-3 sm:px-5 py-2.5 sm:py-3 border-t border-slate-800 bg-slate-900 flex items-center justify-between gap-3">
              <button
                onClick={goPrev}
                disabled={currentPage === 0}
                className="flex items-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-slate-700/50 font-black text-[10px] sm:text-xs text-slate-200 bg-slate-800/80 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} /> Sebelumnya
              </button>

              <span className="text-[9px] sm:text-[10px] font-black text-slate-300">
                {currentPage + 1} / {totalPages}
              </span>

              {currentPage < totalPages - 1 ? (
                <button
                  onClick={goNext}
                  className="flex items-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-transparent font-black text-[10px] sm:text-xs text-white transition-all cursor-pointer active:translate-y-[1px]"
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
                  className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-transparent font-black text-[10px] sm:text-xs text-white bg-emerald-600 hover:bg-emerald-500 transition-all cursor-pointer active:translate-y-[1px] animate-pulse"
                >
                  🕵️ Mulai Penyelidikan!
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
