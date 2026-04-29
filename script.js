document.addEventListener('DOMContentLoaded', () => {
    // Nav logic for Little Prince App
    const navBtns = document.querySelectorAll('.nav-btn');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentApp = btn.closest('.app-container');
            if (!currentApp) return;

            const appNavBtns = currentApp.querySelectorAll('.nav-btn');
            const appSections = currentApp.querySelectorAll('.content-section:not(.sub-game-section)');

            // Remove active class from this app's navs and sections
            appNavBtns.forEach(b => b.classList.remove('active'));
            appSections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) targetEl.classList.add('active');
        });
    });

    // Logic for School Library <-> Book Apps transition
    const libraryHome = document.getElementById('school-library-home');
    const allApps = document.querySelectorAll('.app-container:not(#school-library-home)');
    
    function openApp(appId, themeClass) {
        libraryHome.style.display = 'none';
        allApps.forEach(app => app.style.display = 'none');
        const targetApp = document.getElementById(appId);
        if(targetApp) targetApp.style.display = 'block';
        document.body.className = themeClass;
    }

    document.getElementById('btn-little-prince').addEventListener('click', () => openApp('little-prince-app', 'prince-mode'));
    document.getElementById('btn-snow-white').addEventListener('click', () => openApp('snow-white-app', 'snow-mode'));
    document.getElementById('btn-peter-pan').addEventListener('click', () => openApp('peter-pan-app', 'peter-mode'));
    document.getElementById('btn-mermaid').addEventListener('click', () => openApp('mermaid-app', 'mermaid-mode'));
    document.getElementById('btn-alice').addEventListener('click', () => openApp('alice-app', 'alice-mode'));

    // Back buttons
    document.querySelectorAll('.btn-back-library').forEach(btn => {
        btn.addEventListener('click', () => {
            allApps.forEach(app => app.style.display = 'none');
            libraryHome.style.display = 'block';
            document.body.className = 'library-mode';
        });
    });
});
