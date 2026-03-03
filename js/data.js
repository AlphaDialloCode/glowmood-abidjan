/* ============================================
   GLOWMOOD ABIDJAN — Base de Données Produits
   ============================================ */

// === CATÉGORIES ===
const CATEGORIES = [
    { id: 'smartphones', name: 'Smartphones', icon: '📱' },
    { id: 'coques', name: 'Coques & Étuis', icon: '🛡️' },
    { id: 'chargeurs', name: 'Chargeurs & Câbles', icon: '🔌' },
    { id: 'ecouteurs', name: 'Écouteurs & Casques', icon: '🎧' },
    { id: 'montres', name: 'Montres Connectées', icon: '⌚' },
    { id: 'supports', name: 'Supports & Trépieds', icon: '📐' },
    { id: 'batteries', name: 'Batteries Externes', icon: '🔋' }
];

// === MARQUES ===
const MARQUES = [
    { id: 'apple', name: 'Apple', logo: 'assets/images/icons/apple.svg' },
    { id: 'samsung', name: 'Samsung', logo: 'assets/images/icons/samsung.svg' },
    { id: 'google', name: 'Google', logo: 'assets/images/icons/google.svg' },
    { id: 'generic', name: 'Accessoire', logo: 'assets/images/icons/generic.svg' }
];

