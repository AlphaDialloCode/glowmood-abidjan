/* ============================================
   GLOWMOOD ABIDJAN — Dark Mode
   ============================================ */

(function () {

    const STORAGE_KEY = 'glowmood_theme';

    // === Détecter le thème sauvegardé ou la préférence système ===
    function getThemePreference() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return saved;

        // Vérifier la préférence système
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }

        return 'light';
    }

    // === Appliquer le thème ===
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        // Mettre à jour la meta theme-color pour mobile
        let metaTheme = document.querySelector('meta[name="theme-color"]');
        if (!metaTheme) {
            metaTheme = document.createElement('meta');
            metaTheme.name = 'theme-color';
            document.head.appendChild(metaTheme);
        }
        metaTheme.content = theme === 'dark' ? '#0F1117' : '#FFFFFF';
    }

    // === Toggle le thème ===
    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // === Initialisation immédiate (avant le DOM) ===
    applyTheme(getThemePreference());

    // === Attacher l'événement au bouton toggle ===
    document.addEventListener('DOMContentLoaded', function () {
        const toggleBtn = document.getElementById('darkModeToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', toggleTheme);
        }

        // Écouter les changements de préférence système
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
                // Appliquer seulement si l'utilisateur n'a pas de préférence sauvegardée
                if (!localStorage.getItem(STORAGE_KEY)) {
                    applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    });

    // Exposer la fonction pour utilisation externe
    window.toggleTheme = toggleTheme;

})();
