/* ============================================
   GLOWMOOD ABIDJAN — Header JavaScript
   ============================================ */

// Prefix images selon la page
var _imgBase = (function() {
    var p = window.location.pathname;
    if (p.indexOf('/pages/admin/') !== -1) return '../../';
    if (p.indexOf('/pages/') !== -1) return '../';
    return '';
})();

document.addEventListener('DOMContentLoaded', function () {

    // === Éléments DOM ===
    const header = document.getElementById('header');
    const searchInput = document.getElementById('searchInput');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    const searchResults = document.getElementById('searchResults');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const userBtn = document.getElementById('userBtn');
    const userDropdown = document.getElementById('userDropdown');
    const darkModeToggle = document.getElementById('darkModeToggle');

    // === Header Scroll Effect ===
    let lastScroll = 0;
    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Ajouter l'ombre au scroll
        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // === Barre de Recherche ===
    let searchTimeout;

    function handleSearch(input) {
        clearTimeout(searchTimeout);
        const terme = input.value.trim();

        if (terme.length < 2) {
            searchResults.classList.remove('active');
            searchResults.innerHTML = '';
            return;
        }

        searchTimeout = setTimeout(function () {
            const resultats = rechercherProduits(terme);
            afficherResultatsRecherche(resultats);
        }, 300);
    }

    function afficherResultatsRecherche(resultats) {
        if (resultats.length === 0) {
            searchResults.innerHTML = '<div class="search-no-result">Aucun produit trouvé</div>';
            searchResults.classList.add('active');
            return;
        }

        // Limiter à 6 résultats dans le dropdown
        const resultatsLimites = resultats.slice(0, 6);

        let html = '';
        resultatsLimites.forEach(function (produit) {
            // Déterminer le bon chemin selon la page actuelle
            const basePath = window.location.pathname.includes('/pages/') ? '' : 'pages/';
            html += `
                <a href="${basePath}produit.html?id=${produit.id}" class="search-result-item">
                    <img src="${_imgBase + produit.images[0]}" alt="${produit.nom}" class="search-result-img" 
                         onerror="this.src='https://via.placeholder.com/48x48/e9ecef/6c757d?text=📱'">
                    <div class="search-result-info">
                        <div class="search-result-name">${produit.nom}</div>
                        <div class="search-result-price">${formatPrix(produit.prix)}</div>
                    </div>
                </a>
            `;
        });

        // Ajouter le lien "Voir tous les résultats" si plus de 6
        if (resultats.length > 6) {
            const basePath = window.location.pathname.includes('/pages/') ? '' : 'pages/';
            html += `
                <a href="${basePath}catalogue.html?search=${encodeURIComponent(searchInput.value.trim())}" class="search-result-item" style="justify-content: center; color: var(--primary); font-weight: 600;">
                    Voir les ${resultats.length} résultats →
                </a>
            `;
        }

        searchResults.innerHTML = html;
        searchResults.classList.add('active');
    }

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            handleSearch(this);
        });

        searchInput.addEventListener('focus', function () {
            if (this.value.trim().length >= 2) {
                handleSearch(this);
            }
        });
    }

    if (mobileSearchInput) {
        mobileSearchInput.addEventListener('input', function () {
            searchInput.value = this.value;
            handleSearch(this);
        });
    }

    // Fermer les résultats de recherche en cliquant à l'extérieur
    document.addEventListener('click', function (e) {
        const searchContainer = document.getElementById('headerSearch');
        if (searchContainer && !searchContainer.contains(e.target)) {
            searchResults.classList.remove('active');
        }
    });

    // === Menu Hamburger (Mobile) ===
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // === Dropdown Utilisateur ===
    if (userBtn) {
        userBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
    }

    // Fermer le dropdown en cliquant à l'extérieur
    document.addEventListener('click', function (e) {
        if (userDropdown && !userDropdown.contains(e.target) && e.target !== userBtn) {
            userDropdown.classList.remove('active');
        }
    });

    // === Mise à jour de l'interface utilisateur connecté ===
    function mettreAJourHeaderUtilisateur() {
        const utilisateur = JSON.parse(localStorage.getItem('glowmood_user') || 'null');
        const userBtnText = document.querySelector('.user-btn-text');
        const dropdownHeader = document.getElementById('userDropdownHeader');
        const dropdownName = document.getElementById('userDropdownName');
        const dropdownEmail = document.getElementById('userDropdownEmail');
        const linkMonCompte = document.getElementById('linkMonCompte');
        const linkWishlist = document.getElementById('linkWishlist');
        const linkConnexion = document.getElementById('linkConnexion');
        const linkInscription = document.getElementById('linkInscription');
        const linkDeconnexion = document.getElementById('linkDeconnexion');

        if (utilisateur) {
            // Utilisateur connecté
            if (userBtnText) userBtnText.textContent = utilisateur.prenom || 'Mon Compte';
            if (dropdownHeader) {
                dropdownHeader.style.display = 'block';
                if (dropdownName) dropdownName.textContent = `${utilisateur.prenom} ${utilisateur.nom}`;
                if (dropdownEmail) dropdownEmail.textContent = utilisateur.email;
            }
            if (linkMonCompte) linkMonCompte.style.display = 'flex';
            if (linkWishlist) linkWishlist.style.display = 'flex';
            if (linkConnexion) linkConnexion.style.display = 'none';
            if (linkInscription) linkInscription.style.display = 'none';
            if (linkDeconnexion) linkDeconnexion.style.display = 'flex';
        } else {
            // Utilisateur non connecté
            if (userBtnText) userBtnText.textContent = 'Connexion';
            if (dropdownHeader) dropdownHeader.style.display = 'none';
            if (linkMonCompte) linkMonCompte.style.display = 'none';
            if (linkWishlist) linkWishlist.style.display = 'none';
            if (linkConnexion) linkConnexion.style.display = 'flex';
            if (linkInscription) linkInscription.style.display = 'flex';
            if (linkDeconnexion) linkDeconnexion.style.display = 'none';
        }
    }

    // === Mise à jour des badges (panier, wishlist, notifications) ===
    function mettreAJourBadges() {
        // Panier
        const panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = panier.reduce((sum, item) => sum + item.quantite, 0);
            cartCount.textContent = totalItems;
            cartCount.classList.toggle('hidden', totalItems === 0);
        }

        // Wishlist
        const wishlist = JSON.parse(localStorage.getItem('glowmood_wishlist') || '[]');
        const wishlistCount = document.getElementById('wishlistCount');
        if (wishlistCount) {
            wishlistCount.textContent = wishlist.length;
            wishlistCount.classList.toggle('hidden', wishlist.length === 0);
        }

        // Notifications
        const notifications = JSON.parse(localStorage.getItem('glowmood_notifications') || '[]');
        const notifCount = document.getElementById('notifCount');
        if (notifCount) {
            const nonLues = notifications.filter(n => !n.lue).length;
            notifCount.textContent = nonLues;
            notifCount.classList.toggle('hidden', nonLues === 0);
        }
    }

    // === Navigation active ===
    function marquerCategorieActive() {
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('cat');
        const navLinks = document.querySelectorAll('.nav-cat-link');

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (cat && href.includes('cat=' + cat)) {
                link.classList.add('active');
            } else if (!cat && href.includes('catalogue.html') && !href.includes('cat=')) {
                link.classList.add('active');
            }
        });
    }

    // === Initialisation ===
    mettreAJourHeaderUtilisateur();
    mettreAJourBadges();
    marquerCategorieActive();

    // Écouter les changements de localStorage (pour mettre à jour les badges en temps réel)
    window.addEventListener('storage', function () {
        mettreAJourBadges();
        mettreAJourHeaderUtilisateur();
    });

    // Exposer les fonctions pour les autres scripts
    window.mettreAJourBadges = mettreAJourBadges;
    window.mettreAJourHeaderUtilisateur = mettreAJourHeaderUtilisateur;
});

// === Fonction de déconnexion (globale) ===
function deconnexion() {
    localStorage.removeItem('glowmood_user');
    window.location.href = window.location.pathname.includes('/pages/') ? '../index.html' : 'index.html';
}
