import React from 'react';
import { motion } from 'framer-motion';
import { FaExchangeAlt, FaArrowDown, FaArrowUp } from 'react-icons/fa';

const ResultItem = ({ icon: Icon, label, value, unit, color }) => (
    <div className="flex flex-col items-center p-4 min-w-[120px]">
        <div className="flex items-center space-x-2 text-gray-400 mb-1 text-sm font-semibold uppercase tracking-wider">
            <Icon className={color} />
            <span>{label}</span>
        </div>
        <div className="text-3xl font-bold font-mono text-white">
            {value === 0 && label !== 'Ping' && label !== 'Jitter' ? '-' : value}
            <span className="text-lg font-normal text-gray-500 ml-1">{unit}</span>
        </div>
    </div>
);

const Results = ({ data, onRestart }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-white dark:bg-ook-panel rounded-2xl p-8 border border-gray-200 dark:border-white/10 shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-ook-cyan to-purple-500"></div>

            <h2 className="text-3xl font-black italic text-center mb-8 text-gray-900 dark:text-white tracking-widest">TEST RESULTS</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <div className="text-center group">
                    <span className="block text-gray-400 text-xs font-bold tracking-widest mb-2 group-hover:text-ook-cyan transition-colors">DOWNLOAD</span>
                    <span className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white font-mono tracking-tighter">
                        {Number(data.download).toFixed(2)}
                    </span>
                    <span className="text-sm text-ook-cyan ml-1">Mbps</span>
                </div>

                <div className="text-center group">
                    <span className="block text-gray-400 text-xs font-bold tracking-widest mb-2 group-hover:text-purple-500 transition-colors">UPLOAD</span>
                    <span className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white font-mono tracking-tighter">
                        {Number(data.upload).toFixed(2)}
                    </span>
                    <span className="text-sm text-purple-500 ml-1">Mbps</span>
                </div>

                <div className="text-center group">
                    <span className="block text-gray-400 text-xs font-bold tracking-widest mb-2 group-hover:text-white transition-colors">PING</span>
                    <span className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white font-mono tracking-tighter">
                        {Math.round(data.ping)}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">ms</span>
                </div>
            </div>
        </motion.div>
    );
};

export default Results;
