// SPA Navigation Script (Hash Router) - Fixed "Back Button" Issue
(function() {
    'use strict';

    // Configuration: Map your Hash (#) to the real file path
    const routes = {
        'features': 'Pages/features.html',
        'about': 'Pages/about.html',
        'pricing': 'Pages/pricing.html',
        'support': 'Pages/support.html',
        'privacy': 'Pages/privacy.html',
        'terms': 'Pages/terms.html',
        'profile': 'Details/Profile.html',
        'settings': 'Details/Settings.html',
        'notifications': 'Details/Notifications.html',
        'transactions': 'Functions/Transactions.html',
        'analytics': 'Functions/Analytics.html',
        'budgets': 'Functions/Budgets.html',
        'trips-splits': 'Functions/Trips.html'
    };

    // Variable to store the original Home Page HTML
    let homeContent = '';

    // Main function to load content
    async function loadContent() {
        const app = document.getElementById('content-container');
        if (!app) return;

        // 1. Get the current hash (remove the # symbol)
        const hash = location.hash.substring(1);

        // === THE FIX IS HERE ===
        // If there is NO hash (we are at Root/Home), restore the original home content
        if (!hash) {
            if (homeContent) {
                app.innerHTML = homeContent;
                window.scrollTo(0, 0);
                updateActiveNav(''); // Clear active states
                notifyRouteLoaded('');
            }
            return;
        }

        // 2. Find the matching file
        const url = routes[hash];
        if (!url) return;

        // Show loading spinner
        app.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>';

        try {
            const res = await fetch(url, {
                cache: 'no-store'
            });
            if (!res.ok) throw new Error(`Status ${res.status}`);

            const html = await res.text();

            // 3. Extract only the content
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Extract style tags and append directly to document head
            const styles = doc.querySelectorAll('style');
            styles.forEach(style => {
                const headStyle = document.createElement('style');
                headStyle.textContent = style.textContent;
                if (style.id) headStyle.id = style.id;
                document.head.appendChild(headStyle);
                style.remove();
            });

            // 4. Inject content
            app.innerHTML = doc.body.innerHTML;

            // 5. Scroll to top
            window.scrollTo(0, 0);

            // 6. Update Navbar Active State
            updateActiveNav(hash);

            notifyRouteLoaded(hash);

        } catch (err) {
            console.error('Load error:', err);
            app.innerHTML = `<div class="container py-5 text-center text-danger">Failed to load content.</div>`;
        }
    }

    // Helper to update Navbar
    function updateActiveNav(hash) {
        const targetHash = hash ? `#${hash}` : '#';
        document.querySelectorAll('#main-sidebar .nav-link').forEach(link => {
            // Remove active styling, add inactive styling
            link.classList.remove('text-indigo-700', 'bg-indigo-50', 'border', 'border-indigo-100', 'font-semibold', 'shadow-sm');
            link.classList.add('text-gray-500', 'hover:bg-gray-50', 'hover:text-gray-900', 'hover:translate-x-1', 'font-medium');

            // If this is the active link
            if (link.getAttribute('href') === targetHash) {
                link.classList.remove('text-gray-500', 'hover:bg-gray-50', 'hover:text-gray-900', 'hover:translate-x-1', 'font-medium');
                link.classList.add('text-indigo-700', 'bg-indigo-50', 'border', 'border-indigo-100', 'font-semibold', 'shadow-sm');
            }
        });
    }

    function notifyRouteLoaded(route) {
        document.dispatchEvent(new CustomEvent('expenseflow:route-loaded', {
            detail: {
                route
            }
        }));
    }

    // --- INITIALIZATION ---
    document.addEventListener('DOMContentLoaded', () => {
        // 1. SAVE THE HOME CONTENT
        // We grab the HTML currently inside content-container (The Hero, Charts, etc.)
        const app = document.getElementById('content-container');
        if (app) {
            homeContent = app.innerHTML;
        }

        // 2. Load whatever the URL says (in case user refreshed on #features)
        loadContent();
    });

    // Listen for Hash Changes (Back button, Forward button, Link clicks)
    window.addEventListener('hashchange', loadContent);

})();
