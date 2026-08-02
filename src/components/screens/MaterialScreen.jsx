import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulCard } from '../ui/PlayfulCard';
import { MascotDisplay } from '../ui/MascotDisplay';
import { Sparkles, ArrowRight, BookOpen, Compass, ArrowLeft, Lightbulb } from 'lucide-react';
import { FunButton } from '../ui/FunButton';
import { WorldBackground } from '../ui/WorldBackground';
import { AlgebraBookModal } from '../ui/AlgebraBookModal';
import { CLASS_CHAPTERS } from '../../data/classChapters';
import { LocationIllustration } from '../ui/LocationIllustration';



const CLASS_5_MATERIALS = {
  "1-0": {
    concept: "Membaca, Menulis, & Nilai Tempat",
    explanation: "Kita akan belajar membaca dan menulis bilangan bulat besar sampai dengan 100.000. Setiap digit memiliki nilai tempat seperti Satuan, Puluhan, Ratusan, Ribuan, dan Puluh Ribuan tergantung posisinya.",
    example: "Angka 85.420 dibaca \"delapan puluh lima ribu empat ratus dua puluh\". Digit 8 bernilai Puluh Ribuan (80.000), 5 adalah Ribuan (5.000), 4 ratusan (400), 2 puluhan (20), dan 0 satuan (0)."
  },
  "1-1": {
    concept: "Membandingkan & Mengurutkan Bilangan",
    explanation: "Membandingkan dua bilangan besar dilakukan dengan melihat digit pada nilai tempat tertinggi terlebih dahulu (dari kiri ke kanan). Kita menggunakan simbol lebih besar (>), lebih kecil (<), atau sama dengan (=).",
    example: "Bandingkan 75.200 dengan 75.100. Digit puluh ribuan dan ribuan sama. Ratusan: 2 > 1. Jadi: 75.200 > 75.100. Urutan dari terkecil: 12.000, 24.000, 35.000."
  },
  "1-2": {
    concept: "Operasi Bilangan Cacah & Uang",
    explanation: "Penjumlahan dan pengurangan bilangan cacah besar dilakukan dengan metode bersusun pendek. Perkalian dan pembagian digunakan untuk menghitung harga barang dan membagi rata belanjaan serta kembalian uang.",
    example: "Sena membeli 3 cangkul dengan harga masing-masing Rp25.000. Jika ia membayar dengan uang Rp100.000, berapa rupiah kembaliannya?\nTotal Belanja = 3 × Rp25.000 = Rp75.000.\nKembalian = Rp100.000 – Rp75.000 = Rp25.000."
  },
  "2-0": {
    concept: "Kelipatan & Faktor Bilangan",
    explanation: "Kelipatan adalah hasil perkalian bilangan dengan bilangan bulat positif. Faktor adalah bilangan yang membagi habis suatu angka. Kita juga belajar membuat pohon faktor untuk mencari faktorisasi prima.",
    example: "Kelipatan 4: 4, 8, 12, 16, 20...\nFaktor dari 12: 1, 2, 3, 4, 6, 12.\nFaktorisasi prima dari 12 adalah 2² × 3."
  },
  "2-1": {
    concept: "Kelipatan Persekutuan Terkecil (KPK)",
    explanation: "KPK adalah kelipatan terkecil yang sama dari beberapa bilangan. KPK digunakan untuk memecahkan masalah peristiwa yang berulang secara berkala (seperti jadwal bus, alarm, atau lampu bersamaan).",
    example: "Lampu A menyala setiap 6 detik, lampu B menyala setiap 8 detik. Kapan menyala bersama pertama kali?\nKPK dari 6 (2×3) dan 8 (2³) adalah 2³ × 3 = 24. Jadi pada detik ke-24."
  },
  "2-2": {
    concept: "Faktor Persekutuan Terbesar (FPB)",
    explanation: "FPB adalah faktor terbesar yang sama dari beberapa bilangan. FPB digunakan untuk memecahkan masalah pembagian barang campuran secara adil dan sama rata ke dalam beberapa kelompok atau orang.",
    example: "Ibu memiliki 12 apel dan 18 jeruk untuk dibagikan rata. Berapa anak terbanyak yang bisa menerima?\nFPB dari 12 (2²×3) dan 18 (2×3²) adalah 2 × 3 = 6. Jadi paling banyak 6 anak."
  },
  "3-0": {
    concept: "Penjumlahan & Pengurangan Pecahan",
    explanation: "Untuk menjumlahkan atau mengurangkan pecahan dengan penyebut berbeda, kita wajib menyamakan penyebutnya terlebih dahulu menggunakan KPK dari penyebut-penyebut tersebut.",
    example: "Hitung 1/2 + 1/3!\nKPK dari 2 dan 3 adalah 6.\nUbah pecahan senilai: 1/2 = 3/6 dan 1/3 = 2/6.\nMaka: 3/6 + 2/6 = 5/6."
  },
  "3-1": {
    concept: "Perkalian Pecahan",
    explanation: "Mengalikan pecahan dilakukan dengan mengalikan pembilang dengan pembilang, serta penyebut dengan penyebut secara lurus. Kita juga bisa menggunakan metode coret silang untuk menyederhanakan.",
    example: "Hitung 2/3 × 3/4!\nKalikan lurus: (2×3)/(3×4) = 6/12 = 1/2.\nAtau coret angka 3 atas dan bawah, sehingga tersisa 2/4 = 1/2."
  },
  "3-2": {
    concept: "Pembagian Pecahan",
    explanation: "Membagi pecahan dilakukan dengan cara mengubah tanda bagi (÷) menjadi tanda kali (×), lalu membalik pecahan pembagi kedua (pembilang jadi penyebut, penyebut jadi pembilang).",
    example: "Hitung 1/2 ÷ 3/4!\nBalik pecahan kedua menjadi 4/3.\nHitung perkalian: 1/2 × 4/3 = 4/6 = 2/3."
  }
};