// === PRODUITS ===
const PRODUITS = [

    // ============================================
    //  SMARTPHONES — APPLE
    // ============================================
    {
        id: 'iphone-16-pro-max',
        nom: 'iPhone 16 Pro Max',
        marque: 'apple',
        categorie: 'smartphones',
        prix: 950000,
        ancienPrix: 1050000,
        description: "L'iPhone 16 Pro Max repousse les limites avec sa puce A18 Pro, son écran Super Retina XDR de 6,9 pouces et son système de caméra pro révolutionnaire. Capture des vidéos en 4K à 120 fps et profite d'une autonomie record.",
        caracteristiques: {
            ecran: '6,9 pouces Super Retina XDR',
            processeur: 'A18 Pro',
            ram: '8 Go',
            stockage: '256 Go',
            camera: '48 MP + 12 MP + 12 MP',
            batterie: '4685 mAh',
            os: 'iOS 18',
            couleurs: ['Titane Naturel', 'Titane Bleu', 'Titane Blanc', 'Titane Noir']
        },
        images: ['assets/images/smartphones/iphone-16-pro-max.svg'],
        enStock: true,
        quantiteStock: 15,
        promo: true,
        nouveau: true,
        vedette: true,
        avis: [
            { utilisateur: 'Kouamé A.', note: 5, commentaire: 'Le meilleur iPhone jamais conçu !', date: '2025-02-15' },
            { utilisateur: 'Fatou D.', note: 4, commentaire: 'Excellent mais le prix est élevé.', date: '2025-02-10' }
        ]
    },
    {
        id: 'iphone-16-pro',
        nom: 'iPhone 16 Pro',
        marque: 'apple',
        categorie: 'smartphones',
        prix: 800000,
        ancienPrix: 880000,
        description: "L'iPhone 16 Pro offre la puissance de la puce A18 Pro dans un format plus compact de 6,3 pouces. Parfait pour ceux qui veulent le meilleur d'Apple sans le format Max.",
        caracteristiques: {
            ecran: '6,3 pouces Super Retina XDR',
            processeur: 'A18 Pro',
            ram: '8 Go',
            stockage: '256 Go',
            camera: '48 MP + 12 MP + 12 MP',
            batterie: '3582 mAh',
            os: 'iOS 18',
            couleurs: ['Titane Naturel', 'Titane Bleu', 'Titane Blanc', 'Titane Noir']
        },
        images: ['assets/images/smartphones/iphone-16-pro.svg'],
        enStock: true,
        quantiteStock: 20,
        promo: true,
        nouveau: true,
        vedette: false,
        avis: [
            { utilisateur: 'Ibrahim K.', note: 5, commentaire: 'Compact et puissant, je recommande !', date: '2025-01-28' }
        ]
    },
    {
        id: 'iphone-16',
        nom: 'iPhone 16',
        marque: 'apple',
        categorie: 'smartphones',
        prix: 600000,
        ancienPrix: null,
        description: "L'iPhone 16 avec sa puce A18, son Dynamic Island et son appareil photo de 48 MP. Un excellent choix pour entrer dans l'écosystème Apple.",
        caracteristiques: {
            ecran: '6,1 pouces Super Retina XDR',
            processeur: 'A18',
            ram: '8 Go',
            stockage: '128 Go',
            camera: '48 MP + 12 MP',
            batterie: '3561 mAh',
            os: 'iOS 18',
            couleurs: ['Noir', 'Blanc', 'Rose', 'Bleu', 'Vert']
        },
        images: ['assets/images/smartphones/iphone-16.svg'],
        enStock: true,
        quantiteStock: 30,
        promo: false,
        nouveau: true,
        vedette: true,
        avis: []
    },
    {
        id: 'iphone-15',
        nom: 'iPhone 15',
        marque: 'apple',
        categorie: 'smartphones',
        prix: 480000,
        ancienPrix: 550000,
        description: "L'iPhone 15 avec son design en aluminium, sa Dynamic Island et son port USB-C. Un excellent rapport qualité-prix pour un iPhone.",
        caracteristiques: {
            ecran: '6,1 pouces Super Retina XDR',
            processeur: 'A16 Bionic',
            ram: '6 Go',
            stockage: '128 Go',
            camera: '48 MP + 12 MP',
            batterie: '3349 mAh',
            os: 'iOS 17',
            couleurs: ['Noir', 'Bleu', 'Vert', 'Jaune', 'Rose']
        },
        images: ['assets/images/smartphones/iphone-15.svg'],
        enStock: true,
        quantiteStock: 25,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: [
            { utilisateur: 'Aya M.', note: 4, commentaire: 'Très bon téléphone, rapport qualité-prix top.', date: '2025-01-05' }
        ]
    },

    // ============================================
    //  SMARTPHONES — SAMSUNG
    // ============================================
    {
        id: 'galaxy-s25-ultra',
        nom: 'Samsung Galaxy S25 Ultra',
        marque: 'samsung',
        categorie: 'smartphones',
        prix: 900000,
        ancienPrix: 980000,
        description: "Le Galaxy S25 Ultra, bijou technologique de Samsung avec son S Pen intégré, son écran AMOLED de 6,9 pouces et son processeur Snapdragon 8 Elite. L'IA Galaxy intégrée révolutionne votre quotidien.",
        caracteristiques: {
            ecran: '6,9 pouces Dynamic AMOLED 2X',
            processeur: 'Snapdragon 8 Elite',
            ram: '12 Go',
            stockage: '256 Go',
            camera: '200 MP + 50 MP + 10 MP + 12 MP',
            batterie: '5000 mAh',
            os: 'Android 15 / One UI 7',
            couleurs: ['Titane Noir', 'Titane Gris', 'Titane Bleu', 'Titane Argent']
        },
        images: ['assets/images/smartphones/galaxy-s25-ultra.svg', 'assets/images/smartphones/galaxy-s25-ultra.svg'],
        enStock: true,
        quantiteStock: 12,
        promo: true,
        nouveau: true,
        vedette: true,
        avis: [
            { utilisateur: 'Moussa B.', note: 5, commentaire: 'Le S Pen est incroyable, appareil photo au top !', date: '2025-02-20' },
            { utilisateur: 'Aminata S.', note: 5, commentaire: 'Samsung a tout donné sur ce modèle.', date: '2025-02-18' }
        ]
    },
    {
        id: 'galaxy-s25-plus',
        nom: 'Samsung Galaxy S25+',
        marque: 'samsung',
        categorie: 'smartphones',
        prix: 700000,
        ancienPrix: null,
        description: "Le Galaxy S25+ offre un grand écran de 6,7 pouces, le processeur Snapdragon 8 Elite et l'IA Galaxy. Un flagship complet sans le S Pen.",
        caracteristiques: {
            ecran: '6,7 pouces Dynamic AMOLED 2X',
            processeur: 'Snapdragon 8 Elite',
            ram: '12 Go',
            stockage: '256 Go',
            camera: '50 MP + 10 MP + 12 MP',
            batterie: '4900 mAh',
            os: 'Android 15 / One UI 7',
            couleurs: ['Bleu Glacé', 'Gris', 'Vert Menthe', 'Rose']
        },
        images: ['assets/images/smartphones/galaxy-s25-plus.svg'],
        enStock: true,
        quantiteStock: 18,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'galaxy-s25',
        nom: 'Samsung Galaxy S25',
        marque: 'samsung',
        categorie: 'smartphones',
        prix: 550000,
        ancienPrix: null,
        description: "Le Galaxy S25, compact et puissant avec son écran de 6,2 pouces et le Snapdragon 8 Elite. L'entrée parfaite dans la gamme S25.",
        caracteristiques: {
            ecran: '6,2 pouces Dynamic AMOLED 2X',
            processeur: 'Snapdragon 8 Elite',
            ram: '12 Go',
            stockage: '128 Go',
            camera: '50 MP + 10 MP + 12 MP',
            batterie: '4000 mAh',
            os: 'Android 15 / One UI 7',
            couleurs: ['Bleu Glacé', 'Gris', 'Vert Menthe', 'Rose']
        },
        images: ['assets/images/smartphones/galaxy-s25.svg'],
        enStock: true,
        quantiteStock: 22,
        promo: false,
        nouveau: true,
        vedette: true,
        avis: [
            { utilisateur: 'Jean-Marc T.', note: 4, commentaire: 'Très bon rapport qualité-prix pour un flagship.', date: '2025-02-12' }
        ]
    },
    {
        id: 'galaxy-a55',
        nom: 'Samsung Galaxy A55',
        marque: 'samsung',
        categorie: 'smartphones',
        prix: 280000,
        ancienPrix: 320000,
        description: "Le Galaxy A55, le milieu de gamme star de Samsung avec un écran Super AMOLED, une résistance à l'eau IP67 et un design premium.",
        caracteristiques: {
            ecran: '6,6 pouces Super AMOLED',
            processeur: 'Exynos 1480',
            ram: '8 Go',
            stockage: '128 Go',
            camera: '50 MP + 12 MP + 5 MP',
            batterie: '5000 mAh',
            os: 'Android 14 / One UI 6.1',
            couleurs: ['Bleu Glacé', 'Lilas', 'Bleu Marine', 'Lime']
        },
        images: ['assets/images/smartphones/galaxy-a55.svg'],
        enStock: true,
        quantiteStock: 35,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: [
            { utilisateur: 'Adama C.', note: 4, commentaire: 'Très bon téléphone pour le prix !', date: '2025-01-15' }
        ]
    },

    // ============================================
    //  SMARTPHONES — GOOGLE PIXEL
    // ============================================
    {
        id: 'pixel-9-pro-xl',
        nom: 'Google Pixel 9 Pro XL',
        marque: 'google',
        categorie: 'smartphones',
        prix: 820000,
        ancienPrix: null,
        description: "Le Pixel 9 Pro XL, le smartphone avec la meilleure expérience photo grâce à l'IA de Google. Écran de 6,8 pouces, puce Tensor G4 et 7 ans de mises à jour garanties.",
        caracteristiques: {
            ecran: '6,8 pouces Super Actua LTPO OLED',
            processeur: 'Google Tensor G4',
            ram: '16 Go',
            stockage: '256 Go',
            camera: '50 MP + 48 MP + 48 MP',
            batterie: '5060 mAh',
            os: 'Android 15',
            couleurs: ['Obsidienne', 'Porcelaine', 'Noisette', 'Rose']
        },
        images: ['assets/images/smartphones/pixel-9-pro-xl.svg'],
        enStock: true,
        quantiteStock: 8,
        promo: false,
        nouveau: true,
        vedette: true,
        avis: [
            { utilisateur: 'Olivier N.', note: 5, commentaire: 'Les photos sont incroyables, meilleur appareil photo du marché.', date: '2025-02-08' }
        ]
    },
    {
        id: 'pixel-9-pro',
        nom: 'Google Pixel 9 Pro',
        marque: 'google',
        categorie: 'smartphones',
        prix: 680000,
        ancienPrix: 750000,
        description: "Le Pixel 9 Pro avec son écran de 6,3 pouces, l'IA Gemini intégrée et un appareil photo de classe mondiale. Compact mais surpuissant.",
        caracteristiques: {
            ecran: '6,3 pouces Super Actua LTPO OLED',
            processeur: 'Google Tensor G4',
            ram: '16 Go',
            stockage: '256 Go',
            camera: '50 MP + 48 MP + 48 MP',
            batterie: '4700 mAh',
            os: 'Android 15',
            couleurs: ['Obsidienne', 'Porcelaine', 'Noisette', 'Rose']
        },
        images: ['assets/images/smartphones/pixel-9-pro.svg'],
        enStock: true,
        quantiteStock: 10,
        promo: true,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'pixel-9',
        nom: 'Google Pixel 9',
        marque: 'google',
        categorie: 'smartphones',
        prix: 500000,
        ancienPrix: null,
        description: "Le Pixel 9, l'essentiel de l'expérience Google dans un smartphone élégant. IA Gemini, appareil photo 50 MP et 7 ans de mises à jour.",
        caracteristiques: {
            ecran: '6,3 pouces Actua OLED',
            processeur: 'Google Tensor G4',
            ram: '12 Go',
            stockage: '128 Go',
            camera: '50 MP + 48 MP',
            batterie: '4700 mAh',
            os: 'Android 15',
            couleurs: ['Obsidienne', 'Porcelaine', 'Vert Sauge', 'Rose Pivoine']
        },
        images: ['assets/images/smartphones/pixel-9.svg'],
        enStock: true,
        quantiteStock: 14,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: [
            { utilisateur: 'Sandrine L.', note: 4, commentaire: 'Simple, efficace et les photos sont magnifiques.', date: '2025-01-22' }
        ]
    },

    // ============================================
    //  ACCESSOIRES — COQUES & ÉTUIS
    // ============================================
    {
        id: 'coque-iphone-16-pm-clear',
        nom: 'Coque Transparente iPhone 16 Pro Max',
        marque: 'generic',
        categorie: 'coques',
        prix: 8000,
        ancienPrix: 12000,
        description: "Coque transparente en silicone souple avec protection anti-choc pour iPhone 16 Pro Max. Fine, légère et résistante au jaunissement.",
        caracteristiques: {
            compatibilite: 'iPhone 16 Pro Max',
            materiau: 'Silicone TPU',
            protection: 'Anti-choc, coins renforcés',
            particularites: 'Transparente, anti-jaunissement'
        },
        images: ['assets/images/accessoires/coque-iphone-16-pm-clear.svg'],
        enStock: true,
        quantiteStock: 50,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: []
    },
    {
        id: 'coque-s25-ultra-cuir',
        nom: 'Étui Cuir Samsung Galaxy S25 Ultra',
        marque: 'generic',
        categorie: 'coques',
        prix: 15000,
        ancienPrix: null,
        description: "Étui en cuir synthétique premium avec rabat magnétique et porte-cartes pour Galaxy S25 Ultra. Élégant et fonctionnel.",
        caracteristiques: {
            compatibilite: 'Samsung Galaxy S25 Ultra',
            materiau: 'Cuir synthétique PU',
            protection: 'Protection intégrale 360°',
            particularites: 'Rabat magnétique, porte-cartes, fonction support'
        },
        images: ['assets/images/accessoires/coque-s25-ultra-cuir.svg'],
        enStock: true,
        quantiteStock: 30,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'coque-pixel-9-armor',
        nom: 'Coque Renforcée Google Pixel 9',
        marque: 'generic',
        categorie: 'coques',
        prix: 10000,
        ancienPrix: null,
        description: "Coque renforcée double couche pour Pixel 9 avec béquille intégrée. Protection militaire contre les chutes jusqu'à 2 mètres.",
        caracteristiques: {
            compatibilite: 'Google Pixel 9',
            materiau: 'Polycarbonate + TPU',
            protection: 'Anti-choc grade militaire',
            particularites: 'Béquille intégrée, grip amélioré'
        },
        images: ['assets/images/accessoires/coque-pixel-9-armor.svg'],
        enStock: true,
        quantiteStock: 25,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: []
    },

    // ============================================
    //  ACCESSOIRES — CHARGEURS & CÂBLES
    // ============================================
    {
        id: 'chargeur-rapide-25w',
        nom: 'Chargeur Rapide USB-C 25W',
        marque: 'generic',
        categorie: 'chargeurs',
        prix: 8000,
        ancienPrix: 10000,
        description: "Chargeur mural rapide 25W avec port USB-C compatible avec tous les smartphones récents. Charge rapide adaptative pour Samsung et standard pour iPhone.",
        caracteristiques: {
            puissance: '25W',
            port: 'USB-C',
            compatibilite: 'iPhone, Samsung, Pixel, universel',
            particularites: 'Charge rapide, protection contre la surchauffe'
        },
        images: ['assets/images/accessoires/chargeur-25w.svg'],
        enStock: true,
        quantiteStock: 60,
        promo: true,
        nouveau: false,
        vedette: true,
        avis: [
            { utilisateur: 'Koffi R.', note: 4, commentaire: 'Charge rapidement mon S25, très satisfait.', date: '2025-02-01' }
        ]
    },
    {
        id: 'chargeur-sans-fil-15w',
        nom: 'Chargeur Sans Fil Qi2 15W',
        marque: 'generic',
        categorie: 'chargeurs',
        prix: 18000,
        ancienPrix: 22000,
        description: "Chargeur sans fil magnétique compatible MagSafe et Qi2. Charge rapide 15W avec indicateur LED et design ultra-fin.",
        caracteristiques: {
            puissance: '15W sans fil',
            port: 'USB-C (entrée)',
            compatibilite: 'MagSafe, Qi2, tous smartphones compatibles Qi',
            particularites: 'Magnétique, LED indicateur, anti-dérapant'
        },
        images: ['assets/images/accessoires/chargeur-sans-fil-15w.svg'],
        enStock: true,
        quantiteStock: 20,
        promo: true,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'cable-usbc-2m',
        nom: 'Câble USB-C vers USB-C 2m Tressé',
        marque: 'generic',
        categorie: 'chargeurs',
        prix: 5000,
        ancienPrix: null,
        description: "Câble USB-C tressé en nylon de 2 mètres. Charge rapide 60W et transfert de données à haute vitesse. Ultra résistant.",
        caracteristiques: {
            longueur: '2 mètres',
            type: 'USB-C vers USB-C',
            puissance: '60W charge rapide',
            particularites: 'Nylon tressé, connecteurs renforcés'
        },
        images: ['assets/images/accessoires/cable-usbc-2m.svg'],
        enStock: true,
        quantiteStock: 80,
        promo: false,
        nouveau: false,
        vedette: false,
        avis: []
    },

    // ============================================
    //  ACCESSOIRES — ÉCOUTEURS & CASQUES
    // ============================================
    {
        id: 'airpods-pro-2',
        nom: 'Apple AirPods Pro 2 (USB-C)',
        marque: 'apple',
        categorie: 'ecouteurs',
        prix: 180000,
        ancienPrix: 200000,
        description: "Les AirPods Pro 2 avec boîtier USB-C, réduction active du bruit, audio adaptatif et audio spatial personnalisé. Le meilleur son Apple.",
        caracteristiques: {
            type: 'Intra-auriculaires sans fil',
            anc: 'Réduction active du bruit',
            autonomie: '6h (30h avec boîtier)',
            particularites: 'Audio spatial, mode transparence, résistant à l\'eau IPX4'
        },
        images: ['assets/images/accessoires/airpods-pro-2.svg'],
        enStock: true,
        quantiteStock: 15,
        promo: true,
        nouveau: false,
        vedette: true,
        avis: [
            { utilisateur: 'Diane K.', note: 5, commentaire: 'La réduction de bruit est parfaite !', date: '2025-01-30' }
        ]
    },
    {
        id: 'galaxy-buds3-pro',
        nom: 'Samsung Galaxy Buds3 Pro',
        marque: 'samsung',
        categorie: 'ecouteurs',
        prix: 140000,
        ancienPrix: null,
        description: "Les Galaxy Buds3 Pro avec leur nouveau design, réduction de bruit intelligente IA, son Hi-Fi 24bit et codec SSC. L'audio Samsung nouvelle génération.",
        caracteristiques: {
            type: 'Intra-auriculaires sans fil',
            anc: 'ANC intelligente IA',
            autonomie: '7h (30h avec boîtier)',
            particularites: 'Son Hi-Fi 24bit, audio 360, résistant IP57'
        },
        images: ['assets/images/accessoires/galaxy-buds3-pro.svg'],
        enStock: true,
        quantiteStock: 18,
        promo: false,
        nouveau: true,
        vedette: true,
        avis: []
    },
    {
        id: 'pixel-buds-pro-2',
        nom: 'Google Pixel Buds Pro 2',
        marque: 'google',
        categorie: 'ecouteurs',
        prix: 130000,
        ancienPrix: 150000,
        description: "Les Pixel Buds Pro 2 avec puce Tensor A1, réduction de bruit exceptionnelle et intégration parfaite avec Gemini et l'écosystème Google.",
        caracteristiques: {
            type: 'Intra-auriculaires sans fil',
            anc: 'ANC avec puce Tensor A1',
            autonomie: '8h (30h avec boîtier)',
            particularites: 'Gemini intégré, détection de conversation, IPX4'
        },
        images: ['assets/images/accessoires/pixel-buds-pro-2.svg'],
        enStock: true,
        quantiteStock: 10,
        promo: true,
        nouveau: true,
        vedette: false,
        avis: []
    },

    // ============================================
    //  ACCESSOIRES — MONTRES CONNECTÉES
    // ============================================
    {
        id: 'apple-watch-ultra-2',
        nom: 'Apple Watch Ultra 2',
        marque: 'apple',
        categorie: 'montres',
        prix: 550000,
        ancienPrix: null,
        description: "L'Apple Watch Ultra 2 en titane avec écran le plus lumineux jamais conçu, GPS bi-fréquence, plongée jusqu'à 40m et autonomie de 36 heures.",
        caracteristiques: {
            ecran: '49mm OLED Always-On',
            processeur: 'Puce S9 SiP',
            autonomie: '36 heures (72h en mode économie)',
            particularites: 'Titane, GPS bi-fréquence, étanche 100m, sirène 86dB'
        },
        images: ['assets/images/accessoires/apple-watch-ultra-2.svg'],
        enStock: true,
        quantiteStock: 6,
        promo: false,
        nouveau: false,
        vedette: true,
        avis: [
            { utilisateur: 'Patrick E.', note: 5, commentaire: 'Robuste et magnifique, parfaite pour le sport.', date: '2025-02-05' }
        ]
    },
    {
        id: 'galaxy-watch-7-ultra',
        nom: 'Samsung Galaxy Watch Ultra',
        marque: 'samsung',
        categorie: 'montres',
        prix: 420000,
        ancienPrix: 480000,
        description: "La Galaxy Watch Ultra de Samsung avec boîtier en titane, GPS tri-bande, autonomie de 60 heures et résistance extrême pour les aventuriers.",
        caracteristiques: {
            ecran: '47mm Super AMOLED',
            processeur: 'Exynos W1000',
            autonomie: '60 heures',
            particularites: 'Titane Grade 4, 10ATM + MIL-STD-810H, GPS tri-bande'
        },
        images: ['assets/images/accessoires/galaxy-watch-7-ultra.svg'],
        enStock: true,
        quantiteStock: 8,
        promo: true,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'pixel-watch-3',
        nom: 'Google Pixel Watch 3',
        marque: 'google',
        categorie: 'montres',
        prix: 280000,
        ancienPrix: null,
        description: "La Pixel Watch 3 avec écran AMOLED lumineux, Fitbit intégré et l'IA de Google au poignet. Design élégant et suivi santé complet.",
        caracteristiques: {
            ecran: '45mm AMOLED Always-On',
            processeur: 'Qualcomm SW5100',
            autonomie: '36 heures',
            particularites: 'Fitbit intégré, Google Assistant, NFC, Wear OS 5'
        },
        images: ['assets/images/accessoires/pixel-watch-3.svg'],
        enStock: true,
        quantiteStock: 12,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: []
    },

    // ============================================
    //  ACCESSOIRES — SUPPORTS & TRÉPIEDS
    // ============================================
    {
        id: 'support-voiture-magnetique',
        nom: 'Support Voiture Magnétique MagSafe',
        marque: 'generic',
        categorie: 'supports',
        prix: 12000,
        ancienPrix: 15000,
        description: "Support voiture magnétique compatible MagSafe avec fixation sur grille d'aération. Rotation 360° et charge sans fil 15W intégrée.",
        caracteristiques: {
            type: 'Support voiture',
            fixation: 'Grille d\'aération',
            compatibilite: 'MagSafe, Qi2',
            particularites: 'Rotation 360°, charge sans fil 15W, aimant puissant'
        },
        images: ['assets/images/accessoires/support-voiture-magnetique.svg'],
        enStock: true,
        quantiteStock: 25,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: [
            { utilisateur: 'Serge A.', note: 4, commentaire: 'Très pratique en voiture, aimant solide.', date: '2025-01-18' }
        ]
    },
    {
        id: 'trepied-smartphone',
        nom: 'Trépied Smartphone Extensible 170cm',
        marque: 'generic',
        categorie: 'supports',
        prix: 15000,
        ancienPrix: null,
        description: "Trépied extensible jusqu'à 170cm avec télécommande Bluetooth et rotule 360°. Idéal pour les vidéos, selfies et lives.",
        caracteristiques: {
            type: 'Trépied',
            hauteur: '55cm - 170cm',
            compatibilite: 'Tous smartphones (largeur 5,5-9cm)',
            particularites: 'Télécommande Bluetooth, rotule 360°, pieds antidérapants'
        },
        images: ['assets/images/accessoires/trepied-smartphone.svg'],
        enStock: true,
        quantiteStock: 20,
        promo: false,
        nouveau: false,
        vedette: false,
        avis: []
    },
    {
        id: 'support-bureau-ajustable',
        nom: 'Support Bureau Ajustable Aluminium',
        marque: 'generic',
        categorie: 'supports',
        prix: 10000,
        ancienPrix: 13000,
        description: "Support de bureau en aluminium avec angle ajustable et base antidérapante. Compatible avec tous les smartphones et petites tablettes.",
        caracteristiques: {
            type: 'Support bureau',
            materiau: 'Aluminium',
            compatibilite: 'Tous smartphones et tablettes jusqu\'à 8 pouces',
            particularites: 'Angle ajustable, pliable, base antidérapante'
        },
        images: ['assets/images/accessoires/support-bureau-ajustable.svg'],
        enStock: true,
        quantiteStock: 35,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: []
    },

    // ============================================
    //  ACCESSOIRES — BATTERIES EXTERNES
    // ============================================
    {
        id: 'powerbank-20000-65w',
        nom: 'Batterie Externe 20000mAh 65W',
        marque: 'generic',
        categorie: 'batteries',
        prix: 25000,
        ancienPrix: 30000,
        description: "Batterie externe haute capacité 20000mAh avec charge rapide 65W. Double port USB-C et affichage LED du niveau de charge. Peut charger un ordinateur portable.",
        caracteristiques: {
            capacite: '20000 mAh',
            puissance: '65W charge rapide',
            ports: '2x USB-C, 1x USB-A',
            particularites: 'Affichage LED, charge laptop, charge simultanée 3 appareils'
        },
        images: ['assets/images/accessoires/powerbank-20000-65w.svg'],
        enStock: true,
        quantiteStock: 20,
        promo: true,
        nouveau: true,
        vedette: true,
        avis: [
            { utilisateur: 'Yao G.', note: 5, commentaire: 'Énorme capacité, charge mon iPhone 4 fois !', date: '2025-02-14' }
        ]
    },
    {
        id: 'powerbank-10000-magsafe',
        nom: 'Batterie MagSafe 10000mAh',
        marque: 'generic',
        categorie: 'batteries',
        prix: 20000,
        ancienPrix: null,
        description: "Batterie externe magnétique MagSafe 10000mAh. Se fixe directement à l'arrière de votre iPhone pour une charge sans fil pratique en déplacement.",
        caracteristiques: {
            capacite: '10000 mAh',
            puissance: '15W sans fil, 20W USB-C',
            ports: '1x USB-C',
            particularites: 'MagSafe magnétique, ultra-fin, béquille intégrée'
        },
        images: ['assets/images/accessoires/powerbank-10000-magsafe.svg'],
        enStock: true,
        quantiteStock: 15,
        promo: false,
        nouveau: true,
        vedette: false,
        avis: []
    },
    {
        id: 'powerbank-5000-mini',
        nom: 'Mini Batterie Externe 5000mAh',
        marque: 'generic',
        categorie: 'batteries',
        prix: 8000,
        ancienPrix: 10000,
        description: "Batterie externe ultra-compacte 5000mAh avec câble USB-C intégré. Format de poche, idéale pour les urgences.",
        caracteristiques: {
            capacite: '5000 mAh',
            puissance: '20W charge rapide',
            ports: 'Câble USB-C intégré + 1x USB-C',
            particularites: 'Ultra-compact, câble intégré, indicateur LED'
        },
        images: ['assets/images/accessoires/powerbank-5000-mini.svg'],
        enStock: true,
        quantiteStock: 40,
        promo: true,
        nouveau: false,
        vedette: false,
        avis: []
    }
];

