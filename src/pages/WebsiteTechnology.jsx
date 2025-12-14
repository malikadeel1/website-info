import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaCode, FaServer, FaPaintBrush, FaChartBar, FaCogs, FaCheckCircle } from 'react-icons/fa';

const TechCard = ({ icon, title, items, color }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 ${color} h-full shadow-md dark:shadow-none`}
    >
        <div className="flex items-center space-x-3 mb-4">
            <div className={`text-2xl ${color.replace('border-', 'text-')}`}>{icon}</div>
            <h3 className="text-gray-900 dark:text-white font-bold tracking-wide text-sm uppercase">{title}</h3>
        </div>
        <ul className="space-y-2">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 text-sm">
                    <FaCheckCircle className="text-green-500 text-xs flex-shrink-0" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </motion.div>
);

const WebsiteTechnology = () => {
    const [url, setUrl] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [results, setResults] = useState(null);

    const runScan = async (e) => {
        e.preventDefault();
        if (!url) return;

        setIsScanning(true);
        setResults(null);

        // Simulate scanning delay
        await new Promise(r => setTimeout(r, 1500));

        // Deterministic Simulation Logic based on URL hash
        // This ensures the same URL always gives the same "fake" results in this demo
        let target = url.toLowerCase();
        let seed = 0;
        for (let i = 0; i < target.length; i++) seed += target.charCodeAt(i);

        const pick = (arr) => arr[seed % arr.length];
        const pickMulti = (arr, count) => {
            const res = [];
            for (let i = 0; i < count; i++) res.push(arr[(seed + i) % arr.length]);
            return [...new Set(res)];
        };

        const techData = {
            cms: target.includes('wp') || target.includes('word') ? ['WordPress 6.4', 'Yoast SEO'] :
                target.includes('shop') ? ['Shopify'] :
                    target.includes('wix') ? ['Wix'] :
                        pickMulti(['WordPress 6.4', 'Webflow', 'Joomla', 'Drupal', 'Ghost'], 1),

            frontend: target.includes('react') ? ['React.js', 'Next.js'] :
                target.includes('vue') ? ['Vue.js', 'Nuxt'] :
                    target.includes('angular') ? ['Angular'] :
                        pickMulti(['React.js', 'jQuery 3.7.1', 'Vue.js', 'Bootstrap 5', 'Tailwind CSS'], 2),

            css: pickMulti(['Tailwind CSS', 'Bootstrap', 'Bulma', 'SASS', 'PostCSS'], 2),

            analytics: pickMulti(['Google Analytics 4', 'Hotjar', 'Segment', 'Mixpanel', 'Facebook Pixel'], 2),

            server: target.includes('cloudflare') ? ['Cloudflare', 'Nginx'] :
                pickMulti(['Nginx', 'Apache', 'Cloudflare CDN', 'Vercel Edge', 'Netlify'], 2)
        };

        setResults(techData);
        setIsScanning(false);
    };

    return (
        <div className="flex flex-col items-center w-full px-4 py-8 space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-black text-gray-900 dark:text-white italic tracking-tighter">
                    TECHNOLOGY <span className="text-ook-cyan">STACK</span> DETECTOR
                </h1>
                <p className="text-gray-600 dark:text-gray-500 text-sm">Analyze the frameworks and tools powering any website.</p>
            </div>

            {/* Input Section */}
            <div className="w-full max-w-3xl">
                <form onSubmit={runScan} className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <FaSearch />
                    </div>
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Enter domain to analyze (e.g. example.com)..."
                        className="w-full bg-white dark:bg-ook-panel border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-lg rounded-full py-4 pl-12 pr-32 focus:outline-none focus:border-ook-cyan focus:ring-1 focus:ring-ook-cyan transition-all shadow-lg"
                    />
                    <button
                        type="submit"
                        disabled={isScanning}
                        className={`absolute right-2 top-2 bottom-2 bg-ook-cyan text-black font-bold rounded-full px-8 hover:bg-cyan-300 transition-colors ${isScanning ? 'opacity-50 cursor-wait' : ''}`}
                    >
                        {isScanning ? 'ANALYZING' : 'DETECT'}
                    </button>
                    {isScanning && (
                        <div className="absolute top-full left-0 w-full mt-2 h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-ook-cyan"
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            />
                        </div>
                    )}
                </form>
            </div>

            {/* Results Grid */}
            <div className="w-full max-w-6xl">
                <AnimatePresence>
                    {results && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            <TechCard
                                icon={<FaCogs />}
                                title="CMS & Platforms"
                                items={results.cms}
                                color="border-blue-500"
                            />
                            <TechCard
                                icon={<FaCode />}
                                title="Frontend Frameworks"
                                items={results.frontend}
                                color="border-yellow-500"
                            />
                            <TechCard
                                icon={<FaPaintBrush />}
                                title="UI & Design"
                                items={results.css}
                                color="border-pink-500"
                            />
                            <TechCard
                                icon={<FaChartBar />}
                                title="Analytics & Tracking"
                                items={results.analytics}
                                color="border-green-500"
                            />
                            <TechCard
                                icon={<FaServer />}
                                title="Web Server & CDN"
                                items={results.server}
                                color="border-purple-500"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default WebsiteTechnology;
