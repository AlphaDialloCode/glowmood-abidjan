/* ============================================
   GLOWMOOD ABIDJAN — Page Panier
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    var imgPrefix = '../';
    var promoAppliquee = null;

    function chargerPanier() {
        return JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
    }

    function sauvegarderPanier(panier) {
        localStorage.setItem('glowmood_cart', JSON.stringify(panier));
        if (window.mettreAJourBadges) window.mettreAJourBadges();
        // Sync avec Firebase si connecte
        if (typeof firebaseSyncPanier === 'function') firebaseSyncPanier();
    }

    function afficherPanier() {
        var panier = chargerPanier();
        var container = document.getElementById('cartContent');

        if (panier.length === 0) {
            container.innerHTML = '<div class="cart-empty">' +
                '<div class="cart-empty-icon">🛒</div>' +
                '<h2 class="cart-empty-title">Votre panier est vide</h2>' +
                '<p class="cart-empty-text">Parcourez notre catalogue et ajoutez des produits a votre panier.</p>' +
                '<a href="catalogue.html" class="btn btn-primary btn-lg">Decouvrir nos produits</a></div>';
            return;
        }

        // Calculer les totaux
        var sousTotal = 0;
        var itemsHtml = '';

        panier.forEach(function (item) {
            var produit = getProduitById(item.id);
            if (!produit) return;

            var totalLigne = produit.prix * item.quantite;
            sousTotal += totalLigne;
            var marque = MARQUES.find(function (m) { return m.id === produit.marque; });

            itemsHtml += '<div class="cart-item" data-id="' + item.id + '">' +
                '<div class="cart-product">' +
                '<img src="' + imgPrefix + produit.images[0] + '" alt="' + produit.nom + '" class="cart-product-img" onerror="this.src=\'https://via.placeholder.com/80x80/e9ecef/6c757d?text=📱\'">' +
                '<div class="cart-product-info">' +
                '<span class="cart-product-brand">' + (marque ? marque.name : '') + '</span>' +
                '<a href="produit.html?id=' + produit.id + '" class="cart-product-name">' + produit.nom + '</a>' +
                '</div></div>' +
                '<div class="cart-price">' + formatPrix(produit.prix) + '</div>' +
                '<div class="cart-quantity"><div class="cart-qty-selector">' +
                '<button class="cart-qty-btn" onclick="modifierQuantite(\'' + item.id + '\', -1)">−</button>' +
                '<input type="text" class="cart-qty-value" value="' + item.quantite + '" readonly>' +
                '<button class="cart-qty-btn" onclick="modifierQuantite(\'' + item.id + '\', 1)">+</button>' +
                '</div></div>' +
                '<div class="cart-total">' + formatPrix(totalLigne) + '</div>' +
                '<button class="cart-remove" onclick="supprimerArticle(\'' + item.id + '\')" aria-label="Supprimer">' +
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>' +
                '</button></div>';
        });

        // Reduction promo
        var reductionPromo = 0;
        var promoHtml = '';

        if (promoAppliquee) {
            reductionPromo = calculerReductionPromo(promoAppliquee, sousTotal);
            promoHtml = '<div class="cart-promo-applied">' +
                '<span class="promo-code">✅ ' + promoAppliquee.code + ' — ' + promoAppliquee.description + '</span>' +
                '<button class="promo-remove" onclick="retirerPromo()">Retirer</button></div>';
        }

        var livraison = 3000; // Standard par defaut
        if (promoAppliquee && promoAppliquee.type === 'livraison') livraison = 0;

        var total = sousTotal - reductionPromo + livraison;
        var nbArticles = panier.reduce(function (sum, item) { return sum + item.quantite; }, 0);

        // Assembler
        container.innerHTML = '<div class="cart-layout">' +
            '<div>' +
            '<div class="cart-header-row"><span>Produit</span><span>Prix</span><span>Quantite</span><span>Total</span><span></span></div>' +
            '<div class="cart-items">' + itemsHtml + '</div>' +
            '<div style="margin-top:var(--space-lg);display:flex;justify-content:space-between;align-items:center;">' +
            '<a href="catalogue.html" style="font-size:var(--fs-sm);color:var(--primary);text-decoration:none;font-weight:600;">← Continuer mes achats</a>' +
            '<button class="btn btn-danger btn-sm" onclick="viderPanier()">Vider le panier</button>' +
            '</div></div>' +

            '<div class="cart-summary">' +
            '<h3 class="cart-summary-title">Resume de la commande</h3>' +
            '<div class="cart-summary-row"><span class="label">Articles (' + nbArticles + ')</span><span class="value">' + formatPrix(sousTotal) + '</span></div>' +
            (reductionPromo > 0 ? '<div class="cart-summary-row discount"><span class="label">Reduction</span><span class="value">-' + formatPrix(reductionPromo) + '</span></div>' : '') +
            '<div class="cart-summary-row"><span class="label">Livraison</span><span class="value">' + (livraison === 0 ? '<span style="color:var(--success)">Gratuite</span>' : formatPrix(livraison)) + '</span></div>' +
            '<div class="cart-summary-divider"></div>' +
            '<div class="cart-summary-total"><span class="label">Total</span><span class="value">' + formatPrix(total) + '</span></div>' +

            '<div class="cart-promo">' +
            '<div class="cart-promo-title">Code promo</div>' +
            '<div class="cart-promo-form">' +
            '<input type="text" class="cart-promo-input" id="promoInput" placeholder="Entrez votre code">' +
            '<button class="cart-promo-btn" onclick="appliquerPromo()">Appliquer</button></div>' +
            '<div class="cart-promo-message" id="promoMessage"></div>' +
            promoHtml +
            '</div>' +

            '<div class="cart-actions">' +
            '<a href="checkout.html" class="btn btn-primary btn-lg">Passer la commande</a>' +
            '</div>' +
            '<div class="cart-continue"><a href="catalogue.html">← Continuer mes achats</a></div>' +
            '</div></div>';
    }

    // === Fonctions globales ===
    window.modifierQuantite = function (id, delta) {
        var panier = chargerPanier();
        var item = panier.find(function (i) { return i.id === id; });
        if (!item) return;

        var produit = getProduitById(id);
        var newQte = item.quantite + delta;

        if (newQte < 1) {
            supprimerArticle(id);
            return;
        }

        if (produit && newQte > produit.quantiteStock) {
            showToast('Stock maximum atteint');
            return;
        }

        item.quantite = newQte;
        sauvegarderPanier(panier);
        afficherPanier();
    };

    window.supprimerArticle = function (id) {
        var panier = chargerPanier();
        panier = panier.filter(function (i) { return i.id !== id; });
        sauvegarderPanier(panier);
        afficherPanier();
        showToast('Article supprime du panier');
    };

    window.viderPanier = function () {
        if (confirm('Voulez-vous vraiment vider votre panier ?')) {
            localStorage.setItem('glowmood_cart', '[]');
            promoAppliquee = null;
            if (window.mettreAJourBadges) window.mettreAJourBadges();
            afficherPanier();
            showToast('Panier vide');
        }
    };

    window.appliquerPromo = function () {
        var input = document.getElementById('promoInput');
        var message = document.getElementById('promoMessage');
        var code = input.value.trim();

        if (!code) {
            message.textContent = 'Veuillez entrer un code promo.';
            message.className = 'cart-promo-message error';
            return;
        }

        var panier = chargerPanier();
        var sousTotal = 0;
        panier.forEach(function (item) {
            var p = getProduitById(item.id);
            if (p) sousTotal += p.prix * item.quantite;
        });

        var resultat = validerCodePromo(code, sousTotal);

        if (resultat.valide) {
            promoAppliquee = resultat.promo;
            message.textContent = 'Code promo applique !';
            message.className = 'cart-promo-message success';
            afficherPanier();
            showToast('Code promo applique ! 🎉');
        } else {
            message.textContent = resultat.message;
            message.className = 'cart-promo-message error';
        }
    };

    window.retirerPromo = function () {
        promoAppliquee = null;
        afficherPanier();
        showToast('Code promo retire');
    };

    // === Init ===
    afficherPanier();
});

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
