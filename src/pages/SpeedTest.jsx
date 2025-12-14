import React from 'react';
import { FaServer, FaGlobe } from 'react-icons/fa';
import { useSpeedTest } from '../hooks/useSpeedTest';
import SpeedGauge from '../components/SpeedGauge';
import StartButton from '../components/StartButton';
import Results from '../components/Results';

const SpeedTest = () => {
    const {
        status,
        ping,
        jitter,
        downloadSpeed,
        uploadSpeed,
        progress,
        server,
        runTest,
        reset
    } = useSpeedTest();

    // Derived state for view logic
    const isRunning = status === 'ping' || status === 'download' || status === 'upload';
    const isFinished = status === 'complete';

    // Construct speed object for cleaner access in UI
    const speed = {
        ping,
        download: downloadSpeed,
        upload: uploadSpeed
    };

    // Construct results object only when finished
    const results = isFinished ? {
        download: downloadSpeed,
        upload: uploadSpeed,
        ping: ping,
        jitter: jitter
    } : null;

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-4xl space-y-12">
            <div className="flex flex-col items-center space-y-4 text-center">
                <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-gray-900 dark:text-white">
                    SPEED <span className="text-ook-cyan">TEST</span> PRO
                </h1>
                <div className="flex items-center space-x-6 text-sm font-mono text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                        <FaServer />
                        <span>{server ? server.colo : 'Detecting Server...'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <FaGlobe />
                        <span>{server ? server.ip : '...'}</span>
                    </div>
                </div>
            </div>

            <div className="relative w-full flex justify-center">
                {!isRunning && !results ? (
                    <StartButton onStart={runTest} />
                ) : (
                    <div className="w-full">
                        {/* Live Gauge */}
                        <div className="mb-12">
                            <SpeedGauge
                                value={
                                    status === 'download' ? speed.download :
                                        status === 'upload' ? speed.upload : 0
                                }
                                status={status}
                                progress={progress}
                            />
                        </div>

                        {/* Real-time Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 w-full">
                            <div className="bg-white dark:bg-ook-panel border-l-4 border-white/20 p-4 rounded-lg flex flex-col items-center shadow-lg dark:shadow-none transition-shadow">
                                <span className="text-gray-400 text-xs font-bold mb-1">PING</span>
                                <span className="text-2xl md:text-3xl font-mono text-gray-900 dark:text-white font-bold">
                                    {speed.ping > 0 ? speed.ping : '-'}
                                </span>
                                <span className="text-xs text-gray-500">ms</span>
                            </div>

                            <div className={`bg-white dark:bg-ook-panel border-l-4 border-ook-cyan p-4 rounded-lg flex flex-col items-center shadow-lg dark:shadow-none transition-shadow ${status === 'download' ? 'ring-2 ring-ook-cyan shadow-[0_0_20px_rgba(0,255,255,0.2)]' : ''}`}>
                                <span className="text-ook-cyan text-xs font-bold mb-1">DOWNLOAD</span>
                                <span className="text-2xl md:text-3xl font-mono text-gray-900 dark:text-white font-bold">
                                    {speed.download > 0 ? speed.download.toFixed(2) : '-'}
                                </span>
                                <span className="text-xs text-users-gray-500">Mbps</span>
                            </div>

                            <div className={`bg-white dark:bg-ook-panel border-l-4 border-purple-500 p-4 rounded-lg flex flex-col items-center shadow-lg dark:shadow-none transition-shadow ${status === 'upload' ? 'ring-2 ring-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : ''}`}>
                                <span className="text-purple-500 text-xs font-bold mb-1">UPLOAD</span>
                                <span className="text-2xl md:text-3xl font-mono text-gray-900 dark:text-white font-bold">
                                    {speed.upload > 0 ? speed.upload.toFixed(2) : '-'}
                                </span>
                                <span className="text-xs text-gray-500">Mbps</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {results && <Results data={results} onRestart={reset} />}
            <div className="mt-2 space-x-4 text-xs text-gray-600">
                <span>Server: <b className="text-ook-cyan">{server ? server.name : 'Detecting...'}</b></span>
                <span>IP: <b>{server?.ip || '...'}</b></span>
            </div>
        </div>
    );
};

export default SpeedTest;
