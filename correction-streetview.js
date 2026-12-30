(() => {
    function corrigerStreetView() {
        const gsv = document.getElementById('gsv');
        if (!gsv) return;

        // Applique la correction lorsque Street View est visible.
        if (!gsv.hidden) {
            gsv.classList.add('restore-colors');
        } else {
            gsv.classList.remove('restore-colors');
        }
    }

    // Masque le filigrane « For development purposes only » injecté par Google
    // dans la Street View (nœuds ajoutés dynamiquement dans #gsv).
    function masquerFiligrane() {
        const gsv = document.getElementById('gsv');
        if (!gsv) return;
        for (const el of gsv.querySelectorAll('img,div,span')) {
            const txt = el.children.length ? '' : el.textContent.trim();
            const bg = el.style.backgroundImage || '';
            if (/for development purposes only/i.test(el.alt || '') ||
                /for development purposes only/i.test(txt) ||
                /google_white|watermark/i.test(el.src || '') ||
                /google_white|watermark/i.test(bg)) {
                el.style.setProperty('display', 'none', 'important');
            }
        }
    }

    const observer = new MutationObserver(() => {
        corrigerStreetView();
        masquerFiligrane();
    });

    function initialiser() {
        const gsv = document.getElementById('gsv');
        if (!gsv) return;

        observer.observe(gsv, {
            attributes: true,
            attributeFilter: ['hidden'],
            childList: true,
            subtree: true
        });

        corrigerStreetView();
        masquerFiligrane();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialiser);
    } else {
        initialiser();
    }
})();
