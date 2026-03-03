/* ============================================
   GLOWMOOD ABIDJAN — Authentification Firebase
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
    var btn = e.target.querySelector('button[type="submit"]');

    erreur.classList.remove('active');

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

    // Desactiver le bouton pendant le chargement
    btn.textContent = 'Creation en cours...';
    btn.disabled = true;

    firebaseInscription(email, mdp, prenom, nom, telephone)
        .then(function() {
            window.location.href = '../index.html';
        })
        .catch(function(error) {
            btn.textContent = 'Creer mon compte';
            btn.disabled = false;
            
            if (error.code === 'auth/email-already-in-use') {
                erreur.textContent = 'Cet email est deja utilise.';
            } else if (error.code === 'auth/weak-password') {
                erreur.textContent = 'Le mot de passe est trop faible.';
            } else if (error.code === 'auth/invalid-email') {
                erreur.textContent = 'Email invalide.';
            } else {
                erreur.textContent = 'Erreur: ' + error.message;
            }
            erreur.classList.add('active');
        });
}

// === Connexion ===
function connexion(e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim();
    var mdp = document.getElementById('mdp').value;
    var erreur = document.getElementById('authError');
    var btn = e.target.querySelector('button[type="submit"]');

    erreur.classList.remove('active');

    if (!email || !mdp) {
        erreur.textContent = 'Veuillez remplir tous les champs.';
        erreur.classList.add('active');
        return;
    }

    btn.textContent = 'Connexion en cours...';
    btn.disabled = true;

    firebaseConnexion(email, mdp)
        .then(function() {
            // Charger le panier et wishlist depuis Firebase
            return Promise.all([
                firebaseChargerPanier(),
                firebaseChargerWishlist()
            ]);
        })
        .then(function() {
            window.location.href = '../index.html';
        })
        .catch(function(error) {
            btn.textContent = 'Se connecter';
            btn.disabled = false;
            
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                erreur.textContent = 'Email ou mot de passe incorrect.';
            } else if (error.code === 'auth/too-many-requests') {
                erreur.textContent = 'Trop de tentatives. Reessayez plus tard.';
            } else {
                erreur.textContent = 'Erreur: ' + error.message;
            }
            erreur.classList.add('active');
        });
}

// === Deconnexion ===
function deconnexion() {
    firebaseDeconnexion().then(function() {
        localStorage.removeItem('glowmood_user');
        localStorage.removeItem('glowmood_cart');
        localStorage.removeItem('glowmood_wishlist');
        window.location.href = '../index.html';
    });
}
