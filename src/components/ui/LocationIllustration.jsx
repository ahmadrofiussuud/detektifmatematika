import React from 'react';

export const LocationIllustration = ({ locationId, className = '' }) => {
  const id = locationId || "1-0";

  switch (id) {
    // 1. Lumbung Desa Padi
    case "1-0":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e0f2f1] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Sky */}
          <rect width="300" height="120" fill="#80deea" />
          {/* Sun */}
          <circle cx="260" cy="40" r="20" fill="#ffeb3b" stroke="black" strokeWidth="2" />
          {/* Clouds */}
          <path d="M 30,50 C 30,35 50,35 60,45 C 70,35 85,45 85,55 L 20,55 Z" fill="white" stroke="black" strokeWidth="2" />
          <path d="M 180,60 C 180,45 200,45 210,55 C 220,45 235,55 235,65 L 170,65 Z" fill="white" stroke="black" strokeWidth="2" />
          
          {/* Mountains/Hills */}
          <path d="M -20,120 L 70,80 L 160,120 Z" fill="#4caf50" stroke="black" strokeWidth="2" />
          <path d="M 100,120 L 180,70 L 260,120 Z" fill="#388e3c" stroke="black" strokeWidth="2" />

          {/* Lumbung Kayu */}
          <rect x="180" y="90" width="50" height="40" fill="#a1887f" stroke="black" strokeWidth="2" />
          <polygon points="175,90 205,70 235,90" fill="#d84315" stroke="black" strokeWidth="2" />
          <rect x="195" y="105" width="20" height="25" fill="#5d4037" stroke="black" strokeWidth="2" />

          {/* Sawah */}
          <rect y="120" width="300" height="80" fill="#a5d6a7" />
          <path d="M 0,140 Q 75,130 150,140 T 300,135" fill="none" stroke="#2e7d32" strokeWidth="2" />
          <path d="M 0,165 Q 75,155 150,165 T 300,160" fill="none" stroke="#2e7d32" strokeWidth="2.5" />

          {/* 3 Tanaman Padi */}
          <g transform="translate(40, 140)">
            <path d="M0,30 Q-10,10 -5,0 M0,30 Q10,10 5,0 M0,30 Q0,5 0,-5" fill="none" stroke="#2e7d32" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="0" cy="-5" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
          </g>
          <g transform="translate(120, 150)">
            <path d="M0,30 Q-10,10 -5,0 M0,30 Q10,10 5,0 M0,30 Q0,5 0,-5" fill="none" stroke="#2e7d32" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="0" cy="-5" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
          </g>
          <g transform="translate(240, 145)">
            <path d="M0,30 Q-10,10 -5,0 M0,30 Q10,10 5,0 M0,30 Q0,5 0,-5" fill="none" stroke="#2e7d32" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="5" cy="0" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
            <circle cx="0" cy="-5" r="3" fill="#ffd54f" stroke="black" strokeWidth="1" />
          </g>
        </svg>
      );

    // 2. Pasar Beringharjo
    case "1-1":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#fff8e1] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Background Wall */}
          <rect width="300" height="110" fill="#ffe0b2" />
          <rect y="110" width="300" height="90" fill="#cfd8dc" stroke="black" strokeWidth="2" />

          {/* 3 Lapak Pasar dengan Atap Segitiga */}
          {/* Lapak 1 - Merah */}
          <g transform="translate(20, 30)">
            <polygon points="0,40 25,10 50,40" fill="#e57373" stroke="black" strokeWidth="2" />
            <rect x="5" y="40" width="40" height="40" fill="#8d6e63" stroke="black" strokeWidth="2" />
            <circle cx="15" cy="55" r="5" fill="#f44336" stroke="black" strokeWidth="1" />
            <circle cx="35" cy="55" r="5" fill="#f44336" stroke="black" strokeWidth="1" />
            <text x="18" y="75" fontSize="10">🍎</text>
          </g>

          {/* Lapak 2 - Kuning */}
          <g transform="translate(125, 20)">
            <polygon points="0,45 25,15 50,45" fill="#fff176" stroke="black" strokeWidth="2" />
            <rect x="5" y="45" width="40" height="45" fill="#b0bec5" stroke="black" strokeWidth="2" />
            {/* Pedagang berkerudung */}
            <circle cx="25" cy="57" r="8" fill="#ffcc80" stroke="black" strokeWidth="1.5" />
            <path d="M 17,62 Q 25,52 33,62 Z" fill="#ab47bc" stroke="black" strokeWidth="1.5" />
            <text x="18" y="85" fontSize="10">🍌</text>
          </g>

          {/* Lapak 3 - Hijau */}
          <g transform="translate(230, 30)">
            <polygon points="0,40 25,10 50,40" fill="#81c784" stroke="black" strokeWidth="2" />
            <rect x="5" y="40" width="40" height="40" fill="#8d6e63" stroke="black" strokeWidth="2" />
            <circle cx="15" cy="55" r="5" fill="#ff9800" stroke="black" strokeWidth="1" />
            <circle cx="35" cy="55" r="5" fill="#ff9800" stroke="black" strokeWidth="1" />
            <text x="18" y="75" fontSize="10">🍊</text>
          </g>

          <text x="100" y="180" fontSize="11" fontWeight="bold" fill="#1a1a2e">Pasar Tradisional Beringharjo 🛍️</text>
        </svg>
      );

    // 3. Pantai Parangtritis
    case "1-2":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#eceff1] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Sky */}
          <rect width="300" height="100" fill="#e0f7fa" />
          
          {/* 3 Burung Camar Terbang */}
          <path d="M 50,30 Q 55,20 60,30 Q 65,20 70,30" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
          <path d="M 130,20 Q 135,10 140,20 Q 145,10 150,20" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
          <path d="M 230,35 Q 235,25 240,35 Q 245,25 250,35" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />

          {/* Pasir Kuning di bawah */}
          <rect y="130" width="300" height="70" fill="#fff59d" stroke="black" strokeWidth="2" />
          
          {/* 2 Batu Karang Hitam */}
          <path d="M -10,140 Q 20,80 50,140 Z" fill="#37474f" stroke="black" strokeWidth="2" />
          <path d="M 240,150 Q 270,90 310,150 Z" fill="#263238" stroke="black" strokeWidth="2" />

          {/* Ombak Biru-Hijau Bertingkat */}
          <path d="M 20,130 Q 60,110 100,130 T 180,130 T 260,130 T 320,130 L 320,160 L 20,160 Z" fill="#4dd0e1" stroke="black" strokeWidth="2" />
          <path d="M -20,145 Q 30,125 80,145 T 180,145 T 280,145 L 280,170 L -20,170 Z" fill="#00acc1" stroke="black" strokeWidth="2" />
        </svg>
      );

    // 4. Pasar Terapung Lok Baintan
    case "2-0":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e0f7fa] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Sky */}
          <rect width="300" height="70" fill="#b2ebf2" />
          {/* Sungai Biru Lebar */}
          <rect y="70" width="300" height="130" fill="#4fc3f7" stroke="black" strokeWidth="2" />

          {/* River Waves details */}
          <path d="M 10,100 Q 50,90 90,100 M 150,120 Q 190,110 230,120 M 60,150 Q 100,140 140,150" fill="none" stroke="#0288d1" strokeWidth="2" />

          {/* 3 Perahu Kayu Cokelat */}
          {/* Perahu 1 */}
          <g transform="translate(30, 85)">
            <path d="M 10,20 L 70,20 L 60,32 L 20,32 Z" fill="#8d6e63" stroke="black" strokeWidth="2" />
            <circle cx="40" cy="12" r="6" fill="#ffcc80" stroke="black" strokeWidth="1.5" />
            <path d="M 34,16 L 46,16 L 40,5 Z" fill="#e040fb" stroke="black" strokeWidth="1.5" />
            <text x="18" y="18" fontSize="8">🍌</text>
          </g>

          {/* Perahu 2 */}
          <g transform="translate(115, 115)">
            <path d="M 10,20 L 80,20 L 70,32 L 20,32 Z" fill="#a1887f" stroke="black" strokeWidth="2" />
            <circle cx="45" cy="12" r="6" fill="#ffcc80" stroke="black" strokeWidth="1.5" />
            <path d="M 39,16 L 51,16 L 45,5 Z" fill="#00e676" stroke="black" strokeWidth="1.5" />
            <text x="22" y="18" fontSize="8">🍊</text>
            <text x="56" y="18" fontSize="8">🐟</text>
          </g>

          {/* Perahu 3 */}
          <g transform="translate(200, 75)">
            <path d="M 10,20 L 70,20 L 60,32 L 20,32 Z" fill="#8d6e63" stroke="black" strokeWidth="2" />
            <circle cx="40" cy="12" r="6" fill="#ffcc80" stroke="black" strokeWidth="1.5" />
            <path d="M 34,16 L 46,16 L 40,5 Z" fill="#ff9100" stroke="black" strokeWidth="1.5" />
            <text x="22" y="18" fontSize="8">🍍</text>
          </g>
        </svg>
      );

    // 5. Tanjung Puting
    case "2-1":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e8f5e9] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Hutan Lebar */}
          <rect width="300" height="140" fill="#c8e6c9" />
          {/* Sungai Cokelat di bawah */}
          <rect y="140" width="300" height="60" fill="#a1887f" stroke="black" strokeWidth="2" />

          {/* Big Trees left and right */}
          <path d="M -20,140 L 40,30 L 70,140 Z" fill="#2e7d32" stroke="black" strokeWidth="2" />
          <path d="M 230,140 L 260,20 L 320,140 Z" fill="#1b5e20" stroke="black" strokeWidth="2" />

          {/* Branches */}
          <line x1="40" y1="70" x2="110" y2="70" stroke="black" strokeWidth="4" strokeLinecap="round" />
          <line x1="260" y1="60" x2="190" y2="60" stroke="black" strokeWidth="4" strokeLinecap="round" />

          {/* 2 Orangutan cokelat lucu */}
          <g transform="translate(80, 50)">
            {/* Body */}
            <circle cx="15" cy="15" r="10" fill="#d84315" stroke="black" strokeWidth="1.5" />
            <circle cx="15" cy="10" r="7" fill="#ff8a65" stroke="black" strokeWidth="1.2" />
            {/* Arms hanging */}
            <path d="M 5,10 Q -5,0 -10,-10" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M 25,10 Q 30,15 32,22" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
          </g>

          <g transform="translate(180, 35)">
            <circle cx="15" cy="15" r="10" fill="#d84315" stroke="black" strokeWidth="1.5" />
            <circle cx="15" cy="10" r="7" fill="#ff8a65" stroke="black" strokeWidth="1.2" />
            <path d="M 25,10 Q 35,0 40,-10" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <path d="M 5,10 Q 0,15 -2,22" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    // 6. Sungai Mahakam
    case "2-2":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e1f5fe] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Background hills */}
          <path d="M -10,120 Q 80,60 180,120 Z" fill="#81c784" stroke="black" strokeWidth="2" />
          <path d="M 120,120 Q 220,70 310,120 Z" fill="#4caf50" stroke="black" strokeWidth="2" />

          {/* Sungai berkelok */}
          <rect y="110" width="300" height="90" fill="#0288d1" stroke="black" strokeWidth="2" />
          <path d="M 0,110 Q 150,150 300,110" fill="none" stroke="black" strokeWidth="3" />

          {/* Nipah/Bambu Trees */}
          <g transform="translate(10, 60)">
            <path d="M 10,60 L 5,-10" stroke="#33691e" strokeWidth="3" strokeLinecap="round" />
            <path d="M 10,60 L 25,10" stroke="#33691e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 10,60 L -10,15" stroke="#33691e" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="translate(260, 50)">
            <path d="M 10,60 L 15,-10" stroke="#33691e" strokeWidth="3" strokeLinecap="round" />
            <path d="M 10,60 L -5,5" stroke="#33691e" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Buaya kecil di tepi */}
          <g transform="translate(80, 130)">
            <path d="M 10,15 L 60,15 C 50,0 20,0 10,15" fill="#1b5e20" stroke="black" strokeWidth="2" />
            <circle cx="20" cy="8" r="2" fill="yellow" />
            <path d="M 55,15 Q 65,22 75,15" stroke="black" strokeWidth="2" fill="none" />
          </g>

          {/* Perahu nelayan */}
          <g transform="translate(180, 115)">
            <path d="M 5,10 L 45,10 L 38,18 L 12,18 Z" fill="#a1887f" stroke="black" strokeWidth="1.5" />
            <line x1="25" y1="10" x2="25" y2="0" stroke="black" strokeWidth="1.5" />
            <polygon points="25,0 35,5 25,8" fill="white" stroke="black" strokeWidth="1" />
          </g>
        </svg>
      );

    // 7. Danau Toba
    case "3-0":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e0f7fa] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Pegunungan di belakang */}
          <path d="M -30,110 L 80,40 L 190,110 Z" fill="#4caf50" stroke="black" strokeWidth="2" />
          <path d="M 110,110 L 220,30 L 330,110 Z" fill="#2e7d32" stroke="black" strokeWidth="2" />

          {/* Danau Toba */}
          <rect y="100" width="300" height="100" fill="#00b0ff" stroke="black" strokeWidth="2" />

          {/* Pulau Samosir di tengah */}
          <path d="M 100,130 C 120,115 180,115 200,130 L 190,145 L 110,145 Z" fill="#81c784" stroke="black" strokeWidth="1.5" />

          {/* Rumah Adat Batak atap melengkung merah di tepi */}
          <g transform="translate(30, 110)">
            <rect x="10" y="20" width="30" height="20" fill="#8d6e63" stroke="black" strokeWidth="1.5" />
            {/* Melengkung Tanduk roof */}
            <path d="M 0,20 Q 25,-10 50,20 Q 25,12 0,20 Z" fill="#d84315" stroke="black" strokeWidth="1.5" />
            <rect x="22" y="28" width="6" height="12" fill="#3e2723" />
          </g>
        </svg>
      );

    // 8. Raja Ampat (Wayag)
    case "3-1":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto bg-[#e0f7fa] rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Laut jernih */}
          <rect width="300" height="200" fill="#4de0e1" />
          
          {/* 5 Pulau Karst Hijau Kecil */}
          <circle cx="50" cy="110" r="25" fill="#00acc1" stroke="black" strokeWidth="2" />
          <circle cx="50" cy="100" r="20" fill="#4caf50" stroke="black" strokeWidth="2" />
          
          <circle cx="120" cy="90" r="30" fill="#00acc1" stroke="black" strokeWidth="2" />
          <circle cx="120" cy="80" r="25" fill="#4caf50" stroke="black" strokeWidth="2" />

          <circle cx="200" cy="120" r="20" fill="#00acc1" stroke="black" strokeWidth="2" />
          <circle cx="200" cy="112" r="16" fill="#4caf50" stroke="black" strokeWidth="2" />

          <circle cx="260" cy="95" r="22" fill="#00acc1" stroke="black" strokeWidth="2" />
          <circle cx="260" cy="87" r="18" fill="#4caf50" stroke="black" strokeWidth="2" />

          <circle cx="280" cy="135" r="18" fill="#00acc1" stroke="black" strokeWidth="2" />
          <circle cx="280" cy="129" r="14" fill="#4caf50" stroke="black" strokeWidth="2" />

          {/* Ikan warna-warni tropis di bawah air */}
          <g transform="translate(80, 150)">
            <path d="M 0,5 L 12,0 L 12,10 Z" fill="#ff1744" />
            <ellipse cx="-8" cy="5" rx="8" ry="5" fill="#ff1744" stroke="black" strokeWidth="1" />
          </g>
          <g transform="translate(160, 160)">
            <path d="M 0,5 L 12,0 L 12,10 Z" fill="#ffeb3b" />
            <ellipse cx="-8" cy="5" rx="8" ry="5" fill="#ffeb3b" stroke="black" strokeWidth="1" />
          </g>
          <g transform="translate(220, 145)">
            <path d="M 0,5 L 12,0 L 12,10 Z" fill="#d500f9" />
            <ellipse cx="-8" cy="5" rx="8" ry="5" fill="#d500f9" stroke="black" strokeWidth="1" />
          </g>
        </svg>
      );

    // 9. Puncak Jayawijaya
    case "3-2":
      return (
        <svg viewBox="0 0 300 200" className={`w-full h-auto rounded-2xl border-3 border-black playful-shadow-sm ${className}`}>
          {/* Gradient-like Sky - Cold Blue-Purple */}
          <defs>
            <linearGradient id="coldSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#311b92" />
              <stop offset="60%" stopColor="#1a237e" />
              <stop offset="100%" stopColor="#0d47a1" />
            </linearGradient>
          </defs>
          <rect width="300" height="200" fill="url(#coldSky)" />

          {/* Bintang-bintang kecil */}
          <circle cx="30" cy="30" r="1.5" fill="white" />
          <circle cx="80" cy="15" r="1" fill="white" />
          <circle cx="150" cy="40" r="1.5" fill="white" />
          <circle cx="210" cy="20" r="1" fill="white" />
          <circle cx="270" cy="45" r="2" fill="white" />

          {/* Gunung Tinggi Curam */}
          <path d="M 20,200 L 130,40 L 220,200 Z" fill="#37474f" stroke="black" strokeWidth="2" />
          <path d="M 120,200 L 210,60 L 290,200 Z" fill="#263238" stroke="black" strokeWidth="2" />

          {/* Salju Putih di Puncak */}
          <polygon points="130,40 105,75 120,70 130,85 140,70 155,75" fill="white" stroke="black" strokeWidth="1.5" />
          <polygon points="210,60 190,95 200,90 210,105 220,90 230,95" fill="white" stroke="black" strokeWidth="1.5" />

          {/* Cemara Hijau di Lereng */}
          <g transform="translate(40, 160)">
            <polygon points="10,0 0,15 20,15" fill="#004d40" stroke="black" strokeWidth="1" />
            <polygon points="10,-8 2,7 18,7" fill="#004d40" stroke="black" strokeWidth="1" />
            <rect x="8" y="15" width="4" height="8" fill="#3e2723" />
          </g>
          <g transform="translate(70, 165)">
            <polygon points="10,0 0,15 20,15" fill="#004d40" stroke="black" strokeWidth="1" />
            <polygon points="10,-8 2,7 18,7" fill="#004d40" stroke="black" strokeWidth="1" />
            <rect x="8" y="15" width="4" height="8" fill="#3e2723" />
          </g>
          <g transform="translate(250, 160)">
            <polygon points="10,0 0,15 20,15" fill="#004d40" stroke="black" strokeWidth="1" />
            <polygon points="10,-8 2,7 18,7" fill="#004d40" stroke="black" strokeWidth="1" />
            <rect x="8" y="15" width="4" height="8" fill="#3e2723" />
          </g>
        </svg>
      );

    default:
      return null;
  }
};

export default LocationIllustration;
