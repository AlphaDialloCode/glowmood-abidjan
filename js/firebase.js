/* ============================================
   GLOWMOOD ABIDJAN — Firebase Configuration
   ============================================
   
   Ce fichier connecte le site a Firebase.
   Ne pas modifier sauf si tu changes de projet Firebase.
   
   ============================================ */

// Configuration Firebase
var firebaseConfig = {
    apiKey: "AIzaSyAwowaSGcXArg2R--9rLJOQ3UblAqUKF1E",
    authDomain: "glowmood-abidjan.firebaseapp.com",
    projectId: "glowmood-abidjan",
    storageBucket: "glowmood-abidjan.firebasestorage.app",
    messagingSenderId: "684996188633",
    appId: "1:684996188633:web:4a27f97b67ba5a198161c8",
    measurementId: "G-C8ZV7QMGFX"
};

// Initialiser Firebase
firebase.initializeApp(firebaseConfig);

// References globales
var auth = firebase.auth();
var db = firebase.firestore();

// ============================================
// AUTHENTIFICATION
// ============================================

// Inscription
function firebaseInscription(email, mdp, prenom, nom, telephone) {
    return auth.createUserWithEmailAndPassword(email, mdp)
        .then(function(result) {
            // Sauvegarder les infos supplementaires dans Firestore
            return db.collection('utilisateurs').doc(result.user.uid).set({
                prenom: prenom,
                nom: nom,
                email: email,
                telephone: telephone,
                dateInscription: firebase.firestore.FieldValue.serverTimestamp()
            });
        });
}

// Connexion
function firebaseConnexion(email, mdp) {
    return auth.signInWithEmailAndPassword(email, mdp);
}

// Deconnexion
function firebaseDeconnexion() {
    return auth.signOut();
}

// Recuperer les infos utilisateur depuis Firestore
function firebaseGetUtilisateur(uid) {
    return db.collection('utilisateurs').doc(uid).get()
        .then(function(doc) {
            if (doc.exists) return doc.data();
            return null;
        });
}

// Mettre a jour le profil
function firebaseUpdateProfil(uid, data) {
    return db.collection('utilisateurs').doc(uid).update(data);
}

// Ecouter les changements d'auth (connexion/deconnexion)
auth.onAuthStateChanged(function(user) {
    if (user) {
        // Utilisateur connecte
        firebaseGetUtilisateur(user.uid).then(function(userData) {
            if (userData) {
                var session = {
                    uid: user.uid,
                    prenom: userData.prenom,
                    nom: userData.nom,
                    email: user.email,
                    telephone: userData.telephone
                };
                localStorage.setItem('glowmood_user', JSON.stringify(session));
                if (window.mettreAJourHeaderUtilisateur) window.mettreAJourHeaderUtilisateur();
            }
        });
    } else {
        // Utilisateur deconnecte
        localStorage.removeItem('glowmood_user');
        if (window.mettreAJourHeaderUtilisateur) window.mettreAJourHeaderUtilisateur();
    }
});


// ============================================
// COMMANDES
// ============================================

// Sauvegarder une commande
function firebaseSauvegarderCommande(commande) {
    var user = auth.currentUser;
    commande.userId = user ? user.uid : 'anonyme';
    commande.createdAt = firebase.firestore.FieldValue.serverTimestamp();
    return db.collection('commandes').add(commande);
}

// Recuperer les commandes d'un utilisateur
function firebaseGetCommandes(uid) {
    return db.collection('commandes')
        .where('userId', '==', uid)
        .orderBy('createdAt', 'desc')
        .get()
        .then(function(snapshot) {
            var commandes = [];
            snapshot.forEach(function(doc) {
                var data = doc.data();
                data.id = doc.id;
                commandes.push(data);
            });
            return commandes;
        });
}


// ============================================
// PANIER (synchronise avec Firebase si connecte)
// ============================================

// Sauvegarder le panier dans Firebase
function firebaseSyncPanier() {
    var user = auth.currentUser;
    if (!user) return;
    var panier = JSON.parse(localStorage.getItem('glowmood_cart') || '[]');
    db.collection('paniers').doc(user.uid).set({ items: panier });
}

// Charger le panier depuis Firebase
function firebaseChargerPanier() {
    var user = auth.currentUser;
    if (!user) return Promise.resolve(null);
    return db.collection('paniers').doc(user.uid).get()
        .then(function(doc) {
            if (doc.exists && doc.data().items) {
                localStorage.setItem('glowmood_cart', JSON.stringify(doc.data().items));
                if (window.mettreAJourBadges) window.mettreAJourBadges();
                return doc.data().items;
            }
            return null;
        });
}


// ============================================
// WISHLIST (synchronise avec Firebase si connecte)
// ============================================

function firebaseSyncWishlist() {
    var user = auth.currentUser;
    if (!user) return;
    var wishlist = JSON.parse(localStorage.getItem('glowmood_wishlist') || '[]');
    db.collection('wishlists').doc(user.uid).set({ items: wishlist });
}

function firebaseChargerWishlist() {
    var user = auth.currentUser;
    if (!user) return Promise.resolve(null);
    return db.collection('wishlists').doc(user.uid).get()
        .then(function(doc) {
            if (doc.exists && doc.data().items) {
                localStorage.setItem('glowmood_wishlist', JSON.stringify(doc.data().items));
                if (window.mettreAJourBadges) window.mettreAJourBadges();
                return doc.data().items;
            }
            return null;
        });
}


// ============================================
// ADMIN — Recuperer toutes les commandes
// ============================================

function firebaseGetToutesCommandes() {
    return db.collection('commandes')
        .orderBy('createdAt', 'desc')
        .get()
        .then(function(snapshot) {
            var commandes = [];
            snapshot.forEach(function(doc) {
                var data = doc.data();
                data.id = doc.id;
                commandes.push(data);
            });
            return commandes;
        });
}

function firebaseGetTousUtilisateurs() {
    return db.collection('utilisateurs')
        .get()
        .then(function(snapshot) {
            var users = [];
            snapshot.forEach(function(doc) {
                var data = doc.data();
                data.id = doc.id;
                users.push(data);
            });
            return users;
        });
}


console.log('Firebase Glowmood initialise !');
