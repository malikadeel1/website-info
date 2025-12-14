import React from 'react';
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
    } = useSpeedTest();

    // Determine what value to show on gauge
    let currentSpeed = 0;
    if (status === 'download') currentSpeed = downloadSpeed;
    if (status === 'upload') currentSpeed = uploadSpeed;
    if (status === 'complete') currentSpeed = downloadSpeed;

    return (
        <div className="flex flex-col items-center justify-center w-full min-h-[80vh] px-4 space-y-12">

            {/* Results Strip */}
            <div className="w-full max-w-4xl">
                <Results
                    ping={ping}
                    jitter={jitter}
                    download={status === 'download' || status === 'complete' || status === 'upload' ? downloadSpeed : 0}
                    upload={status === 'upload' || status === 'complete' ? uploadSpeed : 0}
                />
            </div>

            {/* Central Interaction Area */}
            <div className="relative h-[400px] w-full flex items-center justify-center">

                {/* Status Text */}
                {(status === 'download' || status === 'upload' || status === 'ping') && (
                    <div className="absolute top-0 text-ook-cyan animate-pulse tracking-widest font-mono text-sm">
                        {status === 'ping' ? 'CONNECTING...' : status === 'download' ? 'DOWNLOADING...' : 'UPLOADING...'}
                    </div>
                )}

                {status === 'idle' ? (
                    <StartButton onStart={runTest} />
                ) : (
                    <div className="scale-100 transition-transform duration-500">
                        <SpeedGauge
                            value={currentSpeed}
                            status={status}
                            max={status === 'upload' ? 100 : 200}
                        />
                    </div>
                )}
            </div>

            {/* Progress Bar */}
            {status !== 'idle' && status !== 'complete' && (
                <div className="w-full max-w-md h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-ook-cyan transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}

            {/* Share/Complete Actions */}
            {status === 'complete' && (
                <div className="flex space-x-4">
                    <button
                        onClick={runTest}
                        className="px-8 py-3 rounded-full bg-transparent border border-white/20 hover:bg-white/10 transition font-medium"
                    >
                        Test Again
                    </button>
                </div>
            )}

            {/* Server Info (Specific to Speed Test) */}
            <div className="mt-2 space-x-4 text-xs text-gray-600">
                <span>Server: <b className="text-ook-cyan">{server ? server.name : 'Detecting...'}</b></span>
                <span>IP: <b>{server?.ip || '...'}</b></span>
            </div>

        </div>
    );
};

export default SpeedTest;