// ============================================
//  CODES PROMO
// ============================================
const CODES_PROMO = [
    { code: 'BIENVENUE10', reduction: 10, type: 'pourcentage', description: '10% de réduction pour votre première commande', actif: true, minAchat: 50000 },
    { code: 'GLOW20', reduction: 20000, type: 'montant', description: '20 000 FCFA de réduction', actif: true, minAchat: 150000 },
    { code: 'LIVRAISON', reduction: 100, type: 'livraison', description: 'Livraison gratuite', actif: true, minAchat: 30000 },
    { code: 'FLASH15', reduction: 15, type: 'pourcentage', description: '15% de réduction - Vente flash', actif: true, minAchat: 100000 }
];

// ============================================
//  OPTIONS DE LIVRAISON
// ============================================
const OPTIONS_LIVRAISON = [
    { id: 'standard', nom: 'Livraison Standard', delai: '3-5 jours', prix: 3000, description: 'Livraison à domicile dans Abidjan' },
    { id: 'express', nom: 'Livraison Express', delai: '24 heures', prix: 5000, description: 'Livraison express dans Abidjan' },
    { id: 'retrait', nom: 'Retrait en Boutique', delai: 'Disponible sous 2h', prix: 0, description: 'Retrait gratuit à notre boutique de Cocody' }
];

