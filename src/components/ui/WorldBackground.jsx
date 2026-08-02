import React from 'react';

export const WorldBackground = ({ worldId }) => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#070a13]">
      {/* Sleek Neon Glow Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-[30%] h-[30%] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

      {/* Detective HUD Blueprint Grid Overlay */}
      <svg viewBox="0 0 800 600" className="w-full h-full object-cover opacity-20" preserveAspectRatio="none">
        <defs>
          <pattern id="hud-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
            <circle cx="0" cy="0" r="1.5" fill="rgba(99, 102, 241, 0.3)" />
          </pattern>
        </defs>
        
        {/* Background Grid */}
        <rect width="100%" height="100%" fill="url(#hud-grid)" />

        {/* Blueprint Radar / Circles */}
        <circle cx="400" cy="300" r="220" fill="none" stroke="rgba(99, 102, 241, 0.1)" strokeWidth="1.5" strokeDasharray="5, 10" />
        <circle cx="400" cy="300" r="150" fill="none" stroke="rgba(99, 102, 241, 0.12)" strokeWidth="2" />
        <circle cx="400" cy="300" r="80" fill="none" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="1" />
        
        {/* Radar Crosshairs */}
        <line x1="100" y1="300" x2="700" y2="300" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="1.5" strokeDasharray="3, 6" />
        <line x1="400" y1="50" x2="400" y2="550" stroke="rgba(99, 102, 241, 0.08)" strokeWidth="1.5" strokeDasharray="3, 6" />

        {/* Floating Detective Case Clue Nodes */}
        <g stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1.5" strokeDasharray="4, 4">
          <line x1="150" y1="200" x2="250" y2="120" />
          <line x1="250" y1="120" x2="450" y2="180" />
          <line x1="450" y1="180" x2="520" y2="380" />
          <line x1="520" y1="380" x2="380" y2="480" />
        </g>

        <circle cx="150" cy="200" r="6" fill="#10b981" className="animate-ping" style={{ animationDuration: '3s' }} />
        <circle cx="150" cy="200" r="4" fill="#10b981" />
        
        <circle cx="250" cy="120" r="4" fill="#6366f1" />
        
        <circle cx="450" cy="180" r="6" fill="#f59e0b" className="animate-ping" style={{ animationDuration: '4s' }} />
        <circle cx="450" cy="180" r="4" fill="#f59e0b" />
        
        <circle cx="520" cy="380" r="4" fill="#ec4899" />
        <circle cx="380" cy="480" r="4" fill="#10b981" />

        {/* Tiny math formula shapes/decorations */}
        <text x="60" y="80" fill="rgba(99, 102, 241, 0.15)" fontSize="18" fontFamily="monospace">f(x) = ax + b</text>
        <text x="680" y="520" fill="rgba(99, 102, 241, 0.15)" fontSize="18" fontFamily="monospace">Σ(x) = ?</text>
        <text x="700" y="150" fill="rgba(99, 102, 241, 0.15)" fontSize="18" fontFamily="monospace">x + y = 10</text>
        <text x="80" y="500" fill="rgba(99, 102, 241, 0.15)" fontSize="18" fontFamily="monospace">π ≈ 3.14</text>
      </svg>
    </div>
  );
};

export default WorldBackground;
