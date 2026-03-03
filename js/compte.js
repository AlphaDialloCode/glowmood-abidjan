/* ============================================
   GLOWMOOD ABIDJAN — Mon Compte (Firebase)
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Attendre que Firebase detecte l'utilisateur
    auth.onAuthStateChanged(function(user) {
        if (!user) {
            window.location.href = 'connexion.html';
            return;
        }

        var params = new URLSearchParams(window.location.search);
        var tab = params.get('tab') || 'profil';

        // Charger les infos utilisateur depuis Firestore
        firebaseGetUtilisateur(user.uid).then(function(userData) {
            if (!userData) {
                window.location.href = 'connexion.html';
                return;
            }
            afficherCompte(userData, user.uid, tab);
        });
    });
});

function afficherCompte(userData, uid, tab) {
    var container = document.getElementById('accountContent');

    var sidebarHtml = '<div class="account-sidebar">' +
        '<div class="account-sidebar-header"><div class="account-sidebar-name">' + userData.prenom + ' ' + userData.nom + '</div>' +
        '<div class="account-sidebar-email">' + userData.email + '</div></div>' +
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
            '<div class="form-group"><label class="form-label">Prenom</label><input type="text" class="form-input" id="editPrenom" value="' + (userData.prenom || '') + '"></div>' +
            '<div class="form-group"><label class="form-label">Nom</label><input type="text" class="form-input" id="editNom" value="' + (userData.nom || '') + '"></div></div>' +
            '<div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" value="' + userData.email + '" readonly style="opacity:0.6;"></div>' +
            '<div class="form-group"><label class="form-label">Telephone</label><input type="tel" class="form-input" id="editTel" value="' + (userData.telephone || '') + '"></div>' +
            '<button class="btn btn-primary" id="saveProfileBtn" style="margin-top:var(--space-md);">Sauvegarder</button></div>';
    } else if (tab === 'commandes') {
        contentHtml = '<div class="account-content"><h2 class="account-content-title">Mes Commandes</h2>' +
            '<div id="ordersList"><div style="text-align:center;padding:var(--space-xl);"><div class="loader" style="margin:0 auto;"></div><p style="margin-top:var(--space-md);color:var(--text-muted);">Chargement...</p></div></div></div>';
    }

    container.innerHTML = '<div class="account-layout">' + sidebarHtml + contentHtml + '</div>';

    // Ajouter les evenements
    if (tab === 'profil') {
        document.getElementById('saveProfileBtn').addEventListener('click', function() {
            var btn = this;
            btn.textContent = 'Sauvegarde...';
            btn.disabled = true;

            firebaseUpdateProfil(uid, {
                prenom: document.getElementById('editPrenom').value.trim(),
                nom: document.getElementById('editNom').value.trim(),
                telephone: document.getElementById('editTel').value.trim()
            }).then(function() {
                btn.textContent = 'Sauvegarder';
                btn.disabled = false;
                // Mettre a jour le localStorage aussi
                var session = JSON.parse(localStorage.getItem('glowmood_user') || '{}');
                session.prenom = document.getElementById('editPrenom').value.trim();
                session.nom = document.getElementById('editNom').value.trim();
                session.telephone = document.getElementById('editTel').value.trim();
                localStorage.setItem('glowmood_user', JSON.stringify(session));
                showToast('Profil mis a jour ! ✅');
            }).catch(function() {
                btn.textContent = 'Sauvegarder';
                btn.disabled = false;
                showToast('Erreur lors de la sauvegarde');
            });
        });
    }

    if (tab === 'commandes') {
        firebaseGetCommandes(uid).then(function(commandes) {
            var list = document.getElementById('ordersList');
            if (commandes.length === 0) {
                list.innerHTML = '<p style="text-align:center;padding:var(--space-2xl);color:var(--text-muted);">Aucune commande pour le moment.</p>';
            } else {
                var html = '';
                commandes.forEach(function(cmd) {
                    var date = cmd.createdAt ? cmd.createdAt.toDate().toLocaleDateString('fr-FR') : cmd.date || '';
                    html += '<div class="order-item"><div class="order-info"><div class="order-number">' + cmd.numero + '</div>' +
                        '<div class="order-date">' + date + ' — ' + (cmd.articles ? cmd.articles.length : 0) + ' article(s)</div></div>' +
                        '<div class="order-total">' + formatPrix(cmd.total) + '</div>' +
                        '<span class="order-status pending">' + (cmd.statut || 'En attente') + '</span></div>';
                });
                list.innerHTML = html;
            }
        });
    }
}

function deconnexion() {
    firebaseDeconnexion().then(function() {
        localStorage.removeItem('glowmood_user');
        window.location.href = 'connexion.html';
    });
}

function showToast(msg) {
    var t = document.createElement('div'); t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--text-primary);color:var(--bg-primary);padding:12px 24px;border-radius:24px;font-size:14px;font-weight:600;z-index:9999;animation:fadeInUp .3s ease;box-shadow:0 8px 24px rgba(0,0,0,.2);';
    document.body.appendChild(t); setTimeout(function(){t.remove();},2500);
}
