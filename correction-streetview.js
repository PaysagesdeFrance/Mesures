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

    const observer = new MutationObserver(corrigerStreetView);

    function initialiser() {
        const gsv = document.getElementById('gsv');
        if (!gsv) return;

        observer.observe(gsv, {
            attributes: true,
            attributeFilter: ['hidden']
        });

        corrigerStreetView();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialiser);
    } else {
        initialiser();
    }
})();
