import React from 'react';
import { motion } from 'framer-motion';

export const MascotDisplay = ({ 
  expression = 'idle', 
  className = '',
  size = 'md'
}) => {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48'
  };

  // 1. CHOOSE RAKA EYE PATHS BASED ON MOOD
  const renderEyes = () => {
    switch (expression) {
      case 'happy':
      case 'celebrating':
        // Happy arch eyes (^ ^)
        return (
          <>
            <path d="M 30,42 Q 35,35 40,42" stroke="black" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 50,42 Q 55,35 60,42" stroke="black" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        );
      case 'thinking':
        // One curious eyebrow, one slightly narrowed eye
        return (
          <>
            <path d="M 28,34 Q 35,28 42,34" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <circle cx="34" cy="42" r="6" fill="black" />
            <circle cx="36" cy="40" r="2" fill="white" />
            
            <path d="M 48,36 Q 55,36 62,36" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
            <ellipse cx="55" cy="43" rx="5" ry="3.5" fill="black" />
          </>
        );
      case 'sad':
        // Downturned worried/sad eyes (\ /)
        return (
          <>
            <path d="M 28,36 L 40,42" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <path d="M 62,36 L 50,42" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="34" cy="46" rx="4" ry="2" fill="black" opacity="0.6" />
            <ellipse cx="56" cy="46" rx="4" ry="2" fill="black" opacity="0.6" />
          </>
        );
      case 'idle':
      default:
        // Huge round sparkling eyes
        return (
          <>
            <circle cx="32" cy="42" r="7" fill="black" />
            <circle cx="30" cy="39" r="2.5" fill="white" />
            <circle cx="34" cy="44" r="1" fill="white" />
            
            <circle cx="58" cy="42" r="7" fill="black" />
            <circle cx="56" cy="39" r="2.5" fill="white" />
            <circle cx="60" cy="44" r="1" fill="white" />
          </>
        );
    }
  };

  // 2. CHOOSE RAKA BEAK PATH BASED ON MOOD
  const renderBeak = () => {
    switch (expression) {
      case 'happy':
      case 'celebrating':
        // Open smiling beak
        return (
          <path d="M 40,48 L 50,58 L 48,48 Z" fill="#FF5722" stroke="black" strokeWidth="2" strokeLinejoin="round" />
        );
      case 'sad':
        // Downturned tiny sad beak
        return (
          <path d="M 41,52 Q 45,46 49,52 Z" fill="#FF9800" stroke="black" strokeWidth="2.5" />
        );
      case 'thinking':
        // Tilted slightly compressed beak
        return (
          <path d="M 40,49 Q 45,52 48,47 L 42,46 Z" fill="#FF9800" stroke="black" strokeWidth="2" />
        );
      case 'idle':
      default:
        // Cute standard triangle beak
        return (
          <path d="M 40,47 L 50,47 L 45,55 Z" fill="#FF9800" stroke="black" strokeWidth="2" strokeLinejoin="round" />
        );
    }
  };

  // 3. WINGS ROTATION BASED ON MOOD
  const wingLeftRotate = expression === 'celebrating' ? -40 : expression === 'sad' ? 20 : 0;
  const wingRightRotate = expression === 'celebrating' ? 40 : expression === 'sad' ? -20 : 0;

  // 4. FRAMER MOTION ANIMATION SPECIFICATION
  const getAnimation = () => {
    switch (expression) {
      case 'celebrating':
        return {
          y: [0, -15, 0],
          rotate: [0, 5, -5, 0],
          transition: { repeat: Infinity, duration: 0.6, ease: 'easeInOut' }
        };
      case 'happy':
        return {
          y: [0, -25, 0],
          scale: [1, 1.05, 1],
          transition: { repeat: Infinity, duration: 0.8, type: 'spring', bounce: 0.5 }
        };
      case 'thinking':
        return {
          rotate: [0, 3, -3, 0],
          y: [0, -2, 0],
          transition: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' }
        };
      case 'sad':
        return {
          x: [0, -3, 3, -3, 3, 0],
          y: [0, 2, 0],
          transition: { repeat: Infinity, duration: 0.7 }
        };
      case 'idle':
      default:
        return {
          y: [0, -5, 0],
          transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        };
    }
  };

  return (
    <motion.div
      animate={getAnimation()}
      className={`relative shrink-0 flex items-center justify-center ${sizes[size]} ${className}`}
    >
      {/* Dynamic inline SVG of RAKA the Cendrawasih Bird */}
      <svg 
        viewBox="0 0 100 110" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        {/* Long curly Cendrawasih feathers (Papua pride!) */}
        <motion.path 
          animate={expression === 'celebrating' ? { rotate: [0, 5, -5, 0] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          d="M 45,85 C 45,95 25,115 15,108 C 5,100 18,90 28,88" 
          stroke="#FF7043" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          fill="none" 
        />
        <motion.path 
          animate={expression === 'celebrating' ? { rotate: [0, -5, 5, 0] } : {}}
          transition={{ repeat: Infinity, duration: 1.2 }}
          d="M 55,85 C 55,95 75,115 85,108 C 95,100 82,90 72,88" 
          stroke="#FF7043" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          fill="none" 
        />

        {/* Detective Sherlock Hat */}
        <path d="M 26,32 C 26,12 74,12 74,32 Z" fill="#8D6E63" stroke="black" strokeWidth="2.5" />
        {/* Visor / Brim */}
        <path d="M 20,32 Q 50,26 80,32 Q 82,36 80,36 Q 50,30 20,36 Q 18,36 20,32 Z" fill="#5D4037" stroke="black" strokeWidth="2" />
        {/* Ribbon Bow on top */}
        <circle cx="50" cy="14" r="3" fill="#D7CCC8" stroke="black" strokeWidth="1.5" />
        <path d="M 46,14 C 44,11 48,9 50,14 C 52,9 56,11 54,14 C 54,17 50,17 50,14 Z" fill="#5D4037" stroke="black" strokeWidth="1.5" />

        {/* Main Body (Golden Yellow Circle) */}
        <circle cx="50" cy="55" r="32" fill="#FFD54F" stroke="black" strokeWidth="3" />

        {/* Inner Breast Patch (Emerald Green / Light Orange chest) */}
        <path d="M 28,58 C 28,78 72,78 72,58 Z" fill="#81C784" stroke="black" strokeWidth="2" />

        {/* Left Wing */}
        <motion.path 
          animate={{ rotate: wingLeftRotate }}
          originX="0.2"
          originY="0.5"
          d="M 20,50 C 10,50 8,65 18,72 C 22,75 24,65 24,55 Z" 
          fill="#FFB74D" 
          stroke="black" 
          strokeWidth="2.5" 
          strokeLinejoin="round"
        />

        {/* Right Wing */}
        <motion.path 
          animate={{ rotate: wingRightRotate }}
          originX="0.8"
          originY="0.5"
          d="M 80,50 C 90,50 92,65 82,72 C 78,75 76,65 76,55 Z" 
          fill="#FFB74D" 
          stroke="black" 
          strokeWidth="2.5" 
          strokeLinejoin="round"
        />

        {/* Cute Feet */}
        <path d="M 42,86 L 40,94 M 42,90 L 46,94 M 42,86 L 42,94" stroke="black" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 58,86 L 56,94 M 58,90 L 62,94 M 58,86 L 58,94" stroke="black" strokeWidth="3.5" strokeLinecap="round" />

        {/* Eyes (expresif) */}
        {renderEyes()}

        {/* Beak */}
        {renderBeak()}

        {/* Cute rosy cheeks */}
        {expression !== 'sad' && (
          <>
            <circle cx="24" cy="50" r="3" fill="#FF8A80" opacity="0.6" />
            <circle cx="66" cy="50" r="3" fill="#FF8A80" opacity="0.6" />
          </>
        )}

        {/* Detective Magnifying Glass */}
        {/* Glass Handle */}
        <line x1="20" y1="70" x2="10" y2="85" stroke="#5D4037" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="20" y1="70" x2="10" y2="85" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
        {/* Glass Ring (Frame) */}
        <circle cx="28" cy="62" r="11" fill="none" stroke="black" strokeWidth="3" />
        <circle cx="28" cy="62" r="9.5" fill="#E0F7FA" opacity="0.4" stroke="#80DEEA" strokeWidth="1" />
        {/* Glass highlight */}
        <path d="M 23,59 A 7 7 0 0 1 31,55" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Decorative stars under celebrating mood */}
      {expression === 'celebrating' && (
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute top-0 left-2 text-xs animate-ping">✨</span>
          <span className="absolute bottom-0 right-2 text-xs animate-ping" style={{ animationDelay: '0.3s' }}>✨</span>
        </div>
      )}
    </motion.div>
  );
};
export default MascotDisplay;
