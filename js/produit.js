/* ============================================
   GLOWMOOD ABIDJAN — Page Detail Produit
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // Prefix pour les images selon la page
    var imgPrefix = '../';

    // === Recuperer l'ID du produit depuis l'URL ===
    var params = new URLSearchParams(window.location.search);
    var produitId = params.get('id');

    if (!produitId) {
        document.getElementById('productContent').innerHTML = '<div class="catalogue-empty"><div class="catalogue-empty-icon">😕</div><h3 class="catalogue-empty-title">Produit non trouve</h3><p class="catalogue-empty-text">Ce produit n\'existe pas ou a ete supprime.</p><a href="catalogue.html" class="btn btn-primary">Voir le catalogue</a></div>';
        return;
    }

    var produit = getProduitById(produitId);

    if (!produit) {
        document.getElementById('productContent').innerHTML = '<div class="catalogue-empty"><div class="catalogue-empty-icon">😕</div><h3 class="catalogue-empty-title">Produit non trouve</h3><p class="catalogue-empty-text">Ce produit n\'existe pas ou a ete supprime.</p><a href="catalogue.html" class="btn btn-primary">Voir le catalogue</a></div>';
        return;
    }

    // === Sauvegarder dans les recemment consultes ===
    var recent = JSON.parse(localStorage.getItem('glowmood_recent') || '[]');
    recent = recent.filter(function (id) { return id !== produitId; });
    recent.unshift(produitId);
    if (recent.length > 10) recent = recent.slice(0, 10);
    localStorage.setItem('glowmood_recent', JSON.stringify(recent));

    // === Mettre a jour le titre ===
    document.title = produit.nom + ' — Glowmood Abidjan';

    // === Variables ===
    var quantite = 1;
    var marqueObj = MARQUES.find(function (m) { return m.id === produit.marque; });
    var marqueName = marqueObj ? marqueObj.name : '';
    var catObj = CATEGORIES.find(function (c) { return c.id === produit.categorie; });
    var catName = catObj ? catObj.name : '';
    var reduction = calculerReduction(produit.prix, produit.ancienPrix);
    var note = getNoteMoyenne(produit);
    var etoiles = genererEtoiles(note);

    // === Generer le contenu ===
    var content = document.getElementById('productContent');

    // Breadcrumb
    var breadcrumbHtml = '<nav class="breadcrumb">' +
        '<a href="../index.html">Accueil</a><span class="separator">/</span>' +
        '<a href="catalogue.html">Catalogue</a><span class="separator">/</span>' +
        '<a href="catalogue.html?cat=' + produit.categorie + '">' + catName + '</a><span class="separator">/</span>' +
        '<span class="current">' + produit.nom + '</span></nav>';

    // Galerie
    var galerieHtml = '<div class="product-gallery">' +
        '<img src="' + imgPrefix + produit.images[0] + '" alt="' + produit.nom + '" class="product-main-image" id="mainImage" onerror="this.src=\'https://via.placeholder.com/500x500/e9ecef/6c757d?text=' + encodeURIComponent(produit.nom) + '\'">';
    
    if (produit.images.length > 1) {
        galerieHtml += '<div class="product-thumbnails">';
        produit.images.map(function(x){return imgPrefix+x;}).forEach(function (img, i) {
            galerieHtml += '<img src="' + img + '" alt="' + produit.nom + ' ' + (i + 1) + '" class="product-thumb' + (i === 0 ? ' active' : '') + '" onclick="changeImage(\'' + img + '\', this)" onerror="this.style.display=\'none\'">';
        });
        galerieHtml += '</div>';
    }
    galerieHtml += '</div>';

    // Badges
    var badgesHtml = '<div class="product-badges">';
    if (produit.nouveau) badgesHtml += '<span class="badge badge-primary">Nouveau</span>';
    if (produit.promo) badgesHtml += '<span class="badge badge-danger">Promo</span>';
    if (produit.vedette) badgesHtml += '<span class="badge badge-warning">Vedette</span>';
    badgesHtml += '</div>';

    // Prix
    var prixHtml = '<div class="product-price-block">' +
        '<span class="product-price">' + formatPrix(produit.prix) + '</span>';
    if (produit.ancienPrix) {
        prixHtml += '<span class="product-old-price">' + formatPrix(produit.ancienPrix) + '</span>' +
            '<span class="product-discount">-' + reduction + '%</span>';
    }
    prixHtml += '</div>';

    // Stock
    var stockHtml = '<div class="product-stock">';
    if (produit.enStock) {
        stockHtml += '<span class="stock-dot in-stock"></span><span style="color:var(--success)">En stock (' + produit.quantiteStock + ' disponibles)</span>';
    } else {
        stockHtml += '<span class="stock-dot out-of-stock"></span><span style="color:var(--danger)">Rupture de stock</span>';
    }
    stockHtml += '</div>';

    // Couleurs
    var couleursHtml = '';
    if (produit.caracteristiques && produit.caracteristiques.couleurs) {
        couleursHtml = '<div class="product-colors">' +
            '<span class="product-colors-label">Couleur :</span>' +
            '<div class="color-options">';
        produit.caracteristiques.couleurs.forEach(function (couleur, i) {
            couleursHtml += '<button class="color-option' + (i === 0 ? ' active' : '') + '" onclick="selectColor(this)">' + couleur + '</button>';
        });
        couleursHtml += '</div></div>';
    }

    // Caracteristiques pour l'onglet
    var specsHtml = '<table class="specs-table">';
    if (produit.caracteristiques) {
        Object.keys(produit.caracteristiques).forEach(function (key) {
            if (key === 'couleurs') return;
            var label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
            var val = produit.caracteristiques[key];
            if (Array.isArray(val)) val = val.join(', ');
            specsHtml += '<tr><td>' + label + '</td><td>' + val + '</td></tr>';
        });
    }
    specsHtml += '</table>';

    // Avis
    var avisHtml = '';
    if (produit.avis.length > 0) {
        avisHtml += '<div class="reviews-summary"><div class="reviews-score">' +
            '<div class="reviews-score-number">' + note + '</div>' +
            '<div class="reviews-score-stars">' + etoiles + '</div>' +
            '<div class="reviews-score-count">' + produit.avis.length + ' avis</div></div></div>';
        
        produit.avis.forEach(function (avis) {
            avisHtml += '<div class="review-item">' +
                '<div class="review-header"><span class="review-author">' + avis.utilisateur + '</span><span class="review-date">' + avis.date + '</span></div>' +
                '<div class="review-stars">' + genererEtoiles(avis.note) + '</div>' +
                '<p class="review-text">' + avis.commentaire + '</p></div>';
        });
    } else {
        avisHtml = '<p style="color:var(--text-muted);text-align:center;padding:var(--space-xl);">Aucun avis pour ce produit. Soyez le premier a donner votre avis !</p>';
    }

    // Produits similaires
    var similaires = getProduitsSimilaires(produit, 4);
    var similairesHtml = '';
    if (similaires.length > 0) {
        similairesHtml = '<section class="similar-products"><div class="section-header"><h2 class="section-title">Vous aimerez aussi</h2><a href="catalogue.html?cat=' + produit.categorie + '" class="section-link">Voir plus <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="9 18 15 12 9 6"></polyline></svg></a></div><div class="similar-grid">';
        similaires.forEach(function (p) {
            var r = calculerReduction(p.prix, p.ancienPrix);
            var n = getNoteMoyenne(p);
            var e = genererEtoiles(n);
            var m = MARQUES.find(function (x) { return x.id === p.marque; });
            similairesHtml += '<div class="card"><a href="produit.html?id=' + p.id + '"><div style="position:relative;overflow:hidden;">' +
                '<img src="' + imgPrefix + p.images[0] + '" alt="' + p.nom + '" class="card-img" onerror="this.src=\'https://via.placeholder.com/300x300/e9ecef/6c757d?text=' + encodeURIComponent(p.nom) + '\'">' +
                (r > 0 ? '<span class="badge badge-danger" style="position:absolute;top:12px;left:12px;">-' + r + '%</span>' : '') +
                '</div></a><div class="card-body"><span class="card-brand">' + (m ? m.name : '') + '</span>' +
                '<a href="produit.html?id=' + p.id + '" style="text-decoration:none;"><h3 class="card-title">' + p.nom + '</h3></a>' +
                '<div class="card-rating">' + e + '<span class="count">(' + p.avis.length + ')</span></div>' +
                '<div class="flex items-center gap-sm"><span class="card-price">' + formatPrix(p.prix) + '</span>' +
                (p.ancienPrix ? '<span class="card-old-price">' + formatPrix(p.ancienPrix) + '</span>' : '') +
                '</div><div class="card-actions"><button class="btn btn-primary btn-sm" onclick="ajouterAuPanier(\'' + p.id + '\')">🛒 Ajouter</button>' +
                '<button class="btn-icon btn-secondary" onclick="toggleWishlist(\'' + p.id + '\')">♡</button></div></div></div>';
        });
        similairesHtml += '</div></section>';
    }

    // === Assembler la page ===
    content.innerHTML = breadcrumbHtml +
        '<div class="product-layout">' + galerieHtml +
        '<div class="product-info">' +
        badgesHtml +
        '<span class="product-brand">' + marqueName + '</span>' +
        '<h1 class="product-name">' + produit.nom + '</h1>' +
        '<div class="product-rating"><div class="stars">' + etoiles + '</div><span class="rating-text">' + note + '/5</span><span class="rating-count">' + produit.avis.length + ' avis</span></div>' +
        prixHtml +
        '<p class="product-description">' + produit.description + '</p>' +
        stockHtml +
        couleursHtml +
        '<div class="product-quantity"><span class="quantity-label">Quantite :</span><div class="quantity-selector">' +
        '<button class="quantity-btn" onclick="changeQuantity(-1)">−</button>' +
        '<input type="number" class="quantity-value" id="quantityInput" value="1" min="1" max="' + produit.quantiteStock + '" readonly>' +
        '<button class="quantity-btn" onclick="changeQuantity(1)">+</button></div></div>' +
        '<div class="product-actions">' +
        '<button class="btn btn-primary btn-lg" onclick="ajouterAuPanierQte(\'' + produit.id + '\')">🛒 Ajouter au panier</button>' +
        '<button class="btn btn-outline btn-lg" onclick="toggleWishlist(\'' + produit.id + '\')">♡ Favoris</button></div>' +
        '</div></div>' +
        '<div class="product-tabs"><div class="tabs-header">' +
        '<button class="tab-btn active" onclick="switchTab(\'specs\', this)">Caracteristiques</button>' +
        '<button class="tab-btn" onclick="switchTab(\'description\', this)">Description</button>' +
        '<button class="tab-btn" onclick="switchTab(\'avis\', this)">Avis (' + produit.avis.length + ')</button></div>' +
        '<div class="tab-content active" id="tab-specs">' + specsHtml + '</div>' +
        '<div class="tab-content" id="tab-description"><p class="product-description">' + produit.description + '</p></div>' +
        '<div class="tab-content" id="tab-avis">' + avisHtml + '</div></div>' +
        similairesHtml;

    // === Fonctions de la page ===
    window.changeImage = function (src, thumb) {
        document.getElementById('mainImage').src = src;
        document.querySelectorAll('.product-thumb').forEach(function (t) { t.classList.remove('active'); });
        if (thumb) thumb.classList.add('active');
    };

    window.selectColor = function (btn) {
        document.querySelectorAll('.color-option').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
    };

    window.changeQuantity = function (delta) {
        var input = document.getElementById('quantityInput');
        var val = parseInt(input.value) + delta;
        if (val >= 1 && val <= produit.quantiteStock) {
            input.value = val;
            quantite = val;
        }
    };

    window.ajouterAuPanierQte = function (id) {
        var qte = parseInt(document.getElementById('quantityInput').value);
        var panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
        var existant = panier.find(function (item) { return item.id === id; });
        if (existant) { existant.quantite += qte; } else { panier.push({ id: id, quantite: qte }); }
        localStorage.setItem('glowmood_cart', JSON.stringify(panier));
        if (window.mettreAJourBadges) window.mettreAJourBadges();
        var cartCount = document.getElementById('cartCount');
        if (cartCount) { cartCount.classList.remove('animate'); void cartCount.offsetWidth; cartCount.classList.add('animate'); }
        showToast(qte + ' x ' + produit.nom + ' ajoute au panier ! 🛒');
    };

    window.switchTab = function (tabId, btn) {
        document.querySelectorAll('.tab-content').forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
        document.getElementById('tab-' + tabId).classList.add('active');
        btn.classList.add('active');
    };
});

// === Fonctions globales ===
function ajouterAuPanier(produitId) {
    var panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
    var existant = panier.find(function (item) { return item.id === produitId; });
    if (existant) { existant.quantite++; } else { panier.push({ id: produitId, quantite: 1 }); }
    localStorage.setItem('glowmood_cart', JSON.stringify(panier));
    if (window.mettreAJourBadges) window.mettreAJourBadges();
    showToast('Produit ajoute au panier ! 🛒');
}

function toggleWishlist(produitId) {
    var wishlist = JSON.parse(localStorage.getItem('glowmood_wishlist') || '[]');
    if (wishlist.includes(produitId)) {
        wishlist = wishlist.filter(function (id) { return id !== produitId; });
        showToast('Retire des favoris');
    } else {
        wishlist.push(produitId);
        showToast('Ajoute aux favoris ! ❤️');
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