// ============================================
//  FONCTIONS UTILITAIRES
// ============================================

// Formater le prix en FCFA
function formatPrix(prix) {
    return prix.toLocaleString('fr-FR') + ' FCFA';
}

// Calculer la réduction en pourcentage
function calculerReduction(prix, ancienPrix) {
    if (!ancienPrix) return 0;
    return Math.round(((ancienPrix - prix) / ancienPrix) * 100);
}

// Obtenir les produits par catégorie
function getProduitsParCategorie(categorieId) {
    return PRODUITS.filter(p => p.categorie === categorieId);
}

// Obtenir les produits par marque
function getProduitsParMarque(marqueId) {
    return PRODUITS.filter(p => p.marque === marqueId);
}

// Obtenir les produits en promotion
function getProduitsPromo() {
    return PRODUITS.filter(p => p.promo && p.enStock);
}

// Obtenir les nouveaux produits
function getProduitsNouveaux() {
    return PRODUITS.filter(p => p.nouveau && p.enStock);
}

// Obtenir les produits vedettes
function getProduitsVedettes() {
    return PRODUITS.filter(p => p.vedette && p.enStock);
}

// Obtenir un produit par son ID
function getProduitById(id) {
    return PRODUITS.find(p => p.id === id);
}

// Obtenir la note moyenne d'un produit
function getNoteMoyenne(produit) {
    if (!produit.avis || produit.avis.length === 0) return 0;
    const total = produit.avis.reduce((sum, avis) => sum + avis.note, 0);
    return (total / produit.avis.length).toFixed(1);
}

