/* ============================================
   GLOWMOOD ABIDJAN — Wishlist / Favoris
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    afficherWishlist();
});

function afficherWishlist() {
    var container = document.getElementById('wishlistContent');
    var wishlist = JSON.parse(localStorage.getItem('glowmood_wishlist') || '[]');

    if (wishlist.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:var(--space-4xl);">' +
            '<div style="font-size:5rem;margin-bottom:var(--space-lg);">❤️</div>' +
            '<h2 style="font-size:var(--fs-2xl);font-weight:800;margin-bottom:var(--space-sm);">Aucun favori</h2>' +
            '<p style="color:var(--text-secondary);margin-bottom:var(--space-xl);">Explorez notre catalogue et ajoutez des produits a vos favoris.</p>' +
            '<a href="catalogue.html" class="btn btn-primary btn-lg">Decouvrir nos produits</a></div>';
        return;
    }

    var imgPrefix = '../';
    var html = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--space-lg);">';
    wishlist.forEach(function(id) {
        var p = getProduitById(id);
        if (!p) return;
        var r = calculerReduction(p.prix, p.ancienPrix);
        var m = MARQUES.find(function(x){return x.id===p.marque;});
        html += '<div class="card"><a href="produit.html?id=' + p.id + '"><div style="position:relative;overflow:hidden;">' +
            '<img src="' + imgPrefix + p.images[0] + '" alt="' + p.nom + '" class="card-img" onerror="this.src=\'https://via.placeholder.com/300x300/e9ecef/6c757d?text=📱\'">' +
            (r>0?'<span class="badge badge-danger" style="position:absolute;top:12px;left:12px;">-'+r+'%</span>':'') +
            '</div></a><div class="card-body"><span class="card-brand">'+(m?m.name:'')+'</span>' +
            '<a href="produit.html?id='+p.id+'" style="text-decoration:none;"><h3 class="card-title">'+p.nom+'</h3></a>' +
            '<div class="card-rating">'+genererEtoiles(getNoteMoyenne(p))+'<span class="count">('+p.avis.length+')</span></div>' +
            '<div class="flex items-center gap-sm"><span class="card-price">'+formatPrix(p.prix)+'</span>' +
            (p.ancienPrix?'<span class="card-old-price">'+formatPrix(p.ancienPrix)+'</span>':'') + '</div>' +
            '<div class="card-actions"><button class="btn btn-primary btn-sm" onclick="ajouterPanier(\''+p.id+'\')">🛒 Ajouter</button>' +
            '<button class="btn btn-danger btn-sm" onclick="retirerFavori(\''+p.id+'\')">✕ Retirer</button></div></div></div>';
    });
    html += '</div>';
    container.innerHTML = html;
}

function retirerFavori(id) {
    var w = JSON.parse(localStorage.getItem('glowmood_wishlist')||'[]');
    w = w.filter(function(x){return x!==id;});
    localStorage.setItem('glowmood_wishlist', JSON.stringify(w));
    if (typeof firebaseSyncWishlist === 'function') firebaseSyncWishlist();
    if(window.mettreAJourBadges) window.mettreAJourBadges();
    afficherWishlist();
}

function ajouterPanier(id) {
    var p = JSON.parse(localStorage.getItem('glowmood_cart')||'[]');
    var e = p.find(function(i){return i.id===id;});
    if(e){e.quantite++;}else{p.push({id:id,quantite:1});}
    localStorage.setItem('glowmood_cart',JSON.stringify(p));
    if(window.mettreAJourBadges) window.mettreAJourBadges();
    var t=document.createElement('div');t.textContent='Ajoute au panier ! 🛒';
    t.style.cssText='position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--text-primary);color:var(--bg-primary);padding:12px 24px;border-radius:24px;font-size:14px;font-weight:600;z-index:9999;animation:fadeInUp .3s ease;box-shadow:0 8px 24px rgba(0,0,0,.2);';
    document.body.appendChild(t);setTimeout(function(){t.remove();},2500);
}
