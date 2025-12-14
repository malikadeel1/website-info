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

const Results = ({ ping, jitter, download, upload }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 py-8 px-6 bg-ook-panel/50 backdrop-blur-sm rounded-xl border border-white/5 shadow-2xl"
        >
            <ResultItem
                icon={FaExchangeAlt}
                label="Ping"
                value={ping}
                unit="ms"
                color="text-yellow-400"
            />
            {/* Jitter is often useful too */}
            {/* <ResultItem icon={FaExchangeAlt} label="Jitter" value={jitter} unit="ms" color="text-yellow-400" /> */}

            <ResultItem
                icon={FaArrowDown}
                label="Download"
                value={download?.toFixed(1) || 0}
                unit="Mbps"
                color="text-ook-cyan"
            />

            <ResultItem
                icon={FaArrowUp}
                label="Upload"
                value={upload?.toFixed(1) || 0}
                unit="Mbps"
                color="text-ook-purple"
            />
        </motion.div>
    );
};

export default Results;
