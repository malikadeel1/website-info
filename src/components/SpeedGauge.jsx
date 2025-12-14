import React from 'react';
import { motion } from 'framer-motion';

const SpeedGauge = ({ value, max = 100, status }) => {
    // Normalize value to 0-1 for rotation
    // Gauge is -90deg to 90deg (180 deg total) or -135 to 135 (270 deg)
    // Let's do Ookla style: ~240 degrees? Start at 150deg, end at 390deg (30deg)

    // Custom arc logic
    const startAngle = 135;
    const endAngle = 405;
    const range = endAngle - startAngle;

    // Logarithmic scale for speed often looks better, but linear for now
    const percentage = Math.min(Math.max(value / max, 0), 1);
    const angle = startAngle + (percentage * range);

    // Ticks generation
    const ticks = [];
    for (let i = 0; i <= 10; i++) {
        const tickAngle = startAngle + (i / 10) * range;
        const isMajor = i % 2 === 0;
        ticks.push({
            angle: tickAngle,
            isMajor,
            label: (max / 10) * i
        });
    }

    // Color based on status
    const getKeyColor = () => {
        if (status === 'download') return '#00eeee'; // Cyan
        if (status === 'upload') return '#692df5'; // Purple
        return '#ffffff';
    };

    const activeColor = getKeyColor();

    return (
        <div className="relative w-80 h-80 flex items-center justify-center">
            {/* SVG Container */}
            <svg className="w-full h-full text-gray-700" viewBox="0 0 400 400">

                {/* Background Arc */}
                {/* Using a path for the arc is tricky without a helper, let's use rotated lines or a circle with dasharray */}
                {/* Simplest: Many small ticks or a thick stroke circle */}

                <circle
                    cx="200" cy="200" r="140"
                    fill="none"
                    stroke="#1a1b2e"
                    strokeWidth="20"
                    strokeDasharray={`${(range / 360) * (2 * Math.PI * 140)} ${(1 - range / 360) * (2 * Math.PI * 140)}`}
                    strokeDashoffset={-1 * (2 * Math.PI * 140) * (135 / 360)} // Rotate start
                    transform="rotate(135 200 200)" // Visual rotation to align opening at bottom
                    strokeLinecap="round"
                />

                {/* Ticks */}
                {ticks.map((tick, i) => {
                    const angleRad = (tick.angle * Math.PI) / 180;
                    const innerR = 140 - (tick.isMajor ? 15 : 10);
                    const outerR = 140 + (tick.isMajor ? 5 : 2);
                    const x1 = 200 + innerR * Math.cos(angleRad);
                    const y1 = 200 + innerR * Math.sin(angleRad);
                    const x2 = 200 + outerR * Math.cos(angleRad);
                    const y2 = 200 + outerR * Math.sin(angleRad);

                    return (
                        <g key={i}>
                            <line
                                x1={x1} y1={y1} x2={x2} y2={y2}
                                stroke={tick.angle <= angle ? activeColor : '#334155'}
                                strokeWidth={tick.isMajor ? 4 : 2}
                                className="transition-colors duration-200"
                            />
                            {tick.isMajor && (
                                <text
                                    x={200 + 175 * Math.cos(angleRad)}
                                    y={200 + 175 * Math.sin(angleRad)}
                                    fill="#94a3b8"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fontSize="14"
                                    className="font-mono"
                                >
                                    {tick.label}
                                </text>
                            )}
                        </g>
                    );
                })}

                {/* Progress Arc (Colored) */}
                {/* Complex to do variable stroke-dasharray based on value for arc progress, using ticks might be enough visually */}

            </svg>

            {/* Central Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                    className="text-6xl font-black tracking-tighter"
                    style={{ color: activeColor }}
                    animate={{ scale: status !== 'idle' ? [1, 1.05, 1] : 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {value.toFixed(1)}
                </motion.div>
                <div className="text-xl font-medium text-gray-400 mt-1">
                    {status === 'download' ? 'Mbps Download' : status === 'upload' ? 'Mbps Upload' : 'Mbps'}
                </div>

                {/* Needle Center/Hub */}
                {/* <div className="absolute w-4 h-4 rounded-full bg-white z-10" /> */}
            </div>

        </div>
    );
};

export default SpeedGauge;
