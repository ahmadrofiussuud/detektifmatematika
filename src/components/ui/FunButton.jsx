import React from 'react';
import { motion } from 'framer-motion';

export const FunButton = ({
  children,
  onClick,
  variant = 'green', // green, yellow, red, blue
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const variantClass = {
    green: 'fun-btn-green',
    yellow: 'fun-btn-yellow',
    red: 'fun-btn-red',
    blue: 'fun-btn-blue'
  }[variant] || 'fun-btn-green';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.03 } : {}}
      whileTap={!disabled ? { y: 4 } : {}}
      className={`fun-btn px-6 py-3.5 rounded-[16px] text-base sm:text-lg select-none min-h-[44px] outline-none active:outline-none focus:outline-none transition-all duration-75 text-white font-extrabold ${variantClass} ${disabled ? 'opacity-50 grayscale cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default FunButton;
