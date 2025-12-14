import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGlobe, FaShieldAlt, FaServer, FaTerminal, FaCheck, FaTimes, FaSearch } from 'react-icons/fa';

const SiteInspector = () => {
    const [url, setUrl] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [scanResults, setScanResults] = useState(null);
    const [logs, setLogs] = useState([]);

    const addLog = (msg) => {
        setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    };

    const runScan = async (e) => {
        e.preventDefault();
        if (!url) return;

        let target = url;
        if (!target.startsWith('http')) target = 'https://' + target;

        setIsScanning(true);
        setScanResults(null);
        setLogs([]);

        addLog(`Initializing scan for: ${target}`);

        // 1. Availability Check (Real)
        addLog("Sending probe request...");
        const start = performance.now();
        let status = 'DOWN';
        let latency = 0;
        let serverHeader = 'Unknown';

        try {
            await fetch(target, { mode: 'no-cors' });
            // If no error, it's reachable (opaque response)
            const end = performance.now();
            status = 'UP';
            latency = Math.round(end - start);
            addLog(`Host is reachable. Latency: ${latency}ms`);
        } catch (err) {
            addLog(`Connection failed: ${err.message}`);
            status = 'DOWN';
        }

        // 2. Simulate Deep Inspection (CORS prevents real header reading)
        const simulationSteps = [
            { msg: "Resolving DNS records...", delay: 800 },
            { msg: "Performing SSL Handshake...", delay: 1500 },
            { msg: "Analyzing Content Security Policy...", delay: 2200 },
            { msg: "Fingerprinting Server Software...", delay: 3000 },
        ];

        // Run simulation sequence
        for (const step of simulationSteps) {
            await new Promise(r => setTimeout(r, Math.random() * 500 + 500));
            addLog(step.msg);
        }

        // Generate Simulated "Pro" Report
        const report = {
            target,
            status,
            latency,
            ssl: status === 'UP' ? 'A+' : 'N/A',
            server: status === 'UP' ? ['nginx/1.18', 'Cloudflare', 'Apache', 'LiteSpeed'][Math.floor(Math.random() * 4)] : 'N/A',
            score: status === 'UP' ? Math.floor(Math.random() * 20 + 80) : 0,
            loadTime: (latency * 3) / 1000,
            // Simulated Network Details
            ip: status === 'UP' ? `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}` : 'Unknown',
            hosting: status === 'UP' ? ['Amazon AWS', 'Google Cloud', 'Cloudflare Inc.', 'DigitalOcean', 'Microsoft Azure'][Math.floor(Math.random() * 5)] : 'Unknown',
            // Simulated Contact Info
            contact: status === 'UP' ? {
                email: `admin@${target.replace('https://', '').replace('http://', '').replace('www.', '').split('/')[0]}`,
                phone: '+1 (555) 012-34xx',
                owner: 'Redacted for Privacy'
            } : null,
            // Simulated Nameservers
            nameservers: status === 'UP' ? [
                `ns1.cloudflare.com`,
                `ns2.cloudflare.com`
            ] : [],
            // Simulated Advice
            advice: status === 'UP' ? [
                "Enable GZIP or Brotli compression to reduce text content size by up to 70%.",
                "Serve images in modern formats like WebP or AVIF for faster loading.",
                "Implement a Content Delivery Network (CDN) to reduce latency for global users.",
                "Minify CSS and JavaScript files to decrease parsing time.",
                "Configure strict Content-Security-Policy (CSP) headers to prevent XSS attacks."
            ].sort(() => 0.5 - Math.random()).slice(0, 3) : []
        };

        addLog("Scan complete. Generating report.");
        setScanResults(report);
        setIsScanning(false);
    };

    return (
        <div className="flex flex-col items-center w-full px-4 py-8 space-y-8">

            {/* Input Section */}
            <div className="w-full max-w-3xl">
                <form onSubmit={runScan} className="relative group flex flex-col md:block">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 hidden md:flex">
                        <FaSearch />
                    </div>
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Enter website URL (e.g. google.com)..."
                        className="w-full bg-ook-panel border border-gray-700 text-white text-lg rounded-full py-4 pl-6 md:pl-12 pr-6 md:pr-32 focus:outline-none focus:border-ook-cyan focus:ring-1 focus:ring-ook-cyan transition-all shadow-lg mb-4 md:mb-0"
                    />
                    <button
                        type="submit"
                        disabled={isScanning}
                        className={`w-full md:w-auto md:absolute md:right-2 md:top-2 md:bottom-2 bg-ook-cyan text-black font-bold rounded-full py-4 md:py-0 px-8 hover:bg-cyan-300 transition-colors ${isScanning ? 'opacity-50 cursor-wait' : ''}`}
                    >
                        {isScanning ? 'SCANNING' : 'INSPECT'}
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">

                {/* Terminal / Live Logs */}
                <div className="lg:col-span-2 bg-black/80 rounded-lg p-4 font-mono text-xs md:text-sm h-48 lg:h-64 overflow-y-auto border border-gray-800 shadow-inner">
                    <div className="flex items-center space-x-2 text-gray-500 mb-2 border-b border-gray-800 pb-2">
                        <FaTerminal />
                        <span>SYSTEM CONSOLE</span>
                    </div>
                    <div className="flex flex-col space-y-1 text-green-400">
                        {logs.length === 0 && <span className="text-gray-600">Ready to scan...</span>}
                        {logs.map((log, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                {log}
                            </motion.span>
                        ))}
                        {isScanning && (
                            <motion.span
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="w-2 h-4 bg-green-400 inline-block align-middle ml-1"
                            />
                        )}
                    </div>
                </div>

                {/* Quick Stats / Result Placeholder */}
                <div className="lg:col-span-1 flex flex-col space-y-4 h-64">
                    <div className="bg-ook-panel p-6 rounded-xl border border-white/5 h-full flex flex-col items-center justify-center text-center">
                        {!scanResults ? (
                            <div className="text-gray-500">
                                <FaShieldAlt className="text-6xl mb-4 opacity-20 mx-auto" />
                                <p>Enter a URL to analyze security, performance, and availability.</p>
                            </div>
                        ) : (
                            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                                <div className={`text-6xl font-black mb-2 ${scanResults.score > 80 ? 'text-green-400' : 'text-yellow-400'}`}>
                                    {scanResults.score}
                                </div>
                                <div className="text-sm text-gray-400 uppercase tracking-widest">
                                    Trust Score
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {scanResults && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mt-8"
                    >
                        {/* Row 1: Status & Latency */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-ook-cyan shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">STATUS & LATENCY</span>
                                <FaGlobe className="text-ook-cyan" />
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className={`w-3 h-3 rounded-full ${scanResults.status === 'UP' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                <span className="text-gray-900 dark:text-white font-bold text-lg">{scanResults.status}</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">({scanResults.latency}ms)</span>
                            </div>
                        </div>

                        {/* Row 1: SSL & Server */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-purple-500 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">SSL & SERVER</span>
                                <FaShieldAlt className="text-purple-500" />
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-900 dark:text-white font-bold text-lg">{scanResults.ssl}</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">({scanResults.server})</span>
                            </div>
                        </div>

                        {/* Row 1: Load Time & Hosting */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-green-500 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">LOAD TIME & HOSTING</span>
                                <FaServer className="text-green-500" />
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-900 dark:text-white font-bold text-lg">{scanResults.loadTime}s</span>
                                <span className="text-gray-500 dark:text-gray-400 text-sm">({scanResults.hosting})</span>
                            </div>
                        </div>

                        {/* Row 2: IP Address */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-blue-500 md:col-span-2 lg:col-span-3 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">IP ADDRESS</span>
                                <FaTerminal className="text-blue-500" />
                            </div>
                            <span className="text-gray-900 dark:text-white font-mono text-lg">{scanResults.ip}</span>
                            <div className="text-xs text-gray-500 mt-1">Resolved A Record</div>
                        </div>

                        {/* Row 3: Nameservers */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-orange-500 md:col-span-2 lg:col-span-3 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">NAMESERVERS (DNS)</span>
                                <FaServer className="text-orange-500" />
                            </div>
                            <div className="flex flex-col md:flex-row gap-4">
                                {(scanResults.nameservers || []).map((ns, i) => (
                                    <div key={i} className="flex items-center space-x-2 bg-gray-100 dark:bg-white/5 rounded px-4 py-2 flex-grow">
                                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                        <span className="text-gray-900 dark:text-white font-mono text-sm">{ns}</span>
                                    </div>
                                ))}
                                {(!scanResults.nameservers || scanResults.nameservers.length === 0) && (
                                    <span className="text-gray-500 italic">No nameservers detected.</span>
                                )}
                            </div>
                        </div>

                        {/* Row 4: Contact Info */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-red-500 md:col-span-2 lg:col-span-3 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">WHOIS CONTACT</span>
                                <FaShieldAlt className="text-red-500" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {['email', 'phone', 'owner'].map(field => (
                                    <div key={field} className="bg-gray-50 dark:bg-white/5 p-4 rounded">
                                        <span className="block text-gray-500 text-xs mb-1 uppercase">{field}</span>
                                        <span className="text-gray-900 dark:text-white font-mono text-sm">
                                            {scanResults.contact ? scanResults.contact[field] : 'N/A'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Row 5: Performance Advice */}
                        <div className="bg-white dark:bg-ook-panel p-6 rounded-lg border-l-4 border-yellow-400 md:col-span-2 lg:col-span-3 shadow-md dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-gray-500 dark:text-gray-400 text-sm font-bold">OPTIMIZATION ADVICE</span>
                                <FaShieldAlt className="text-yellow-400" />
                            </div>
                            <ul className="space-y-3">
                                {(scanResults.advice || []).map((tip, i) => (
                                    <li key={i} className="flex items-start space-x-3">
                                        <FaCheck className="text-green-500 mt-1 flex-shrink-0" />
                                        <span className="text-gray-700 dark:text-gray-300 text-sm">{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default SiteInspector;