// Générer les étoiles HTML
function genererEtoiles(note) {
    let etoiles = '';
    const noteArrondie = Math.round(note);
    for (let i = 1; i <= 5; i++) {
        if (i <= noteArrondie) {
            etoiles += '<span class="star">★</span>';
        } else {
            etoiles += '<span class="star" style="color: var(--border-color);">★</span>';
        }
    }
    return etoiles;
}

// Rechercher des produits
function rechercherProduits(terme) {
    const termeLower = terme.toLowerCase();
    return PRODUITS.filter(p =>
        p.nom.toLowerCase().includes(termeLower) ||
        p.description.toLowerCase().includes(termeLower) ||
        p.marque.toLowerCase().includes(termeLower) ||
        p.categorie.toLowerCase().includes(termeLower)
    );
}

// Trier les produits
function trierProduits(produits, critere) {
    const copie = [...produits];
    switch (critere) {
        case 'prix-asc':
            return copie.sort((a, b) => a.prix - b.prix);
        case 'prix-desc':
            return copie.sort((a, b) => b.prix - a.prix);
        case 'nom-asc':
            return copie.sort((a, b) => a.nom.localeCompare(b.nom));
        case 'nom-desc':
            return copie.sort((a, b) => b.nom.localeCompare(a.nom));
        case 'nouveau':
            return copie.sort((a, b) => b.nouveau - a.nouveau);
        case 'promo':
            return copie.sort((a, b) => b.promo - a.promo);
        default:
            return copie;
    }
}

