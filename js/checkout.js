/* ============================================
   GLOWMOOD ABIDJAN — Page Checkout
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    var imgPrefix = '../';
    var panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
    var container = document.getElementById('checkoutContent');

    // Rediriger si panier vide
    if (panier.length === 0) {
        container.innerHTML = '<div class="cart-empty" style="text-align:center;padding:var(--space-4xl);">' +
            '<div style="font-size:5rem;margin-bottom:var(--space-lg);">🛒</div>' +
            '<h2 style="font-size:var(--fs-2xl);font-weight:800;margin-bottom:var(--space-sm);">Votre panier est vide</h2>' +
            '<p style="color:var(--text-secondary);margin-bottom:var(--space-xl);">Ajoutez des produits avant de passer commande.</p>' +
            '<a href="catalogue.html" class="btn btn-primary btn-lg">Decouvrir nos produits</a></div>';
        return;
    }

    var livraisonChoisie = 'standard';
    var paiementChoisi = 'mobile-money';

    function getLivraisonPrix() {
        var option = OPTIONS_LIVRAISON.find(function (o) { return o.id === livraisonChoisie; });
        return option ? option.prix : 3000;
    }

    function calculerTotaux() {
        var sousTotal = 0;
        panier.forEach(function (item) {
            var p = getProduitById(item.id);
            if (p) sousTotal += p.prix * item.quantite;
        });
        var livraison = getLivraisonPrix();
        var total = sousTotal + livraison;
        var nbArticles = panier.reduce(function (s, i) { return s + i.quantite; }, 0);
        return { sousTotal: sousTotal, livraison: livraison, total: total, nbArticles: nbArticles };
    }

    function afficherCheckout() {
        var totaux = calculerTotaux();

        // Items resume
        var itemsHtml = '';
        panier.forEach(function (item) {
            var p = getProduitById(item.id);
            if (!p) return;
            itemsHtml += '<div class="checkout-item">' +
                '<img src="' + imgPrefix + p.images[0] + '" alt="' + p.nom + '" class="checkout-item-img" onerror="this.src=\'https://via.placeholder.com/56x56/e9ecef/6c757d?text=📱\'">' +
                '<div class="checkout-item-info"><div class="checkout-item-name">' + p.nom + '</div>' +
                '<div class="checkout-item-qty">Qte: ' + item.quantite + '</div></div>' +
                '<div class="checkout-item-price">' + formatPrix(p.prix * item.quantite) + '</div></div>';
        });

        // Options livraison
        var livraisonHtml = '';
        OPTIONS_LIVRAISON.forEach(function (opt) {
            var selected = opt.id === livraisonChoisie ? ' selected' : '';
            var checked = opt.id === livraisonChoisie ? ' checked' : '';
            livraisonHtml += '<label class="delivery-option' + selected + '" onclick="choisirLivraison(\'' + opt.id + '\')">' +
                '<input type="radio" name="livraison" value="' + opt.id + '"' + checked + '>' +
                '<div class="delivery-option-info"><div class="delivery-option-name">' + opt.nom + '</div>' +
                '<div class="delivery-option-desc">' + opt.delai + '</div></div>' +
                '<div class="delivery-option-price' + (opt.prix === 0 ? ' free' : '') + '">' + (opt.prix === 0 ? 'Gratuit' : formatPrix(opt.prix)) + '</div></label>';
        });

        container.innerHTML = '<div class="checkout-steps">' +
            '<div class="checkout-step completed"><span class="step-number">✓</span><span class="step-label">Panier</span></div>' +
            '<span class="step-separator"></span>' +
            '<div class="checkout-step active"><span class="step-number">2</span><span class="step-label">Informations</span></div>' +
            '<span class="step-separator"></span>' +
            '<div class="checkout-step"><span class="step-number">3</span><span class="step-label">Confirmation</span></div>' +
            '</div>' +

            '<div class="checkout-layout">' +
            '<div>' +

            // Section Infos personnelles
            '<div class="checkout-section">' +
            '<h3 class="checkout-section-title"><span class="icon">👤</span> Informations personnelles</h3>' +
            '<div class="form-row"><div class="form-group"><label class="form-label">Prenom *</label><input type="text" class="form-input" id="prenom" placeholder="Votre prenom" required></div>' +
            '<div class="form-group"><label class="form-label">Nom *</label><input type="text" class="form-input" id="nom" placeholder="Votre nom" required></div></div>' +
            '<div class="form-row"><div class="form-group"><label class="form-label">Email *</label><input type="email" class="form-input" id="email" placeholder="votre@email.com" required></div>' +
            '<div class="form-group"><label class="form-label">Telephone *</label><input type="tel" class="form-input" id="telephone" placeholder="+225 07 00 00 00 00" required></div></div>' +
            '</div>' +

            // Section Adresse de livraison
            '<div class="checkout-section">' +
            '<h3 class="checkout-section-title"><span class="icon">📍</span> Adresse de livraison</h3>' +
            '<div class="form-group"><label class="form-label">Adresse *</label><input type="text" class="form-input" id="adresse" placeholder="Numero et nom de rue" required></div>' +
            '<div class="form-row"><div class="form-group"><label class="form-label">Commune *</label><input type="text" class="form-input" id="commune" placeholder="Ex: Cocody, Yopougon, Plateau..." required></div>' +
            '<div class="form-group"><label class="form-label">Ville</label><input type="text" class="form-input" id="ville" value="Abidjan" readonly></div></div>' +
            '<div class="form-group"><label class="form-label">Instructions de livraison</label><textarea class="form-input" id="instructions" rows="2" placeholder="Ex: A cote de la pharmacie, batiment bleu..."></textarea></div>' +
            '</div>' +

            // Section Livraison
            '<div class="checkout-section">' +
            '<h3 class="checkout-section-title"><span class="icon">🚚</span> Mode de livraison</h3>' +
            '<div class="delivery-options">' + livraisonHtml + '</div></div>' +

            // Section Paiement
            '<div class="checkout-section">' +
            '<h3 class="checkout-section-title"><span class="icon">💳</span> Mode de paiement</h3>' +
            '<div class="payment-options">' +
            '<label class="payment-option selected" onclick="choisirPaiement(\'mobile-money\')">' +
            '<input type="radio" name="paiement" value="mobile-money" checked>' +
            '<span class="payment-icon">📱</span>' +
            '<div class="payment-option-info"><div class="payment-option-name">Mobile Money</div>' +
            '<div class="payment-option-desc">Orange Money, MTN Mobile Money, Wave</div></div></label>' +
            '<label class="payment-option" onclick="choisirPaiement(\'visa\')">' +
            '<input type="radio" name="paiement" value="visa">' +
            '<span class="payment-icon">💳</span>' +
            '<div class="payment-option-info"><div class="payment-option-name">Carte Visa / Mastercard</div>' +
            '<div class="payment-option-desc">Paiement securise par carte bancaire</div></div></label>' +
            '<label class="payment-option" onclick="choisirPaiement(\'virement\')">' +
            '<input type="radio" name="paiement" value="virement">' +
            '<span class="payment-icon">🏦</span>' +
            '<div class="payment-option-info"><div class="payment-option-name">Virement bancaire</div>' +
            '<div class="payment-option-desc">Transfert direct vers notre compte</div></div></label>' +
            '</div></div>' +

            '</div>' +

            // Sidebar Resume
            '<div class="checkout-summary">' +
            '<h3 class="checkout-summary-title">Votre commande</h3>' +
            '<div class="checkout-items">' + itemsHtml + '</div>' +
            '<div class="checkout-summary-divider"></div>' +
            '<div class="checkout-summary-row"><span class="label">Sous-total (' + totaux.nbArticles + ' articles)</span><span class="value">' + formatPrix(totaux.sousTotal) + '</span></div>' +
            '<div class="checkout-summary-row"><span class="label">Livraison</span><span class="value">' + (totaux.livraison === 0 ? '<span style="color:var(--success)">Gratuite</span>' : formatPrix(totaux.livraison)) + '</span></div>' +
            '<div class="checkout-summary-divider"></div>' +
            '<div class="checkout-summary-total"><span class="label">Total</span><span class="value">' + formatPrix(totaux.total) + '</span></div>' +
            '<button class="btn btn-primary btn-lg checkout-submit" onclick="validerCommande()">Confirmer la commande</button>' +
            '<div class="checkout-secure">🔒 Paiement 100% securise</div>' +
            '</div>' +

            '</div>';

        // Pre-remplir si connecte
        var user = JSON.parse(localStorage.getItem('glowmood_user') || 'null');
        if (user) {
            if (user.prenom && document.getElementById('prenom')) document.getElementById('prenom').value = user.prenom;
            if (user.nom && document.getElementById('nom')) document.getElementById('nom').value = user.nom;
            if (user.email && document.getElementById('email')) document.getElementById('email').value = user.email;
            if (user.telephone && document.getElementById('telephone')) document.getElementById('telephone').value = user.telephone;
            if (user.adresse && document.getElementById('adresse')) document.getElementById('adresse').value = user.adresse;
            if (user.commune && document.getElementById('commune')) document.getElementById('commune').value = user.commune;
        }
    }

    // === Fonctions globales ===
    window.choisirLivraison = function (id) {
        livraisonChoisie = id;
        afficherCheckout();
    };

    window.choisirPaiement = function (id) {
        paiementChoisi = id;
        document.querySelectorAll('.payment-option').forEach(function (opt) { opt.classList.remove('selected'); });
        var radio = document.querySelector('input[value="' + id + '"]');
        if (radio) {
            radio.checked = true;
            radio.closest('.payment-option').classList.add('selected');
        }
    };

    window.validerCommande = function () {
        // Validation
        var prenom = document.getElementById('prenom').value.trim();
        var nom = document.getElementById('nom').value.trim();
        var email = document.getElementById('email').value.trim();
        var telephone = document.getElementById('telephone').value.trim();
        var adresse = document.getElementById('adresse').value.trim();
        var commune = document.getElementById('commune').value.trim();

        if (!prenom || !nom || !email || !telephone || !adresse || !commune) {
            showToast('Veuillez remplir tous les champs obligatoires');
            return;
        }

        if (!email.includes('@')) {
            showToast('Veuillez entrer un email valide');
            return;
        }

        // Generer numero de commande
        var orderNum = 'GM-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();

        // Sauvegarder la commande
        var totaux = calculerTotaux();
        var commande = {
            numero: orderNum,
            date: new Date().toLocaleDateString('fr-FR'),
            client: { prenom: prenom, nom: nom, email: email, telephone: telephone, adresse: adresse, commune: commune, ville: 'Abidjan' },
            articles: panier.map(function (item) {
                var p = getProduitById(item.id);
                return { id: item.id, nom: p ? p.nom : '', prix: p ? p.prix : 0, quantite: item.quantite };
            }),
            livraison: livraisonChoisie,
            paiement: paiementChoisi,
            sousTotal: totaux.sousTotal,
            fraisLivraison: totaux.livraison,
            total: totaux.total,
            statut: 'en_attente'
        };

        // Sauvegarder aussi en local (backup)
        var commandes = JSON.parse(localStorage.getItem('glowmood_orders') || '[]');
        commandes.push(commande);
        localStorage.setItem('glowmood_orders', JSON.stringify(commandes));

        // Sauvegarder dans Firebase
        if (typeof firebaseSauvegarderCommande === 'function') {
            firebaseSauvegarderCommande(commande);
        }

        // Vider le panier
        localStorage.setItem('glowmood_cart', '[]');
        if (window.mettreAJourBadges) window.mettreAJourBadges();

        // Afficher confirmation
        container.innerHTML = '<div class="checkout-steps">' +
            '<div class="checkout-step completed"><span class="step-number">✓</span><span class="step-label">Panier</span></div>' +
            '<span class="step-separator"></span>' +
            '<div class="checkout-step completed"><span class="step-number">✓</span><span class="step-label">Informations</span></div>' +
            '<span class="step-separator"></span>' +
            '<div class="checkout-step active"><span class="step-number">3</span><span class="step-label">Confirmation</span></div></div>' +

            '<div class="order-confirmation">' +
            '<div class="order-confirmation-icon">✅</div>' +
            '<h2 class="order-confirmation-title">Commande confirmee !</h2>' +
            '<p class="order-confirmation-text">Merci ' + prenom + ' ! Votre commande a ete enregistree avec succes.</p>' +
            '<div class="order-number">' + orderNum + '</div>' +
            '<p class="order-confirmation-text">Vous recevrez un email de confirmation a <strong>' + email + '</strong>.<br>Nous vous contacterons au <strong>' + telephone + '</strong> pour la livraison.</p>' +
            '<div style="display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap;margin-top:var(--space-xl);">' +
            '<a href="../index.html" class="btn btn-primary btn-lg">Retour a l\'accueil</a>' +
            '<a href="catalogue.html" class="btn btn-outline btn-lg">Continuer mes achats</a></div></div>';

        document.title = 'Commande confirmee — Glowmood Abidjan';
    };

    // === Init ===
    afficherCheckout();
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
