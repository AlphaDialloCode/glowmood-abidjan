/* ============================================
   GLOWMOOD ABIDJAN — Mon Compte
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    var user = JSON.parse(localStorage.getItem('glowmood_user') || 'null');
    var container = document.getElementById('accountContent');

    if (!user) {
        window.location.href = 'connexion.html';
        return;
    }

    var params = new URLSearchParams(window.location.search);
    var tab = params.get('tab') || 'profil';

    // Sidebar
    var sidebarHtml = '<div class="account-sidebar">' +
        '<div class="account-sidebar-header"><div class="account-sidebar-name">' + user.prenom + ' ' + user.nom + '</div>' +
        '<div class="account-sidebar-email">' + user.email + '</div></div>' +
        '<nav class="account-nav">' +
        '<a href="mon-compte.html?tab=profil" class="account-nav-link' + (tab === 'profil' ? ' active' : '') + '">👤 Mon Profil</a>' +
        '<a href="mon-compte.html?tab=commandes" class="account-nav-link' + (tab === 'commandes' ? ' active' : '') + '">📦 Mes Commandes</a>' +
        '<a href="wishlist.html" class="account-nav-link">❤️ Mes Favoris</a>' +
        '<a href="#" class="account-nav-link logout" onclick="deconnexion()">🚪 Deconnexion</a>' +
        '</nav></div>';

    var contentHtml = '';

    if (tab === 'profil') {
        contentHtml = '<div class="account-content"><h2 class="account-content-title">Mon Profil</h2>' +
            '<div class="form-row" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);">' +
            '<div class="form-group"><label class="form-label">Prenom</label><input type="text" class="form-input" id="editPrenom" value="' + (user.prenom || '') + '"></div>' +
            '<div class="form-group"><label class="form-label">Nom</label><input type="text" class="form-input" id="editNom" value="' + (user.nom || '') + '"></div></div>' +
            '<div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" value="' + user.email + '" readonly style="opacity:0.6;"></div>' +
            '<div class="form-group"><label class="form-label">Telephone</label><input type="tel" class="form-input" id="editTel" value="' + (user.telephone || '') + '"></div>' +
            '<button class="btn btn-primary" onclick="sauvegarderProfil()" style="margin-top:var(--space-md);">Sauvegarder</button></div>';
    } else if (tab === 'commandes') {
        var commandes = JSON.parse(localStorage.getItem('glowmood_orders') || '[]');
        contentHtml = '<div class="account-content"><h2 class="account-content-title">Mes Commandes</h2>';
        if (commandes.length === 0) {
            contentHtml += '<p style="text-align:center;padding:var(--space-2xl);color:var(--text-muted);">Aucune commande pour le moment.</p>';
        } else {
            commandes.reverse().forEach(function(cmd) {
                contentHtml += '<div class="order-item"><div class="order-info"><div class="order-number">' + cmd.numero + '</div>' +
                    '<div class="order-date">' + cmd.date + ' — ' + cmd.articles.length + ' article(s)</div></div>' +
                    '<div class="order-total">' + formatPrix(cmd.total) + '</div>' +
                    '<span class="order-status pending">En attente</span></div>';
            });
        }
        contentHtml += '</div>';
    }

    container.innerHTML = '<div class="account-layout">' + sidebarHtml + contentHtml + '</div>';
});

function sauvegarderProfil() {
    var user = JSON.parse(localStorage.getItem('glowmood_user') || '{}');
    user.prenom = document.getElementById('editPrenom').value.trim();
    user.nom = document.getElementById('editNom').value.trim();
    user.telephone = document.getElementById('editTel').value.trim();
    localStorage.setItem('glowmood_user', JSON.stringify(user));

    var users = JSON.parse(localStorage.getItem('glowmood_users') || '[]');
    var idx = users.findIndex(function(u) { return u.id === user.id; });
    if (idx >= 0) { users[idx].prenom = user.prenom; users[idx].nom = user.nom; users[idx].telephone = user.telephone; localStorage.setItem('glowmood_users', JSON.stringify(users)); }

    showToast('Profil mis a jour ! ✅');
}

function deconnexion() {
    localStorage.removeItem('glowmood_user');
    window.location.href = 'connexion.html';
}

function showToast(msg) {
    var t = document.createElement('div'); t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--text-primary);color:var(--bg-primary);padding:12px 24px;border-radius:24px;font-size:14px;font-weight:600;z-index:9999;animation:fadeInUp .3s ease;box-shadow:0 8px 24px rgba(0,0,0,.2);';
    document.body.appendChild(t); setTimeout(function(){t.remove();},2500);
}
