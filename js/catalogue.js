/* ============================================
   GLOWMOOD ABIDJAN — Catalogue JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // === Éléments DOM ===
    const productsGrid = document.getElementById('catalogueProducts');
    const resultsCount = document.getElementById('resultsCount');
    const sortSelect = document.getElementById('sortSelect');
    const activeFiltersContainer = document.getElementById('activeFilters');
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const mobileFilterBtn = document.getElementById('mobileFilterBtn');
    const filterOverlay = document.getElementById('filterOverlay');
    const sidebar = document.getElementById('catalogueSidebar');
    const resetBtn = document.getElementById('resetFilters');

    // Filtres
    const filterCategories = document.querySelectorAll('.filter-cat');
    const filterMarques = document.querySelectorAll('.filter-marque');
    const filterPromo = document.getElementById('filterPromo');
    const filterNouveau = document.getElementById('filterNouveau');
    const filterEnStock = document.getElementById('filterEnStock');
    const prixMin = document.getElementById('prixMin');
    const prixMax = document.getElementById('prixMax');
    const applyPriceBtn = document.getElementById('applyPrice');

    // === État des filtres ===
    let filtresActifs = {
        categorie: null,
        marque: null,
        prixMin: null,
        prixMax: null,
        promo: false,
        nouveau: false,
        enStock: false,
        search: null
    };

    let triActif = 'defaut';
    let vueActuelle = 'grid';

    // === Lire les paramètres URL ===
    function lireParametresURL() {
        const params = new URLSearchParams(window.location.search);

        if (params.get('cat')) {
            filtresActifs.categorie = params.get('cat');
            filterCategories.forEach(function (cb) {
                if (cb.value === filtresActifs.categorie) cb.checked = true;
            });
        }

        if (params.get('marque')) {
            filtresActifs.marque = params.get('marque');
            filterMarques.forEach(function (cb) {
                if (cb.value === filtresActifs.marque) cb.checked = true;
            });
        }

        if (params.get('promo') === 'true') {
            filtresActifs.promo = true;
            if (filterPromo) filterPromo.checked = true;
        }

        if (params.get('nouveau') === 'true') {
            filtresActifs.nouveau = true;
            if (filterNouveau) filterNouveau.checked = true;
        }

        if (params.get('search')) {
            filtresActifs.search = params.get('search');
        }
    }

    // === Appliquer les filtres et afficher ===
    function appliquerFiltresEtAfficher() {
        let produits = [...PRODUITS];

        // Filtrer par recherche
        if (filtresActifs.search) {
            produits = rechercherProduits(filtresActifs.search);
        }

        // Filtrer par catégorie
        if (filtresActifs.categorie) {
            produits = produits.filter(function (p) { return p.categorie === filtresActifs.categorie; });
        }

        // Filtrer par marque
        if (filtresActifs.marque) {
            produits = produits.filter(function (p) { return p.marque === filtresActifs.marque; });
        }

        // Filtrer par prix
        if (filtresActifs.prixMin) {
            produits = produits.filter(function (p) { return p.prix >= filtresActifs.prixMin; });
        }
        if (filtresActifs.prixMax) {
            produits = produits.filter(function (p) { return p.prix <= filtresActifs.prixMax; });
        }

        // Filtrer par promo
        if (filtresActifs.promo) {
            produits = produits.filter(function (p) { return p.promo; });
        }

        // Filtrer par nouveau
        if (filtresActifs.nouveau) {
            produits = produits.filter(function (p) { return p.nouveau; });
        }

        // Filtrer par stock
        if (filtresActifs.enStock) {
            produits = produits.filter(function (p) { return p.enStock; });
        }

        // Trier
        produits = trierProduits(produits, triActif);

        // Afficher
        afficherProduits(produits);
        afficherFiltresActifs();
        mettreAJourCompteur(produits.length);
    }

    // === Afficher les produits ===
    function afficherProduits(produits) {
        if (!productsGrid) return;

        if (produits.length === 0) {
            productsGrid.innerHTML = '<div class="catalogue-empty"><div class="catalogue-empty-icon">🔍</div><h3 class="catalogue-empty-title">Aucun produit trouvé</h3><p class="catalogue-empty-text">Essayez de modifier vos filtres ou votre recherche.</p><button class="btn btn-primary" onclick="resetTousLesFiltres()">Réinitialiser les filtres</button></div>';
            return;
        }

        let html = '';
        produits.forEach(function (produit) {
            html += genererCarteProduit(produit);
        });
        productsGrid.innerHTML = html;
    }

    // === Générer carte produit ===
    function getImgPrefix() {
        var p = window.location.pathname;
        if (p.indexOf('/pages/admin/') !== -1) return '../../';
        if (p.indexOf('/pages/') !== -1) return '../';
        return '';
    }

    function genererCarteProduit(produit) {
        var imgPrefix = getImgPrefix();
        var reduction = calculerReduction(produit.prix, produit.ancienPrix);
        var note = getNoteMoyenne(produit);
        var etoiles = genererEtoiles(note);
        var marqueName = '';
        var marqueObj = MARQUES.find(function (m) { return m.id === produit.marque; });
        if (marqueObj) marqueName = marqueObj.name;

        return '<div class="card">' +
            '<a href="produit.html?id=' + produit.id + '">' +
            '<div style="position:relative;overflow:hidden;">' +
            '<img src="' + imgPrefix + produit.images[0] + '" alt="' + produit.nom + '" class="card-img" onerror="this.src=\'https://via.placeholder.com/300x300/e9ecef/6c757d?text=' + encodeURIComponent(produit.nom) + '\'">' +
            (reduction > 0 ? '<span class="badge badge-danger" style="position:absolute;top:12px;left:12px;">-' + reduction + '%</span>' : '') +
            (produit.nouveau ? '<span class="badge badge-primary" style="position:absolute;top:12px;right:12px;">Nouveau</span>' : '') +
            '</div></a>' +
            '<div class="card-body">' +
            '<span class="card-brand">' + marqueName + '</span>' +
            '<a href="produit.html?id=' + produit.id + '" style="text-decoration:none;"><h3 class="card-title">' + produit.nom + '</h3></a>' +
            '<div class="card-rating">' + etoiles + '<span class="count">(' + produit.avis.length + ')</span></div>' +
            '<div class="flex items-center gap-sm">' +
            '<span class="card-price">' + formatPrix(produit.prix) + '</span>' +
            (produit.ancienPrix ? '<span class="card-old-price">' + formatPrix(produit.ancienPrix) + '</span>' : '') +
            '</div>' +
            '<div class="card-actions">' +
            '<button class="btn btn-primary btn-sm" onclick="ajouterAuPanier(\'' + produit.id + '\')">🛒 Ajouter</button>' +
            '<button class="btn-icon btn-secondary" onclick="toggleWishlist(\'' + produit.id + '\')" aria-label="Favoris">♡</button>' +
            '</div></div></div>';
    }

    // === Mettre à jour le compteur ===
    function mettreAJourCompteur(count) {
        if (resultsCount) {
            resultsCount.innerHTML = '<strong>' + count + '</strong> produit' + (count > 1 ? 's' : '') + ' trouvé' + (count > 1 ? 's' : '');
        }
    }

    // === Afficher les filtres actifs (tags) ===
    function afficherFiltresActifs() {
        if (!activeFiltersContainer) return;

        var tags = [];

        if (filtresActifs.categorie) {
            var cat = CATEGORIES.find(function (c) { return c.id === filtresActifs.categorie; });
            if (cat) tags.push({ label: cat.name, type: 'categorie' });
        }

        if (filtresActifs.marque) {
            var marque = MARQUES.find(function (m) { return m.id === filtresActifs.marque; });
            if (marque) tags.push({ label: marque.name, type: 'marque' });
        }

        if (filtresActifs.promo) tags.push({ label: 'En promotion', type: 'promo' });
        if (filtresActifs.nouveau) tags.push({ label: 'Nouveauté', type: 'nouveau' });
        if (filtresActifs.enStock) tags.push({ label: 'En stock', type: 'enStock' });

        if (filtresActifs.prixMin || filtresActifs.prixMax) {
            var label = 'Prix: ';
            if (filtresActifs.prixMin) label += formatPrix(filtresActifs.prixMin);
            label += ' - ';
            if (filtresActifs.prixMax) label += formatPrix(filtresActifs.prixMax);
            tags.push({ label: label, type: 'prix' });
        }

        if (filtresActifs.search) {
            tags.push({ label: 'Recherche: "' + filtresActifs.search + '"', type: 'search' });
        }

        var html = '';
        tags.forEach(function (tag) {
            html += '<span class="active-filter-tag" onclick="supprimerFiltre(\'' + tag.type + '\')">' + tag.label + ' <span class="remove">×</span></span>';
        });

        activeFiltersContainer.innerHTML = html;
    }

    // === Événements Filtres ===

    // Catégories
    filterCategories.forEach(function (cb) {
        cb.addEventListener('change', function () {
            filterCategories.forEach(function (other) {
                if (other !== cb) other.checked = false;
            });
            filtresActifs.categorie = this.checked ? this.value : null;
            appliquerFiltresEtAfficher();
        });
    });

    // Marques
    filterMarques.forEach(function (cb) {
        cb.addEventListener('change', function () {
            filterMarques.forEach(function (other) {
                if (other !== cb) other.checked = false;
            });
            filtresActifs.marque = this.checked ? this.value : null;
            appliquerFiltresEtAfficher();
        });
    });

    // Promo / Nouveau / Stock
    if (filterPromo) filterPromo.addEventListener('change', function () {
        filtresActifs.promo = this.checked;
        appliquerFiltresEtAfficher();
    });

    if (filterNouveau) filterNouveau.addEventListener('change', function () {
        filtresActifs.nouveau = this.checked;
        appliquerFiltresEtAfficher();
    });

    if (filterEnStock) filterEnStock.addEventListener('change', function () {
        filtresActifs.enStock = this.checked;
        appliquerFiltresEtAfficher();
    });

    // Prix
    if (applyPriceBtn) applyPriceBtn.addEventListener('click', function () {
        filtresActifs.prixMin = prixMin.value ? parseInt(prixMin.value) : null;
        filtresActifs.prixMax = prixMax.value ? parseInt(prixMax.value) : null;
        appliquerFiltresEtAfficher();
    });

    // Tri
    if (sortSelect) sortSelect.addEventListener('change', function () {
        triActif = this.value;
        appliquerFiltresEtAfficher();
    });

    // Vue grille / liste
    if (gridViewBtn) gridViewBtn.addEventListener('click', function () {
        vueActuelle = 'grid';
        productsGrid.classList.remove('view-list');
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
    });

    if (listViewBtn) listViewBtn.addEventListener('click', function () {
        vueActuelle = 'list';
        productsGrid.classList.add('view-list');
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
    });

    // Filtre mobile
    if (mobileFilterBtn) mobileFilterBtn.addEventListener('click', function () {
        sidebar.classList.add('active');
        filterOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    if (filterOverlay) filterOverlay.addEventListener('click', function () {
        sidebar.classList.remove('active');
        filterOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Reset
    if (resetBtn) resetBtn.addEventListener('click', function () {
        resetTousLesFiltres();
    });

    // === Fonctions globales ===
    window.supprimerFiltre = function (type) {
        switch (type) {
            case 'categorie':
                filtresActifs.categorie = null;
                filterCategories.forEach(function (cb) { cb.checked = false; });
                break;
            case 'marque':
                filtresActifs.marque = null;
                filterMarques.forEach(function (cb) { cb.checked = false; });
                break;
            case 'promo':
                filtresActifs.promo = false;
                if (filterPromo) filterPromo.checked = false;
                break;
            case 'nouveau':
                filtresActifs.nouveau = false;
                if (filterNouveau) filterNouveau.checked = false;
                break;
            case 'enStock':
                filtresActifs.enStock = false;
                if (filterEnStock) filterEnStock.checked = false;
                break;
            case 'prix':
                filtresActifs.prixMin = null;
                filtresActifs.prixMax = null;
                if (prixMin) prixMin.value = '';
                if (prixMax) prixMax.value = '';
                break;
            case 'search':
                filtresActifs.search = null;
                break;
        }
        appliquerFiltresEtAfficher();
    };

    window.resetTousLesFiltres = function () {
        filtresActifs = { categorie: null, marque: null, prixMin: null, prixMax: null, promo: false, nouveau: false, enStock: false, search: null };
        filterCategories.forEach(function (cb) { cb.checked = false; });
        filterMarques.forEach(function (cb) { cb.checked = false; });
        if (filterPromo) filterPromo.checked = false;
        if (filterNouveau) filterNouveau.checked = false;
        if (filterEnStock) filterEnStock.checked = false;
        if (prixMin) prixMin.value = '';
        if (prixMax) prixMax.value = '';
        if (sortSelect) sortSelect.value = 'defaut';
        triActif = 'defaut';
        appliquerFiltresEtAfficher();
    };

    // === Initialisation ===
    lireParametresURL();
    appliquerFiltresEtAfficher();

});

// === Fonctions panier/wishlist (globales) ===
function ajouterAuPanier(produitId) {
    var panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
    var existant = panier.find(function (item) { return item.id === produitId; });
    if (existant) { existant.quantite++; } else { panier.push({ id: produitId, quantite: 1 }); }
    localStorage.setItem('glowmood_cart', JSON.stringify(panier));
    if (window.mettreAJourBadges) window.mettreAJourBadges();
    showToast('Produit ajouté au panier ! 🛒');
}

function toggleWishlist(produitId) {
    var wishlist = JSON.parse(localStorage.getItem('glowmood_wishlist') || '[]');
    if (wishlist.includes(produitId)) {
        wishlist = wishlist.filter(function (id) { return id !== produitId; });
        showToast('Retiré des favoris');
    } else {
        wishlist.push(produitId);
        showToast('Ajouté aux favoris ! ❤️');
    }
    localStorage.setItem('glowmood_wishlist', JSON.stringify(wishlist));
    if (window.mettreAJourBadges) window.mettreAJourBadges();
}

function showToast(message) {
    var existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background-color:var(--text-primary);color:var(--bg-primary);padding:12px 24px;border-radius:24px;font-size:14px;font-weight:600;z-index:9999;animation:fadeInUp 300ms ease forwards;box-shadow:0 8px 24px rgba(0,0,0,0.2);';
    document.body.appendChild(toast);
    setTimeout(function () { toast.style.opacity = '0'; toast.style.transition = 'opacity 300ms'; setTimeout(function () { toast.remove(); }, 300); }, 2500);
}
