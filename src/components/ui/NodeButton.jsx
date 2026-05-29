import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';

export const NodeButton = ({ 
  node, 
  isSolved, 
  onClick, 
  index,
  emoji = '❓' 
}) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={!isSolved ? { scale: 1.05, y: -4 } : {}}
      whileTap={!isSolved ? { scale: 0.95 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 15, delay: index * 0.1 }}
      onClick={!isSolved ? onClick : undefined}
      className={`relative w-24 h-24 rounded-full border-3 flex flex-col items-center justify-center transition-all duration-200
        ${isSolved 
          ? 'border-emerald-600 bg-emerald-100 text-emerald-800 shadow-md cursor-default' 
          : 'border-black bg-white shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000]'
        }`}
    >
      {/* Small marker badge */}
      <span className="absolute -top-2 -left-2 bg-yellow-300 border-2 border-black rounded-full px-2 py-0.5 text-[9px] font-black shadow-sm">
        POS {index + 1}
      </span>

      {/* Main Inner Content */}
      <div className="flex items-center justify-center mt-1">
        {isSolved ? (
          <Check className="w-10 h-10 stroke-[3.5] text-emerald-600 animate-pulse" />
        ) : (
          <span className="text-4xl animate-bounce" style={{ animationDuration: '3s' }}>{emoji}</span>
        )}
      </div>

      {/* Title under button */}
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-slate-800 bg-white border border-black rounded-full px-2 py-0.5 shadow-sm whitespace-nowrap uppercase max-w-[120px] overflow-hidden text-ellipsis">
        {node.name.replace("MENGHITUNG ", "").replace("MEMBAGI ", "").replace("REKONSTRUKSI ", "").substring(0, 15)}
      </span>

      {/* Small Lock overlay if solved is false but it is a marker */}
      {!isSolved && (
        <div className="absolute top-0 right-0 w-6 h-6 bg-slate-50 border-2 border-black rounded-full flex items-center justify-center shadow-sm">
          <span className="text-[9px] font-bold">🎯</span>
        </div>
      )}
    </motion.button>
  );
};
export default NodeButton;
