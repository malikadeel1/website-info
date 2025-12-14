import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTachometerAlt, FaShieldAlt, FaCode, FaArrowRight } from 'react-icons/fa';

const FeatureCard = ({ to, icon, title, description, color }) => (
    <Link to={to} className="group relative h-full block">
        <motion.div
            whileHover={{ y: -5 }}
            className={`bg-white dark:bg-ook-panel border border-gray-200 dark:border-white/5 rounded-2xl p-8 h-full flex flex-col items-center text-center hover:border-${color.split('-')[1]}-500 transition-all shadow-lg hover:shadow-xl dark:shadow-none`}
        >
            <div className={`text-5xl mb-6 ${color} bg-gray-50 dark:bg-white/5 p-6 rounded-full group-hover:bg-gray-100 dark:group-hover:bg-white/10 transition-colors`}>
                {icon}
            </div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-3 italic uppercase tracking-wider group-hover:text-ook-cyan transition-colors">
                {title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xs leading-relaxed">
                {description}
            </p>
            <div className={`mt-auto flex items-center space-x-2 text-sm font-bold ${color} tracking-widest`}>
                <span>LAUNCH TOOL</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </div>
        </motion.div>
    </Link>
);

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10 md:mb-16 space-y-4 pt-8 md:pt-0"
            >
                <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white italic tracking-tighter">
                    WEB TOOLS <span className="text-transparent bg-clip-text bg-gradient-to-r from-ook-cyan to-purple-500 block md:inline">PRO SUITE</span>
                </h1>
                <p className="text-base md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
                    Professional-grade network diagnostics and website analysis tools for developers and power users.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl pb-8"
            >
                <FeatureCard
                    to="/speed"
                    icon={<FaTachometerAlt />}
                    title="Speed Test"
                    description="Measure your internet bandwidth with precision. Real-time download, upload, and latency metrics."
                    color="text-ook-cyan"
                />
                <FeatureCard
                    to="/inspector"
                    icon={<FaShieldAlt />}
                    title="Site Inspector"
                    description="Analyze website availability, security headers, SSL status, and hosting details."
                    color="text-purple-500"
                />
                <FeatureCard
                    to="/technology"
                    icon={<FaCode />}
                    title="Tech Detector"
                    description="Identify the detected CMS, frameworks, analytics, and tools powering any website."
                    color="text-yellow-400"
                />
            </motion.div>
        </div>
    );
};

export default Home;
