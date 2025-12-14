/**
 * Real Website Technology Scanner
 * Usage: node scan-website.js <url>
 * Example: node scan-website.js https://www.google.com
 */

const url = process.argv[2];

if (!url) {
    console.error("Please provide a URL. Usage: node scan-website.js <url>");
    process.exit(1);
}

const target = url.startsWith('http') ? url : 'https://' + url;

console.log(`\n🔍 Scanning ${target} for technologies...\n`);

const patterns = {
    cms: {
        'WordPress': /wp-content|WordPress/i,
        'Shopify': /shopify/i,
        'Joomla': /joomla/i,
        'Drupal': /drupal/i,
        'Wix': /wix\.com/i,
        'Squarespace': /squarespace/i
    },
    frontend: {
        'React': /react|next\.js|_next/i,
        'Vue.js': /vue|nuxt/i,
        'Angular': /angular|ng-/i,
        'Svelte': /svelte/i,
        'jQuery': /jquery/i,
        'Bootstrap': /bootstrap/i,
        'Tailwind CSS': /tailwind/i
    },
    analytics: {
        'Google Analytics': /google-analytics|gtag/i,
        'Google Tag Manager': /googletagmanager/i,
        'Hotjar': /hotjar/i,
        'Segment': /segment\.com/i,
        'Facebook Pixel': /fbevents\.js/i
    },
    server: {
        'Cloudflare': /cloudflare/i,
        'Netlify': /netlify/i,
        'Vercel': /vercel/i,
        'Amazon AWS': /amazonaws/i
    }
};

(async () => {
    try {
        const start = performance.now();
        const res = await fetch(target);
        const html = await res.text();
        const headers = res.headers;
        const time = Math.round(performance.now() - start);

        const results = {
            cms: [],
            frontend: [],
            analytics: [],
            server: []
        };

        // 1. Analyze Headers
        const serverHeader = headers.get('server');
        const poweredBy = headers.get('x-powered-by');

        if (serverHeader) results.server.push(serverHeader);
        if (poweredBy) results.server.push(`Powered by: ${poweredBy}`);

        // 2. Analyze HTML Content
        const checkPatterns = (category, list) => {
            for (const [tech, regex] of Object.entries(list)) {
                if (regex.test(html)) {
                    results[category].push(tech);
                }
            }
        };

        checkPatterns('cms', patterns.cms);
        checkPatterns('frontend', patterns.frontend);
        checkPatterns('analytics', patterns.analytics);
        checkPatterns('server', patterns.server);

        // Deduplicate
        for (const key in results) {
            results[key] = [...new Set(results[key])];
        }

        // Output Results
        console.log("------------------------------------------------");
        console.log(`✅ Scan Complete in ${time}ms`);
        console.log(`Status: ${res.status} ${res.statusText}`);
        console.log("------------------------------------------------\n");

        if (results.cms.length) console.log(`📦 CMS: \x1b[36m${results.cms.join(', ')}\x1b[0m`);
        if (results.frontend.length) console.log(`💻 Frontend: \x1b[33m${results.frontend.join(', ')}\x1b[0m`);
        if (results.analytics.length) console.log(`📊 Analytics: \x1b[32m${results.analytics.join(', ')}\x1b[0m`);
        if (results.server.length) console.log(`☁️  Server/Infra: \x1b[35m${results.server.join(', ')}\x1b[0m`);

        if (Object.values(results).every(arr => arr.length === 0)) {
            console.log("⚠️  No specific technologies detected. The site might be obfuscated or static.");
        }

        console.log("\n------------------------------------------------");

    } catch (error) {
        console.error(`❌ Error scanning ${target}:`, error.message);
    }
})();