const CLASS_4_MATERIALS = {
  "1-0": {
    concept: "Nilai Tempat s.d. 10.000",
    explanation: "Setiap digit pada bilangan bulat memiliki nilai tempat tergantung posisinya. Untuk bilangan sampai 10.000, nilai tempatnya adalah Satuan, Puluhan, Ratusan, dan Ribuan.",
    example: "Pada bilangan 8.542, angka 8 bernilai Ribuan (8.000), 5 bernilai Ratusan (500), 4 bernilai Puluhan (40), dan 2 bernilai Satuan (2)."
  },
  "1-1": {
    concept: "Penjumlahan & Pengurangan s.d. 10.000",
    explanation: "Penjumlahan menyatukan kelompok benda (menambah), sedangkan pengurangan mengambil benda dari kelompoknya (mengurangi). Kita bisa menghitungnya menggunakan cara susun ke bawah dengan memperhatikan nilai tempat.",
    example: "Hitung 4.250 + 1.830. Susun ke bawah: 0+0=0, 5+3=8, 2+8=10 (tulis 0 simpan 1), 4+1+simpanan 1=6. Hasilnya adalah 6.080."
  },
  "1-2": {
    concept: "Perkalian, Pembagian, & Uang",
    explanation: "Perkalian adalah penjumlahan berulang, sedangkan pembagian adalah pengurangan berulang sampai habis. Operasi campuran mendahulukan perkalian/pembagian sebelum penjumlahan/pengurangan. Kita juga menggunakan ini dalam perhitungan mata uang Rupiah.",
    example: "Raka membeli 3 buku seharga Rp2.500 per buku dengan selembar uang Rp10.000. Kembaliannya: Rp10.000 - (3 × Rp2.500) = Rp10.000 - Rp7.500 = Rp2.500."
  },
  "2-0": {
    concept: "Pecahan Senilai & Menyederhanakan",
    explanation: "Pecahan senilai adalah pecahan-pecahan yang memiliki nilai yang sama meskipun dituliskan dalam bentuk berbeda. Kita bisa mencari pecahan senilai dengan mengalikan atau membagi pembilang dan penyebut dengan angka yang sama.",
    example: "Pecahan 2/4 senilai dengan 1/2 karena jika pembilang (2) dan penyebut (4) sama-sama dibagi 2, hasilnya adalah 1/2. Ini juga disebut menyederhanakan pecahan."
  },
  "2-1": {
    concept: "Membandingkan & Pecahan Campuran",
    explanation: "Membandingkan pecahan berpenyebut berbeda dilakukan dengan menyamakan penyebutnya terlebih dahulu. Pecahan campuran adalah pecahan yang terdiri dari bilangan bulat dan pecahan biasa.",
    example: "Bandingkan 1/2 dengan 2/3. Samakan penyebut menjadi 6: 1/2 = 3/6, sedangkan 2/3 = 4/6. Karena 3/6 < 4/6, maka 1/2 < 2/3. Contoh pecahan campuran: 1 1/2 (satu setengah) yang nilainya sama dengan 3/2."
  },
  "2-2": {
    concept: "Operasi Pecahan Penyebut Sama",
    explanation: "Untuk menjumlahkan atau mengurangkan pecahan yang penyebutnya sudah sama, kita cukup menjumlahkan atau mengurangkan pembilangnya saja, sementara penyebutnya tetap.",
    example: "Sena memotong semangka menjadi 8 bagian. Dia makan 3/8 bagian dan adiknya makan 2/8 bagian. Total semangka yang dimakan adalah 3/8 + 2/8 = (3+2)/8 = 5/8 bagian."
  },
  "3-0": {
    concept: "Segi Banyak Beraturan & Tidak Beraturan",
    explanation: "Segi banyak beraturan adalah bangun datar tertutup yang semua sisinya sama panjang dan semua sudutnya sama besar (contoh: segitiga sama sisi, persegi). Segi banyak tidak beraturan memiliki panjang sisi atau besar sudut yang berbeda (contoh: persegi panjang, segitiga siku-siku).",
    example: "Persegi adalah segi banyak beraturan karena 4 sisinya sama panjang dan 4 sudutnya siku-siku (90°). Layang-layang adalah segi banyak tidak beraturan karena sisinya tidak sama panjang."
  },
  "3-1": {
    concept: "Keliling Bangun Datar",
    explanation: "Keliling adalah jumlah panjang seluruh sisi yang membatasi suatu bangun datar. Rumus keliling: Persegi = 4 × sisi; Persegi Panjang = 2 × (panjang + lebar); Segitiga = sisi A + sisi B + sisi C.",
    example: "Sebuah persegi memiliki sisi 8 cm. Kelilingnya adalah 4 × 8 cm = 32 cm. Segitiga dengan sisi 5 cm, 12 cm, and 13 cm memiliki keliling 5 + 12 + 13 = 30 cm."
  },
  "3-2": {
    concept: "Luas Bangun Datar",
    explanation: "Luas adalah ukuran seberapa besar daerah yang ditutupi oleh bangun datar tersebut. Rumus luas: Persegi = sisi × sisi; Persegi Panjang = panjang × lebar; Segitiga = 1/2 × alas × tinggi.",
    example: "Segitiga dengan alas 6 cm dan tinggi 4 cm memiliki Luas = 1/2 × 6 × 4 = 12 cm². Lapangan persegi panjang berukuran 10 m × 6 m memiliki Luas = 10 × 6 = 60 m²."
  }
};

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
  const activeChapter = mission && CLASS_CHAPTERS[selectedClass]?.chapters.find(c => Number(c.worldId) === Number(mission.worldId));
  
  const displayMaterial = (selectedClass === 4 && CLASS_4_MATERIALS[mission?.id])
    ? CLASS_4_MATERIALS[mission.id]
    : (selectedClass === 5 && CLASS_5_MATERIALS[mission?.id])
      ? CLASS_5_MATERIALS[mission.id]
      : (mission?.material || { concept: '', explanation: '', example: '' });

  const getInitialPertemuan = () => {
    if (!mission || !mission.id) return 'pertemuan-1';
    const parts = mission.id.split('-');
    if (parts.length < 2) return 'pertemuan-1';
    const index = Number(parts[1]);
    if (isNaN(index)) return 'pertemuan-1';
    return `pertemuan-${index + 1}`;
  };
  const initialPertemuan = getInitialPertemuan();

  const getRakaGreeting = () => {
    if (selectedClass === 1 || selectedClass === 2) {
      return "Halo adik kecil! Aku Raka si burung lucu! Yuk kita lihat gambar di samping biar belajarnya makin asyik! Semangat ya! 🐥";
    } else if (selectedClass === 3 || selectedClass === 4) {
      return "Halo kawan hebat! Aku Raka! Di sini kita akan mempelajari teka-teki seru. Baca penjelasannya baik-baik ya, kamu pasti bisa! 🚀";
    } else {
      return "Salam petualang cerdas! Aku Raka. Di tingkat ini, tantangan akan semakin seru dan menguji logikamu. Ayo asah kemampuan analisismu! 🏆";
    }
  };
  const renderConceptIllustration = () => {
    const id = mission.id;
    
    if (selectedClass === 5) {
      switch (id) {
        case "1-0":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <g transform="translate(10, 20)">
                {['PR', 'R', 'Ra', 'P', 'S'].map((val, idx) => (
                  <g key={idx} transform={`translate(${idx * 60}, 0)`}>
                    <rect x="0" y="10" width="50" height="50" rx="8" fill="#E8EAF6" stroke="black" strokeWidth="2" />
                    <rect x="0" y="10" width="50" height="15" rx="4" fill="#3F51B5" stroke="black" strokeWidth="2" />
                    <text x="25" y="22" fontSize="9" fontWeight="black" fill="white" textAnchor="middle">{val}</text>
                    <text x="25" y="48" fontSize="16" fontWeight="black" fill="#1a237e" textAnchor="middle">{idx === 0 ? '8' : idx === 1 ? '5' : idx === 2 ? '4' : idx === 3 ? '2' : '0'}</text>
                  </g>
                ))}
              </g>
              <text x="160" y="98" fontSize="10" fontWeight="bold" fill="#3f51b5" textAnchor="middle">85.420 = 80.000 + 5.000 + 400 + 20 + 0</text>
            </svg>
          );
        case "1-1":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <g transform="translate(80, 20)">
                <path d="M 60,75 L 80,45 L 100,75 Z" fill="#94a3b8" stroke="black" strokeWidth="2" />
                <line x1="80" y1="75" x2="80" y2="45" stroke="black" strokeWidth="2" />
                <line x1="10" y1="40" x2="150" y2="50" stroke="black" strokeWidth="4" strokeLinecap="round" />
                <line x1="30" y1="42" x2="30" y2="25" stroke="black" strokeWidth="1.5" />
                <rect x="5" y="5" width="50" height="20" rx="4" fill="#E8F5E9" stroke="black" strokeWidth="1.5" />
                <text x="30" y="19" fontSize="10" fontWeight="black" fill="#2E7D32" textAnchor="middle">75.200</text>
                <line x1="130" y1="48" x2="130" y2="30" stroke="black" strokeWidth="1.5" />
                <rect x="105" y="10" width="50" height="20" rx="4" fill="#FFEBEE" stroke="black" strokeWidth="1.5" />
                <text x="130" y="24" fontSize="10" fontWeight="black" fill="#C62828" textAnchor="middle">75.100</text>
                <text x="80" y="25" fontSize="16" fontWeight="black" fill="#2E7D32" textAnchor="middle">&gt;</text>
              </g>
              <text x="160" y="105" fontSize="10" fontWeight="bold" fill="#2e7d32" textAnchor="middle">75.200 lebih besar dari 75.100</text>
            </svg>
          );
        case "1-2":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <rect x="40" y="15" width="240" height="70" rx="12" fill="#FFFDE7" stroke="black" strokeWidth="2" />
              <text x="60" y="42" fontSize="11" fontWeight="bold" fill="#5d4037">Belanja cangkul:</text>
              <text x="165" y="42" fontSize="11" fontWeight="black" fill="#3e2723">3 × Rp25.000 = Rp75.000</text>
              <text x="60" y="65" fontSize="11" fontWeight="bold" fill="#5d4037">Kembalian Uang:</text>
              <text x="165" y="65" fontSize="11" fontWeight="black" fill="#2e7d32">Rp100.000 - Rp75.000 = Rp25.000 💵</text>
              <text x="160" y="103" fontSize="10" fontWeight="bold" fill="#d84315" textAnchor="middle">Dahulukan operasi Kali sebelum Kurang!</text>
            </svg>
          );
        case "2-0":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <defs>
                <marker id="arrow-c5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#E65100" />
                </marker>
              </defs>
              <text x="160" y="22" fontSize="10" fontWeight="bold" fill="#d84315" textAnchor="middle">Kelipatan 4 (Lompat +4):</text>
              <g transform="translate(10, 35)">
                {[4, 8, 12, 16, 20].map((num, idx) => (
                  <g key={idx} transform={`translate(${idx * 60}, 0)`}>
                    <circle cx="20" cy="20" r="16" fill="#FFF3E0" stroke="black" strokeWidth="1.5" />
                    <text x="20" y="24" fontSize="12" fontWeight="black" fill="#E65100" textAnchor="middle">{num}</text>
                    {idx < 4 && (
                      <path d="M 38,15 Q 50,5 62,15" fill="none" stroke="#E65100" strokeWidth="1.5" markerEnd="url(#arrow-c5)" />
                    )}
                  </g>
                ))}
              </g>
              <text x="160" y="105" fontSize="9" fontWeight="bold" fill="#64748b" textAnchor="middle">Faktorisasi Prima 12 = 2² × 3</text>
            </svg>
          );
        case "2-1":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <g transform="translate(20, 15)">
                <text x="0" y="20" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 6:</text>
                <text x="80" y="20" fontSize="10" fontWeight="black" fill="#4b5563">6, 12, 18, <tspan fill="#d97706" fontWeight="black">24</tspan>, 30...</text>
                <text x="0" y="45" fontSize="10" fontWeight="bold" fill="#374151">Kelipatan 8:</text>
                <text x="80" y="45" fontSize="10" fontWeight="black" fill="#4b5563">8, 16, <tspan fill="#d97706" fontWeight="black">24</tspan>, 32, 40...</text>
                <rect x="0" y="65" width="280" height="25" rx="6" fill="#FFF8E1" stroke="#FFB300" strokeWidth="1.5" />
                <text x="140" y="81" fontSize="10" fontWeight="black" fill="#B78103" textAnchor="middle">KPK (Kecil & Sama) = 24 ⏰</text>
              </g>
            </svg>
          );
        case "2-2":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <g transform="translate(20, 15)">
                <text x="0" y="20" fontSize="10" fontWeight="bold" fill="#374151">Faktor 12:</text>
                <text x="80" y="20" fontSize="10" fontWeight="black" fill="#4b5563">1, 2, 3, 4, <tspan fill="#059669" fontWeight="black">6</tspan>, 12</text>
                <text x="0" y="45" fontSize="10" fontWeight="bold" fill="#374151">Faktor 18:</text>
                <text x="80" y="45" fontSize="10" fontWeight="black" fill="#4b5563">1, 2, 3, <tspan fill="#059669" fontWeight="black">6</tspan>, 9, 18</text>
                <rect x="0" y="65" width="280" height="25" rx="6" fill="#E8F5E9" stroke="#81C784" strokeWidth="1.5" />
                <text x="140" y="81" fontSize="10" fontWeight="black" fill="#2E7D32" textAnchor="middle">FPB (Besar & Sama) = 6 🍎</text>
              </g>
            </svg>
          );
        case "3-0":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <text x="160" y="25" fontSize="14" fontWeight="black" fill="#374151" textAnchor="middle">
                1/2 + 1/3 = 3/6 + 2/6 = <tspan fill="#9c27b0">5/6</tspan>
              </text>
              <g transform="translate(20, 45)">
                <circle cx="40" cy="30" r="22" fill="white" stroke="black" strokeWidth="1.5" />
                <path d="M 40,8 A 22,22 0 0,1 40,52 Z" fill="#E1BEE7" stroke="black" strokeWidth="1.5" />
                <text x="40" y="68" fontSize="10" fontWeight="bold" textAnchor="middle">1/2 (3/6)</text>
                <text x="95" y="35" fontSize="20" fontWeight="black">+</text>
                <circle cx="150" cy="30" r="22" fill="white" stroke="black" strokeWidth="1.5" />
                <path d="M 150,30 L 150,8 A 22,22 0 0,1 169,41 Z" fill="#D1C4E9" stroke="black" strokeWidth="1.5" />
                <line x1="150" y1="30" x2="131" y2="41" stroke="black" strokeWidth="1.5" />
                <line x1="150" y1="30" x2="169" y2="41" stroke="black" strokeWidth="1.5" />
                <text x="150" y="68" fontSize="10" fontWeight="bold" textAnchor="middle">1/3 (2/6)</text>
                <text x="200" y="35" fontSize="20" fontWeight="black">=</text>
                <circle cx="250" cy="30" r="22" fill="#E1BEE7" stroke="black" strokeWidth="1.5" />
                <path d="M 250,30 L 250,8 L 231,41 Z" fill="white" stroke="black" strokeWidth="1.5" />
                <text x="250" y="68" fontSize="10" fontWeight="bold" textAnchor="middle">5/6 🍰</text>
              </g>
            </svg>
          );
        case "3-1":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <rect x="50" y="15" width="220" height="60" rx="10" fill="#E0F2F1" stroke="black" strokeWidth="2" />
              <text x="160" y="40" fontSize="14" fontWeight="black" fill="#004D40" textAnchor="middle">
                2/3 × 3/4 = (2 × 3) / (3 × 4) = 6/12
              </text>
              <text x="160" y="62" fontSize="12" fontWeight="black" fill="#00796B" textAnchor="middle">
                Sederhanakan: 6/12 = 1/2 🍰
              </text>
              <text x="160" y="103" fontSize="10" fontWeight="bold" fill="#004d40" textAnchor="middle">Langsung kali: Atas × Atas, Bawah × Bawah!</text>
            </svg>
          );
        case "3-2":
          return (
            <svg viewBox="0 0 320 120" className="w-full h-auto max-h-[120px] mx-auto overflow-visible">
              <rect x="40" y="15" width="240" height="70" rx="12" fill="#F3E5F5" stroke="black" strokeWidth="2" />
              <text x="160" y="42" fontSize="14" fontWeight="black" fill="#4A148C" textAnchor="middle">
                1/2 ÷ 3/4 = 1/2 <tspan fill="#d500f9">×</tspan> <tspan fill="#d500f9">4/3</tspan>
              </text>
              <text x="160" y="68" fontSize="14" fontWeight="black" fill="#4A148C" textAnchor="middle">
                = (1 × 4) / (2 × 3) = 4/6 = <tspan fill="#2e7d32">2/3</tspan>
              </text>
              <text x="160" y="103" fontSize="10" fontWeight="bold" fill="#4a148c" textAnchor="middle">Balik pecahan pembagi, lalu ubah jadi perkalian!</text>
            </svg>
          );
        default:
          break;
      }
    }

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
    <div className="min-h-screen text-[#1A1A2E] font-sans p-6 md:p-12 flex flex-col items-center justify-start md:justify-center relative overflow-y-auto">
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
            <span className="font-extrabold text-sm uppercase tracking-wider text-blue-900">Buku Catatan Kasus</span>
          </div>
          <span className="text-xs bg-white border-2 border-black rounded-full px-3 py-1 font-bold shadow-sm uppercase">
            📍 {mission.locationName}
          </span>
        </PlayfulCard>
 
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
                   {displayMaterial.concept}
                 </h2>
                 <div className="h-1.5 w-20 bg-indigo-500 rounded-full mt-2 border border-black/10"></div>
               </div>
 
               {/* Concept / Explanation Section */}
               <div className="p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl shadow-sm">
                 <h4 className="font-bold text-indigo-300 text-sm mb-1">💡 Penjelasan Konsep</h4>
                 <p className="text-[18px] text-slate-200 leading-relaxed font-extrabold">
                   {displayMaterial.explanation}
                 </p>
               </div>
 
               {/* Examples Section */}
               <div className="p-4 bg-amber-950/30 border border-amber-500/30 rounded-2xl shadow-sm">
                 <h4 className="font-bold text-amber-300 text-sm mb-1 flex items-center gap-1">📝 Contoh Nyata:</h4>
                 <p className="text-[18px] text-slate-200 leading-relaxed font-extrabold">
                   {displayMaterial.example}
                 </p>
               </div>
 
               {/* Dynamic SVG Illustration Card */}
               <div className="p-4 bg-emerald-950/30 border border-emerald-500/35 rounded-3xl shadow-sm flex flex-col items-center">
                 <span className="text-[9px] font-black text-emerald-400 uppercase tracking-wider mb-2 self-start flex items-center gap-1">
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
            initialPertemuan={initialPertemuan}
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
