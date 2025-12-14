import React from 'react';
import { motion } from 'framer-motion';

const StartButton = ({ onStart, disabled }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            disabled={disabled}
            className={`
        relative w-48 h-48 rounded-full 
        border-4 border-ook-cyan/20
        bg-transparent text-ook-cyan
        flex items-center justify-center
        text-4xl font-light tracking-widest
        group overflow-hidden transition-all duration-300
        hover:border-ook-cyan hover:shadow-[0_0_50px_rgba(0,238,238,0.3)]
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
        >
            <span className="z-10 group-hover:font-normal transition-all">GO</span>

            {/* Ripple effect background */}
            <div className="absolute inset-0 rounded-full border border-ook-cyan/30 animate-ping opacity-20" />
        </motion.button>
    );
};

export default StartButton;