// Filtrer les produits
function filtrerProduits(produits, filtres) {
    return produits.filter(p => {
        if (filtres.categorie && p.categorie !== filtres.categorie) return false;
        if (filtres.marque && p.marque !== filtres.marque) return false;
        if (filtres.prixMin && p.prix < filtres.prixMin) return false;
        if (filtres.prixMax && p.prix > filtres.prixMax) return false;
        if (filtres.enStock && !p.enStock) return false;
        if (filtres.promo && !p.promo) return false;
        if (filtres.nouveau && !p.nouveau) return false;
        return true;
    });
}

// Obtenir les produits similaires
function getProduitsSimilaires(produit, limite = 4) {
    return PRODUITS
        .filter(p => p.id !== produit.id && (p.categorie === produit.categorie || p.marque === produit.marque))
        .slice(0, limite);
}

// Valider un code promo
function validerCodePromo(code, montantPanier) {
    const promo = CODES_PROMO.find(c => c.code.toUpperCase() === code.toUpperCase() && c.actif);
    if (!promo) return { valide: false, message: 'Code promo invalide.' };
    if (montantPanier < promo.minAchat) return { valide: false, message: `Montant minimum d'achat : ${formatPrix(promo.minAchat)}` };
    return { valide: true, promo: promo };
}

// Calculer la réduction du code promo
function calculerReductionPromo(promo, montantPanier) {
    switch (promo.type) {
        case 'pourcentage':
            return Math.round(montantPanier * promo.reduction / 100);
        case 'montant':
            return promo.reduction;
        case 'livraison':
            return 0; // Géré séparément
        default:
            return 0;
    }
}
