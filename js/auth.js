/* ============================================
   GLOWMOOD ABIDJAN — Authentification
   ============================================ */

// === Inscription ===
function inscription(e) {
    e.preventDefault();
    var prenom = document.getElementById('prenom').value.trim();
    var nom = document.getElementById('nom').value.trim();
    var email = document.getElementById('email').value.trim();
    var telephone = document.getElementById('telephone').value.trim();
    var mdp = document.getElementById('mdp').value;
    var mdp2 = document.getElementById('mdp2').value;
    var erreur = document.getElementById('authError');

    if (!prenom || !nom || !email || !telephone || !mdp) {
        erreur.textContent = 'Veuillez remplir tous les champs.';
        erreur.classList.add('active');
        return;
    }
    if (mdp.length < 6) {
        erreur.textContent = 'Le mot de passe doit contenir au moins 6 caracteres.';
        erreur.classList.add('active');
        return;
    }
    if (mdp !== mdp2) {
        erreur.textContent = 'Les mots de passe ne correspondent pas.';
        erreur.classList.add('active');
        return;
    }

    var users = JSON.parse(localStorage.getItem('glowmood_users') || '[]');
    if (users.find(function(u) { return u.email === email; })) {
        erreur.textContent = 'Cet email est deja utilise.';
        erreur.classList.add('active');
        return;
    }

    var user = { id: Date.now(), prenom: prenom, nom: nom, email: email, telephone: telephone, mdp: mdp, dateInscription: new Date().toLocaleDateString('fr-FR') };
    users.push(user);
    localStorage.setItem('glowmood_users', JSON.stringify(users));

    var session = { id: user.id, prenom: user.prenom, nom: user.nom, email: user.email, telephone: user.telephone };
    localStorage.setItem('glowmood_user', JSON.stringify(session));

    window.location.href = '../index.html';
}

// === Connexion ===
function connexion(e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim();
    var mdp = document.getElementById('mdp').value;
    var erreur = document.getElementById('authError');

    if (!email || !mdp) {
        erreur.textContent = 'Veuillez remplir tous les champs.';
        erreur.classList.add('active');
        return;
    }

    var users = JSON.parse(localStorage.getItem('glowmood_users') || '[]');
    var user = users.find(function(u) { return u.email === email && u.mdp === mdp; });

    if (!user) {
        erreur.textContent = 'Email ou mot de passe incorrect.';
        erreur.classList.add('active');
        return;
    }

    var session = { id: user.id, prenom: user.prenom, nom: user.nom, email: user.email, telephone: user.telephone };
    localStorage.setItem('glowmood_user', JSON.stringify(session));

    window.location.href = '../index.html';
}

// === Deconnexion ===
function deconnexion() {
    localStorage.removeItem('glowmood_user');
    window.location.href = '../index.html';
}
