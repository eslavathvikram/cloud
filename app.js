document.addEventListener('DOMContentLoaded', () => {
    // 1. Detect Environment from hostname or query parameters
    const params = new URLSearchParams(window.location.search);
    const hostname = window.location.hostname;
    
    let env = 'dev';
    let branch = 'dev';
    let envName = 'Development';

    // Check query param first (for easy manual testing/demoing)
    const envOverride = params.get('env');
    if (envOverride && ['dev', 'test', 'main'].includes(envOverride.toLowerCase())) {
        env = envOverride.toLowerCase();
    } else {
        // Auto-detect based on hostnames
        if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
            env = 'dev';
            branch = 'dev (local)';
            envName = 'Development (Local)';
        } else if (hostname.includes('-test') || hostname.includes('.test')) {
            env = 'test';
            branch = 'test';
            envName = 'Testing & QA';
        } else if (hostname.includes('-dev') || hostname.includes('.dev')) {
            env = 'dev';
            branch = 'dev';
            envName = 'Development';
        } else {
            // Default to production/main for production Vercel domain or custom domain
            env = 'main';
            branch = 'main';
            envName = 'Production';
        }
    }

    if (env === 'main') {
        branch = 'main';
        envName = 'Production';
    } else if (env === 'test') {
        branch = 'test';
        envName = 'Testing & QA';
    } else if (env === 'dev' && branch !== 'dev (local)') {
        branch = 'dev';
        envName = 'Development';
    }

    // 2. Apply Theme class to body
    document.body.className = ''; // reset
    document.body.classList.add(`theme-${env}`);

    // 3. Update DOM Elements
    const badgeText = document.getElementById('env-badge-text');
    const badge = document.getElementById('env-badge');
    const titleText = document.getElementById('env-title');
    const domainText = document.getElementById('info-domain');
    const branchText = document.getElementById('info-branch');
    const latencyText = document.getElementById('metric-latency');

    badgeText.textContent = envName;
    badge.classList.add('active-env');
    titleText.textContent = `${envName} Environment`;
    domainText.textContent = hostname || 'local-host';
    branchText.textContent = branch;

    // Highlight pipeline steps
    const stepDev = document.getElementById('step-dev');
    const stepTest = document.getElementById('step-test');
    const stepMain = document.getElementById('step-main');

    stepDev.classList.remove('active-step');
    stepTest.classList.remove('active-step');
    stepMain.classList.remove('active-step');

    if (env === 'dev') {
        stepDev.classList.add('active-step');
    } else if (env === 'test') {
        stepTest.classList.add('active-step');
    } else if (env === 'main') {
        stepMain.classList.add('active-step');
    }

    // 4. Subtle Micro-animations & Simulation
    // Simulate real-time minor latency variance
    setInterval(() => {
        const baseLatency = env === 'main' ? 12 : env === 'test' ? 24 : 35;
        const variance = Math.floor(Math.random() * 8) - 4;
        latencyText.textContent = `${baseLatency + variance}ms`;
    }, 3000);
});
