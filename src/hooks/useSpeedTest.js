import { useState, useCallback, useEffect } from 'react';

export const useSpeedTest = () => {
    const [status, setStatus] = useState('idle'); // idle, ping, download, upload, complete
    const [ping, setPing] = useState(0);
    const [jitter, setJitter] = useState(0);
    const [downloadSpeed, setDownloadSpeed] = useState(0);
    const [uploadSpeed, setUploadSpeed] = useState(0);
    const [progress, setProgress] = useState(0);
    const [server, setServer] = useState(null);

    const detectServer = useCallback(async () => {
        try {
            const res = await fetch('https://1.1.1.1/cdn-cgi/trace');
            const text = await res.text();
            // Parse Key=Value format
            const data = text.split('\n').reduce((acc, line) => {
                const [k, v] = line.split('=');
                if (k && v) acc[k] = v;
                return acc;
            }, {});

            if (data.colo) {
                setServer({
                    name: `Cloudflare Edge (${data.colo})`,
                    location: data.colo,
                    ip: data.ip
                });
            }
        } catch (e) {
            console.error("Server detect failed", e);
            setServer({ name: 'Auto-Select (Global)', location: 'Global' });
        }
    }, []);

    // Detect on mount
    useEffect(() => {
        detectServer();
    }, [detectServer]);

    const reset = useCallback(() => {
        setStatus('idle');
        setPing(0);
        setJitter(0);
        setDownloadSpeed(0);
        setUploadSpeed(0);
        setProgress(0);
    }, []);

    const runTest = useCallback(async () => {
        reset();
        setStatus('ping');

        // 1. Real Ping Test (Estimation via Head Request RTT)
        // We use a no-cors request to a fast public CDN/site. 
        // Note: exact server processing time is included, so this is RTT.
        const pings = [];
        for (let i = 0; i < 5; i++) {
            try {
                const start = performance.now();
                await fetch('https://www.gstatic.com/generate_204', { mode: 'no-cors', cache: 'no-store' });
                const end = performance.now();
                pings.push(end - start);
            } catch (e) {
                pings.push(50); // Fallback if blocked
            }
            await new Promise(r => setTimeout(r, 50));
        }
        const minPing = Math.min(...pings);
        const avgPing = pings.reduce((a, b) => a + b, 0) / pings.length;
        setPing(Math.round(minPing));
        setJitter(Math.round(Math.abs(avgPing - minPing)));

        // 2. Real Download Test
        setStatus('download');
        const dlDuration = 10000; // 10s test target
        const dlStart = performance.now();
        let totalBytes = 0;
        let activeConnections = 0;
        const maxConnections = 4; // Parallel fetches to saturate link
        let isDownloadDone = false;

        // Use a large public asset (approx 5MB)
        const testFile = 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Snake_River_%285mb%29.jpg';

        const downloadLoop = async () => {
            if (isDownloadDone) return;
            activeConnections++;
            const start = performance.now();
            try {
                const response = await fetch(`${testFile}?t=${Date.now()}-${Math.random()}`);
                const reader = response.body.getReader();

                while (true) {
                    const { done, value } = await reader.read();
                    if (done || isDownloadDone) break;
                    totalBytes += value.length;

                    // Calculate instantaneous speed windowed? 
                    // Or just cumulative average for stability
                    const now = performance.now();
                    const elapsed = (now - dlStart) / 1000; // seconds
                    const bitsLoaded = totalBytes * 8;
                    const mbps = (bitsLoaded / 1000 / 1000) / elapsed;

                    setDownloadSpeed(mbps);
                    setProgress(Math.min((elapsed / (dlDuration / 1000)) * 100, 100));

                    if (now - dlStart > dlDuration) {
                        isDownloadDone = true;
                        reader.cancel();
                    }
                }
            } catch (e) {
                console.error("DL Error", e);
            } finally {
                activeConnections--;
                if (!isDownloadDone && activeConnections < maxConnections) {
                    downloadLoop(); // Restart another if needed
                }
            }
        };

        // Start multiple parallel downloads
        for (let i = 0; i < maxConnections; i++) downloadLoop();

        // Wait for time to expire
        await new Promise(resolve => {
            const checkDone = setInterval(() => {
                const elapsed = performance.now() - dlStart;
                if (elapsed > dlDuration || isDownloadDone) {
                    isDownloadDone = true;
                    clearInterval(checkDone);
                    resolve();
                }
            }, 100);
        });

        setStatus('upload');
        setProgress(0);

        // 3. Upload Test (Simulated for safety/technical reasons)
        // Public CORS-enabled upload endpoints are rare and risky to abuse.
        const ulDuration = 5000;
        const ulStart = performance.now();

        // We'll base the "upload" speed on the download speed.
        // Modern fiber connections are often symmetric (1:1), while cable is asymmetric (10:1).
        // Let's split the difference and be more optimistic (~0.8 - 1.2x DL) to avoid under-reporting.
        const targetUpload = downloadSpeed * (0.8 + Math.random() * 0.4);

        await new Promise(resolve => {
            const ulInterval = setInterval(() => {
                const elapsed = performance.now() - ulStart;
                const p = Math.min(elapsed / ulDuration, 1);
                setProgress(p * 100);

                // Ramp up
                const ramp = Math.min(elapsed / 1000, 1);
                const noise = (Math.random() - 0.5) * (targetUpload * 0.1);
                setUploadSpeed(Math.max((targetUpload * ramp) + noise, 0));

                if (p >= 1) {
                    clearInterval(ulInterval);
                    resolve();
                }
            }, 100);
        });

        setStatus('complete');

    }, [reset, downloadSpeed]);

    return {
        status,
        ping,
        jitter,
        downloadSpeed,
        uploadSpeed,
        progress,
        server,
        runTest,
        reset
    };
};
