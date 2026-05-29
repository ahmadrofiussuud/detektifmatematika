import React from 'react';

export const WorldBackground = ({ worldId }) => {
  const activeWorld = worldId || 1;

  if (activeWorld === 1) {
    // Dunia 1: Jawa - Sawah & Gunung
    return (
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#FFF9E6]">
        <svg viewBox="0 0 800 600" className="w-full h-full object-cover opacity-35" preserveAspectRatio="none">
          {/* Mountains in Horizon */}
          <path d="M -50 450 L 150 250 L 350 450 Z" fill="#66BB6A" stroke="#2E7D32" strokeWidth="2" />
          <path d="M 200 450 L 450 180 L 700 450 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="2" />
          <path d="M 500 450 L 680 280 L 850 450 Z" fill="#81C784" stroke="#2E7D32" strokeWidth="2" />
          
          {/* Wave of Green Paddy Field at bottom (40% height) */}
          <path d="M -50 420 Q 200 380 400 420 T 850 400 L 850 650 L -50 650 Z" fill="#81C784" stroke="#2E7D32" strokeWidth="3" />
          <path d="M -50 470 Q 150 440 450 480 T 850 450 L 850 650 L -50 650 Z" fill="#66BB6A" stroke="#2E7D32" strokeWidth="3" />
          <path d="M -50 530 Q 250 500 500 540 T 850 510 L 850 650 L -50 650 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="3" />
        </svg>

        {/* Floating clouds drifting using CSS keyframe */}
        <div className="absolute top-[10%] left-[5%] w-[180px] h-[70px] pointer-events-none opacity-40 animate-cloud-drift">
          <svg viewBox="0 0 100 50" fill="white">
            <path d="M 20,35 Q 20,20 35,20 Q 45,10 60,20 Q 75,10 85,25 Q 95,35 85,45 L 15,45 Z" />
          </svg>
        </div>
        <div className="absolute top-[25%] right-[10%] w-[240px] h-[90px] pointer-events-none opacity-45 animate-cloud-drift" style={{ animationDuration: '30s', animationDelay: '-5s' }}>
          <svg viewBox="0 0 100 50" fill="white">
            <path d="M 20,35 Q 20,20 35,20 Q 45,10 60,20 Q 75,10 85,25 Q 95,35 85,45 L 15,45 Z" />
          </svg>
        </div>
      </div>
    );
  }

  if (activeWorld === 2) {
    // Dunia 2: Kalimantan - Hutan Hujan & Kabut
    return (
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#E8F5E9]">
        <svg viewBox="0 0 800 600" className="w-full h-full object-cover opacity-25" preserveAspectRatio="none">
          {/* Layered Silhouettes of forest trees */}
          {/* Layer 3 - Back */}
          <path d="M-50,600 L-50,300 Q50,280 150,310 Q250,330 350,290 Q450,270 550,310 Q650,330 750,290 T850,300 L850,600 Z" fill="#388E3C" />
          <circle cx="100" cy="300" r="40" fill="#388E3C" />
          <circle cx="300" cy="310" r="50" fill="#388E3C" />
          <circle cx="500" cy="290" r="60" fill="#388E3C" />
          <circle cx="700" cy="300" r="45" fill="#388E3C" />

          {/* Layer 2 - Mid */}
          <path d="M-50,600 L-50,380 Q80,360 200,390 Q320,410 440,370 Q560,350 680,390 T850,370 L850,600 Z" fill="#2E7D32" />
          <circle cx="150" cy="380" r="45" fill="#2E7D32" />
          <circle cx="380" cy="390" r="55" fill="#2E7D32" />
          <circle cx="600" cy="370" r="50" fill="#2E7D32" />

          {/* Layer 1 - Front */}
          <path d="M-50,600 L-50,460 Q100,440 250,470 Q400,490 550,450 T850,460 L850,600 Z" fill="#1B5E20" />
          <circle cx="80" cy="460" r="55" fill="#1B5E20" />
          <circle cx="280" cy="470" r="65" fill="#1B5E20" />
          <circle cx="480" cy="450" r="70" fill="#1B5E20" />
          <circle cx="680" cy="465" r="60" fill="#1B5E20" />
        </svg>

        {/* Mist Effect in Middle (Semi-transparent white horizontal band) */}
        <div className="absolute top-[45%] inset-x-0 h-16 bg-white/20 blur-md pointer-events-none"></div>
        <div className="absolute top-[50%] inset-x-0 h-12 bg-white/10 blur-lg pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>
      </div>
    );
  }

  // Dunia 3: Timur Indonesia - Laut & Pulau Karst
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#E3F2FD]">
      <svg viewBox="0 0 800 600" className="w-full h-full object-cover opacity-35" preserveAspectRatio="none">
        {/* Karst Island silhouettes in Horizon */}
        <path d="M 50 400 C 100 320 180 320 220 400 Z" fill="#4DD0E1" />
        <path d="M 180 400 C 230 280 330 280 380 400 Z" fill="#00ACC1" />
        <path d="M 450 400 C 500 300 580 300 630 400 Z" fill="#00838F" />

        {/* Sea waves SVG paths */}
        <path d="M -50 400 C 150 380 250 420 450 400 C 650 380 750 420 850 400 L 850 650 L -50 650 Z" fill="#4FC3F7" stroke="#0288D1" strokeWidth="2.5" />
        <path d="M -50 460 C 100 480 300 440 500 470 C 700 450 750 490 850 460 L 850 650 L -50 650 Z" fill="#29B6F6" stroke="#0288D1" strokeWidth="2.5" />
        <path d="M -50 530 C 150 510 250 550 450 530 C 650 510 750 550 850 530 L 850 650 L -50 650 Z" fill="#039BE5" stroke="#01579B" strokeWidth="3" />
      </svg>

      {/* Floating clouds drifting */}
      <div className="absolute top-[8%] left-[15%] w-[200px] h-[75px] pointer-events-none opacity-40 animate-cloud-drift">
        <svg viewBox="0 0 100 50" fill="white">
          <path d="M 20,35 Q 20,20 35,20 Q 45,10 60,20 Q 75,10 85,25 Q 95,35 85,45 L 15,45 Z" />
        </svg>
      </div>
    </div>
  );
};

export default WorldBackground;
