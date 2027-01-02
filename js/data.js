// Données du site (contenu d'exemple à remplacer). Modifie ce fichier : tout le site en profite.
// Les pages lisent ces données via l'objet global window.STM.
(function () {

// Informations générales du site : modifie-les ici, elles sont reprises partout (footer, contact, devis...)

const site = {
  name: 'Signature Travel Madagascar',
  shortName: 'STM',
  tagline: 'Your world, our expertise',
  address: 'Lot VQ 5ter D, Mandroseza, Antananarivo',
  phone: '+261389411598, +41768377824', //a acheter et a personaliser
  email: 'STM@gmail.com',
  whatsapp: 'https://wa.me/261346467105',
  socials: [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'WhatsApp', href: 'https://wa.me/261346467105' },
  ],
  partners: ['Federation Nationale des Guides', 'Mega', 'Madagascar Safari Guide'],
}

// Destinations proposées. Contenu d'exemple : à adapter avec vos textes et vos photos.
// `tone` choisit le dégradé de couleur affiché tant qu'il n'y a pas de photo (champ `image`).

const destinations = [
  {
    slug: 'antananarivo',
    lat: -18.879,
    lng: 47.508,
    name: 'Antananarivo & Hauts-Plateaux',
    region: 'Centre',
    tone: 'highland',
    image: 'images/DestinationMada/Antananarivo&Haut-plateaux.jpg',
    intro:
      "La capitale perchée sur ses collines, ses marchés et ses palais, puis les rizières en terrasses et les villages de briques des Hauts-Plateaux.",
    highlights: [
      'Rova de la capitale et vieille ville',
      "Colline royale d'Ambohimanga",
      'Antsirabe, ville thermale et ses pousse-pousse',
      'Artisanat : soie, raphia, bois sculpté',
    ],
    bestSeason: 'Avril à novembre (temps frais et sec)',
    access: "Aéroport international d'Ivato, à une vingtaine de minutes du centre.",
  },
  {
    slug: 'andasibe',
    lat: -18.94,
    lng: 48.42,
    name: 'Andasibe-Mantadia',
    region: 'Est',
    tone: 'rainforest',
    image: 'images/DestinationMada/Andasibe-Mantadia.jpg',
    intro:
      "Une forêt humide à quelques heures de route de la capitale, célèbre pour l'indri, le plus grand des lémuriens, dont le chant s'entend à des kilomètres.",
    highlights: [
      'Indri indri et autres lémuriens',
      'Marche de nuit : caméléons, geckos, grenouilles',
      'Parc national de Mantadia',
      'Orchidées et fougères arborescentes',
    ],
    bestSeason: "Toute l'année ; plus sec d'avril à novembre",
    access: 'Environ trois à quatre heures de route depuis Antananarivo.',
  },
  {
    slug: 'morondava',
    lat: -20.287,
    lng: 44.317,
    name: 'Morondava & Avenue des Baobabs',
    region: 'Ouest',
    tone: 'sunset',
    image: 'images/DestinationMada/Morondava&AvenueDesBaobabs.jpg',
    intro:
      "Les baobabs géants au coucher du soleil, la forêt sèche de Kirindy et le charme tranquille de la côte ouest.",
    highlights: [
      'Avenue des Baobabs au coucher du soleil',
      'Réserve de Kirindy : fosa et lémuriens nocturnes',
      'Village de pêcheurs de Betania',
      'Ciel étoilé loin de toute lumière',
    ],
    bestSeason: 'Avril à novembre',
    access: 'Vol intérieur ou longue route depuis Antananarivo.',
  },
  {
    slug: 'tsingy',
    lat: -19.13,
    lng: 44.82,
    name: 'Tsingy de Bemaraha',
    region: 'Ouest',
    tone: 'stone',
    image: 'images/DestinationMada/TsingyDeBemaraha.jpg',
    intro:
      "Une forêt de pierre calcaire classée à l'UNESCO, à explorer par passerelles, ponts suspendus et via ferrata.",
    highlights: [
      'Grands Tsingy et ponts suspendus',
      'Gorges de la Manambolo en pirogue',
      "Faune et flore endémiques de la réserve",
      "Une aventure qui se mérite : pistes en 4x4",
    ],
    bestSeason: 'Avril à novembre (accès difficile en saison des pluies)',
    access: 'Piste depuis Morondava, prévoir plusieurs jours de route aller-retour.',
  },
  {
    slug: 'isalo',
    lat: -22.55,
    lng: 45.36,
    name: 'Isalo & Grand Sud',
    region: 'Sud',
    tone: 'canyon',
    image: 'images/DestinationMada/Isalo&GrandSud.jpg',
    intro:
      "Canyons de grès, piscines naturelles, plateaux et couchers de soleil spectaculaires, jusqu'aux plages du sud-ouest.",
    highlights: [
      'Parc national de l\'Isalo : canyon des Makis, canyon des Rats',
      'Piscines naturelles',
      "Fenêtre de l'Isalo au coucher du soleil",
      "Plages d'Ifaty et lagon de Tuléar",
    ],
    bestSeason: 'Avril à octobre (saison sèche)',
    access: 'Par la Route Nationale 7 ou en vol vers Tuléar.',
  },
  {
    slug: 'nosy-be',
    lat: -13.31,
    lng: 48.26,
    name: 'Nosy Be & îles du Nord',
    region: 'Nord',
    tone: 'ocean',
    image: 'images/DestinationMada/NosyBe&IleDuNord.jpg',
    intro:
      "L'île aux parfums et ses îlots : plages, snorkeling, ylang-ylang et marchés colorés.",
    highlights: [
      'Nosy Komba et Nosy Tanikely : lémuriens et snorkeling',
      'Nosy Iranja et sa langue de sable',
      'Réserve de Lokobe',
      'Requins-baleines selon la saison',
    ],
    bestSeason: 'Avril à décembre (saison sèche)',
    access: 'Vol direct depuis Antananarivo.',
  },
]

const getDestination = (slug) => destinations.find((d) => d.slug === slug)

// Circuits proposés. Contenu d'exemple : remplace-les par vos vrais circuits (ou charge-les depuis l'API Symfony).
// `price: null` affiche "Sur devis". Mets un nombre (en euros) pour afficher "À partir de ... €".

// Régions affichées sur la carte de la page Destinations.
// Photo de région : ajoute  image: 'images/ma-photo.jpg'  dans une région (sinon un dégradé s'affiche).
// Les contours (poly) sont des tracés approximatifs [latitude, longitude] : ajuste-les si besoin.
const regions = [
  {
    "id": "est",
    "name": "Est de Madagascar",
    "tone": "rainforest",
    "dests": [
      "andasibe"
    ],
    "summary": "Le versant des forêts humides : lémuriens et indris, cascades, canaux et longues plages bordées de cocotiers. Une région verte et pluvieuse, plus agréable d'avril à novembre.",
    "poly": [
      [
        -15.6,
        47.2
      ],
      [
        -15.6,
        48.9
      ],
      [
        -15.4,
        49.85
      ],
      [
        -16.2,
        49.8
      ],
      [
        -17.0,
        49.85
      ],
      [
        -18.15,
        49.5
      ],
      [
        -19.9,
        48.85
      ],
      [
        -21.2,
        48.4
      ],
      [
        -22.2,
        48.05
      ],
      [
        -22.82,
        47.85
      ],
      [
        -22.3,
        47.2
      ],
      [
        -21.5,
        47.6
      ],
      [
        -20.0,
        48.3
      ],
      [
        -18.5,
        48.3
      ],
      [
        -17.3,
        48.0
      ],
      [
        -17.5,
        46.9
      ]
    ]
  },
  {
    "id": "hautes-terres",
    "name": "Hautes Terres de Madagascar",
    "tone": "highland",
    "dests": [
      "antananarivo"
    ],
    "summary": "Le cœur de l'île : la capitale Antananarivo, ses collines, ses marchés et ses palais, puis les rizières en terrasses et les villages de briques. Un climat tempéré, frais le soir.",
    "poly": [
      [
        -17.5,
        46.9
      ],
      [
        -17.3,
        48.0
      ],
      [
        -18.5,
        48.3
      ],
      [
        -20.0,
        48.3
      ],
      [
        -21.5,
        47.6
      ],
      [
        -22.3,
        47.2
      ],
      [
        -22.3,
        45.0
      ],
      [
        -21.0,
        45.5
      ],
      [
        -19.5,
        46.0
      ]
    ]
  },
  {
    "id": "nord",
    "name": "Nord de Madagascar",
    "tone": "ocean",
    "dests": [],
    "summary": "Montagne d'Ambre, Tsingy rouges, baies de la mer d'Émeraude et côte de la vanille : un Nord plus sauvage et plus chaud, souvent combiné avec Nosy Be.",
    "poly": [
      [
        -11.95,
        49.27
      ],
      [
        -13.0,
        49.9
      ],
      [
        -14.3,
        50.2
      ],
      [
        -15.4,
        49.85
      ],
      [
        -15.6,
        48.9
      ],
      [
        -15.6,
        46.2
      ],
      [
        -15.2,
        47.2
      ],
      [
        -14.63,
        47.76
      ],
      [
        -13.68,
        48.45
      ],
      [
        -12.6,
        48.8
      ],
      [
        -12.27,
        49.1
      ]
    ]
  },
  {
    "id": "nosy-be",
    "name": "Nosy Be",
    "tone": "ocean",
    "dests": [
      "nosy-be"
    ],
    "summary": "L'île aux parfums : plages, snorkeling, ylang-ylang et marchés colorés, avec des îlots à portée de bateau. La saison sèche, d'avril à décembre, est la plus agréable.",
    "poly": [
      [
        -13.32,
        48.4
      ],
      [
        -13.246,
        48.387
      ],
      [
        -13.187,
        48.351
      ],
      [
        -13.154,
        48.299
      ],
      [
        -13.154,
        48.241
      ],
      [
        -13.187,
        48.189
      ],
      [
        -13.246,
        48.153
      ],
      [
        -13.32,
        48.14
      ],
      [
        -13.394,
        48.153
      ],
      [
        -13.453,
        48.189
      ],
      [
        -13.486,
        48.241
      ],
      [
        -13.486,
        48.299
      ],
      [
        -13.453,
        48.351
      ],
      [
        -13.394,
        48.387
      ]
    ]
  },
  {
    "id": "ouest",
    "name": "Ouest de Madagascar",
    "tone": "sunset",
    "dests": [
      "morondava",
      "tsingy"
    ],
    "summary": "Les baobabs géants au coucher du soleil, les Tsingy de Bemaraha et la descente du fleuve en pirogue : une région sèche et spectaculaire, idéale d'avril à novembre.",
    "poly": [
      [
        -15.6,
        46.2
      ],
      [
        -15.6,
        47.2
      ],
      [
        -17.5,
        46.9
      ],
      [
        -19.5,
        46.0
      ],
      [
        -21.0,
        45.5
      ],
      [
        -22.3,
        45.0
      ],
      [
        -22.3,
        43.35
      ],
      [
        -21.75,
        43.37
      ],
      [
        -20.29,
        44.28
      ],
      [
        -19.0,
        44.0
      ],
      [
        -18.06,
        44.02
      ],
      [
        -16.9,
        44.2
      ],
      [
        -16.0,
        45.4
      ]
    ]
  },
  {
    "id": "sud",
    "name": "Sud de Madagascar",
    "tone": "canyon",
    "dests": [
      "isalo"
    ],
    "summary": "Canyons de grès, piscines naturelles et plateaux de l'Isalo, puis les plages de la côte sud-ouest et la forêt d'épineux. Une région sèche, à visiter d'avril à octobre.",
    "poly": [
      [
        -22.3,
        43.35
      ],
      [
        -22.3,
        47.2
      ],
      [
        -22.82,
        47.85
      ],
      [
        -23.6,
        47.6
      ],
      [
        -24.6,
        47.2
      ],
      [
        -25.03,
        46.99
      ],
      [
        -25.4,
        45.6
      ],
      [
        -25.6,
        45.13
      ],
      [
        -25.2,
        44.3
      ],
      [
        -24.5,
        43.75
      ],
      [
        -23.35,
        43.67
      ]
    ]
  }
]

// Questions fréquentes affichées en bas de la page Destinations (textes généraux à adapter).
const destinationsFaq = [
  {
    "q": "Quel est le meilleur circuit pour découvrir Madagascar ?",
    "a": "Cela dépend de votre durée et de vos envies. Avec deux semaines, la route nationale 7 ou l'Ouest (Avenue des Baobabs, Tsingy de Bemaraha) donnent un bel aperçu des paysages, de la faune et des rencontres. Avec une semaine, on peut combiner Antananarivo et la forêt d'Andasibe, ou choisir Nosy Be pour la mer. Chaque circuit est une base que nous adaptons à vous."
  },
  {
    "q": "Où aller pendant des vacances en famille à Madagascar ?",
    "a": "Andasibe pour voir des lémuriens sans longs trajets, Nosy Be pour les plages et le snorkeling, ou l'Avenue des Baobabs pour un coucher de soleil inoubliable. Avec de jeunes enfants, nous limitons les longues étapes sur piste et prévoyons des pauses régulières."
  },
  {
    "q": "Quels sites naturels et parcs nationaux visiter absolument ?",
    "a": "Parmi les incontournables : Andasibe-Mantadia (lémuriens et forêt humide), les Tsingy de Bemaraha, le massif de l'Isalo, l'Avenue des Baobabs près de Morondava et la Montagne d'Ambre dans le Nord. Nous les associons selon votre rythme et la saison."
  },
  {
    "q": "Peut-on faire un autotour à Madagascar ?",
    "a": "C'est possible sur certains axes, mais les distances sont longues et l'état des routes varie beaucoup selon les régions et la saison. Pour voyager l'esprit tranquille, nous recommandons un chauffeur-guide local, qui connaît les routes, les étapes et les bonnes adresses."
  },
  {
    "q": "Quelle est la meilleure période pour observer la faune malgache ?",
    "a": "Les lémuriens s'observent toute l'année. La saison sèche, d'avril à novembre, rend toutefois les sentiers plus praticables et les journées plus claires. Selon les régions et les espèces, la meilleure période change : dites-nous ce que vous aimeriez voir."
  },
  {
    "q": "Quel budget prévoir pour aller à Madagascar ?",
    "a": "Le budget dépend de la durée, du confort, du nombre de voyageurs et des transports (notamment les vols intérieurs). Indiquez-nous une fourchette dans votre demande : nous vous proposons un itinéraire et un devis détaillé adaptés, sans engagement."
  },
  {
    "q": "Comment aller à Madagascar ?",
    "a": "On arrive généralement en avion à Antananarivo (aéroport d'Ivato), avec des vols directs ou avec escale selon votre ville de départ et la saison. Nosy Be dispose aussi d'un aéroport. Nous pouvons vous conseiller sur les vols intérieurs à prévoir dans l'itinéraire."
  },
  {
    "q": "Faut-il un visa / passeport pour partir à Madagascar ?",
    "a": "La plupart des voyageurs ont besoin d'un visa, qui s'obtient en général à l'arrivée ou en ligne selon la nationalité. Le passeport doit être valable plusieurs mois après le retour. Les règles évoluent : vérifiez-les auprès de l'ambassade ou du site officiel avant de réserver."
  },
  {
    "q": "Quels vaccins pour Madagascar ?",
    "a": "Consultez votre médecin ou un centre de vaccination au moins un mois avant le départ : les recommandations dépendent de votre profil et des régions visitées. Un traitement contre le paludisme est souvent conseillé."
  },
  {
    "q": "Sécurité à Madagascar : comment partir l'esprit tranquille ?",
    "a": "La grande majorité des voyages se passe sans problème. Nous appliquons les précautions habituelles : voyager avec un guide local, éviter de montrer des objets de valeur et de marcher seul(e) de nuit en ville. Consultez aussi les conseils aux voyageurs de votre pays avant le départ."
  }
]

const themes = [
  { id: 'favoris', label: 'Nos favoris' },
  { id: 'famille', label: 'Famille avec enfants' },
  { id: 'rando', label: 'Rando et Trek' },
  { id: 'nature', label: 'Nature' },
  { id: 'noces', label: 'Voyage de noces' },
  { id: 'groupe', label: 'Rejoindre un groupe' },
  { id: 'iles', label: 'Îles' },
  { id: 'plongee', label: 'Plongée et snorkeling' },
  { id: 'plage', label: 'Plage paradisiaque' },
]
// Chaque circuit a une liste "themes" (ids ci-dessus). "favoris" = circuit mis en avant.
const categories = ['Faune & flore', 'Randonnée', 'Culture', 'Plages & îles', 'Aventure']

const circuits = [
  {
    id: 'baobabs-tsingy',
    themes: ['favoris', 'nature', 'rando', 'groupe'],
    title: 'Baobabs & Tsingy de Bemaraha',
    category: 'Aventure',
    days: 9,
    difficulty: 'Modéré',
    season: 'Avr - Nov',
    tone: 'sunset',
    image: 'images/CircuitMada/Baobab&Tsingy.jpeg',
    price: null,
    destinations: ['morondava', 'tsingy'],
    summary:
      "Des couchers de soleil sur l'Avenue des Baobabs aux passerelles des Grands Tsingy, la côte ouest en un seul voyage.",
    highlights: [
      "Avenue des Baobabs au coucher du soleil",
      'Réserve de Kirindy et ses animaux nocturnes',
      'Grands Tsingy et ponts suspendus',
      'Descente de la Manambolo en pirogue',
    ],
    steps: [
      { title: 'Antananarivo - Morondava', text: "Vol ou route vers la côte ouest, installation et première soirée au bord de l'eau." },
      { title: 'Avenue des Baobabs et Kirindy', text: "Coucher de soleil sur les baobabs, puis sortie de nuit dans la forêt sèche à la recherche des lémuriens et du fosa." },
      { title: 'Piste vers Bekopaka', text: "Traversée de villages et de rizières, passage du fleuve en bac, arrivée aux portes des Tsingy." },
      { title: 'Grands Tsingy', text: "Journée de marche et de passerelles dans la forêt de pierre, avec ponts suspendus et points de vue." },
      { title: 'Gorges de la Manambolo', text: "Descente en pirogue entre les falaises calcaires, puis retour vers Morondava." },
    ],
  },
  {
    id: 'andasibe-express',
    themes: ['famille', 'nature'],
    title: 'Andasibe express',
    category: 'Faune & flore',
    days: 3,
    difficulty: 'Facile',
    season: "Toute l'année",
    tone: 'rainforest',
    image: 'images/CircuitMada/AndasibeExpress.jpg',
    price: null,
    destinations: ['andasibe'],
    summary: "Un week-end prolongé en forêt humide pour rencontrer l'indri et les caméléons, sans quitter la région de la capitale.",
    highlights: ["Rencontre avec l'indri indri", 'Marche de nuit en forêt', 'Parc de Mantadia', 'Retour facile vers la capitale'],
    steps: [
      { title: 'Route vers Andasibe', text: "Départ d'Antananarivo, installation puis première promenade en lisière de forêt." },
      { title: 'Lémuriens et forêt', text: "Matinée à la rencontre des indris, sortie de nuit pour les petits animaux de la forêt." },
      { title: 'Mantadia et retour', text: "Marche dans le parc de Mantadia, puis retour vers la capitale." },
    ],
  },
  {
    id: 'route-nationale-7',
    themes: ['favoris', 'nature', 'groupe'],
    title: 'Route Nationale 7, des Hauts-Plateaux au Sud',
    category: 'Culture',
    days: 10,
    difficulty: 'Modéré',
    season: 'Avr - Oct',
    tone: 'highland',
    image: 'images/CircuitMada/RN7.jpeg',
    price: null,
    destinations: ['antananarivo', 'isalo'],
    summary: "La route mythique du pays : villes, marchés, rizières, montagnes et canyons, jusqu'au lagon de Tuléar.",
    highlights: ['Antsirabe et ses pousse-pousse', "Artisanat local et marchés", "Massif de l'Isalo", 'Plages de la côte sud-ouest'],
    steps: [
      { title: 'Antananarivo', text: "Découverte de la capitale, de sa colline royale et de ses marchés." },
      { title: 'Antsirabe et Hauts-Plateaux', text: "Route à travers les rizières en terrasses, étape dans la ville thermale." },
      { title: 'Vers le Sud', text: "Montagnes, villages et marchés le long de la route nationale, étapes selon votre rythme." },
      { title: "Massif de l'Isalo", text: "Canyons, piscines naturelles et coucher de soleil sur la Fenêtre de l'Isalo." },
      { title: 'Tuléar et la côte', text: "Détente en bord de lagon avant le retour." },
    ],
  },
  {
    id: 'isalo-trek',
    themes: ['favoris', 'rando', 'nature'],
    title: "Trek dans le massif de l'Isalo",
    category: 'Randonnée',
    days: 4,
    difficulty: 'Modéré',
    season: 'Mai - Oct',
    tone: 'canyon',
    image: 'images/CircuitMada/MassifDIsalo.jpg',
    price: null,
    destinations: ['isalo'],
    summary: "Quatre jours de marche entre canyons, plateaux et piscines naturelles, avec bivouac sous les étoiles.",
    highlights: ['Canyon des Makis', 'Piscines naturelles', "Fenêtre de l'Isalo", 'Bivouac ou lodge selon le confort souhaité'],
    steps: [
      { title: "Entrée dans le parc", text: "Première marche sur le plateau, pique-nique et vues sur les formations de grès." },
      { title: 'Canyons et piscines', text: "Descente dans les canyons, baignade dans les piscines naturelles." },
      { title: 'Plateaux et bivouac', text: "Étape plus longue, installation du camp et soirée à la belle étoile." },
      { title: 'Dernière boucle', text: "Coucher de soleil sur la Fenêtre de l'Isalo et retour." },
    ],
  },
  {
    id: 'nosy-be-iles',
    themes: ['favoris', 'iles', 'plage', 'plongee', 'noces', 'famille'],
    title: 'Nosy Be et îles du Nord',
    category: 'Plages & îles',
    days: 6,
    difficulty: 'Facile',
    season: 'Avr - Déc',
    tone: 'ocean',
    image: 'images/CircuitMada/NosyBe&IleDuNord2.jpg',
    price: null,
    destinations: ['nosy-be'],
    summary: "Plages, snorkeling et îlots paradisiaques : le voyage détente après un circuit sur le continent.",
    highlights: ['Nosy Komba et Nosy Tanikely', 'Nosy Iranja', 'Réserve de Lokobe', 'Excursions en bateau'],
    steps: [
      { title: 'Arrivée à Nosy Be', text: "Installation en bord de mer et premiers pas sur l'île aux parfums." },
      { title: 'Nosy Komba et Nosy Tanikely', text: "Lémuriens, village d'artisans et snorkeling sur les récifs." },
      { title: 'Nosy Iranja', text: "Journée en bateau jusqu'à la langue de sable qui relie les deux îlots." },
      { title: 'Lokobe et détente', text: "Marche dans la réserve de Lokobe, puis temps libre sur la plage." },
    ],
  },
  {
    id: 'grand-tour',
    themes: ['nature', 'rando', 'groupe', 'famille'],
    title: 'Grand tour de Madagascar',
    category: 'Aventure',
    days: 15,
    difficulty: 'Modéré',
    season: 'Avr - Nov',
    tone: 'stone',
    image: 'images/CircuitMada/GrandTourDeMadagascar.jpeg',
    price: null,
    destinations: ['antananarivo', 'andasibe', 'morondava', 'isalo'],
    summary: "Forêt humide, baobabs, canyons et plages : l'essentiel de l'île en quinze jours, avec un rythme adapté à vos envies.",
    highlights: ['Indri à Andasibe', 'Baobabs de Morondava', "Canyons de l'Isalo", 'Plages du sud-ouest'],
    steps: [
      { title: 'Capitale et Hauts-Plateaux', text: "Arrivée, découverte de la capitale et de ses environs." },
      { title: 'Forêt humide', text: "Andasibe-Mantadia et ses lémuriens." },
      { title: "Côte ouest", text: "Morondava, Avenue des Baobabs et forêt de Kirindy." },
      { title: 'Grand Sud', text: "Massif de l'Isalo, puis détente au bord du lagon." },
    ],
  },
]

const getCircuit = (id) => circuits.find((c) => c.id === id)
const circuitsForDestination = (slug) => circuits.filter((c) => c.destinations.includes(slug))

// Textes d'exemple : FAQ / infos pratiques, articles, galerie, valeurs.
// Informations générales : à vérifier et personnaliser avant la mise en ligne.

const practicalInfo = [
  {
    id: 'visa',
    q: 'Visa et formalités',
    a: "La plupart des voyageurs ont besoin d'un visa pour entrer à Madagascar. Il peut généralement s'obtenir à l'arrivée ou en ligne selon la nationalité. Le passeport doit être valable plusieurs mois après la date de retour. Les règles changent : vérifiez-les auprès de l'ambassade ou du site officiel avant de réserver vos billets.",
  },
  {
    id: 'saison',
    q: 'Quand partir ?',
    a: "La saison sèche, d'avril-mai à octobre-novembre, est la plus agréable pour voyager : routes plus praticables et temps clair. De décembre à mars, c'est la saison des pluies, avec un risque de cyclones sur les côtes, et certaines pistes (comme celle des Tsingy) deviennent difficiles. Chaque région a toutefois ses atouts selon la saison.",
  },
  {
    id: 'sante',
    q: 'Santé et vaccins',
    a: "Consultez votre médecin ou un centre de vaccination au moins un mois avant le départ. Un traitement contre le paludisme est souvent conseillé selon les régions visitées. Emportez une trousse de premiers secours, une protection solaire et un répulsif anti-moustiques.",
  },
  {
    id: 'bagages',
    q: 'Que mettre dans la valise ?',
    a: "Des vêtements légers et respirants, une veste pour les soirées fraîches des Hauts-Plateaux, de bonnes chaussures de marche, un chapeau, des lunettes de soleil et une lampe frontale. Privilégiez un sac souple plutôt qu'une valise rigide, plus pratique en voiture et en pirogue.",
  },
  {
    id: 'argent',
    q: 'Argent et paiement',
    a: "La monnaie locale est l'ariary. Les cartes bancaires sont acceptées surtout dans les grandes villes et certains hôtels : prévoyez des espèces pour les marchés, les pourboires et les régions isolées. Nous vous conseillons sur le budget à prévoir lors de l'établissement du devis.",
  },
  {
    id: 'electricite',
    q: 'Électricité et connexion',
    a: "Le courant est en 220 V. Prévoyez un adaptateur universel et une batterie externe : l'électricité et le réseau peuvent être limités en dehors des villes. Une carte SIM locale est facile à obtenir à l'arrivée.",
  },
  {
    id: 'respect',
    q: 'Respect des coutumes',
    a: "Certaines règles locales (les « fady ») varient d'une région à l'autre. Votre guide vous les expliquera sur place. Demandez toujours l'autorisation avant de photographier une personne et habillez-vous sobrement dans les villages et les lieux sacrés.",
  },
]

const quickFaq = [
  {
    q: 'Comment demander un devis ?',
    a: "Remplissez le formulaire de devis en quelques étapes, ou écrivez-nous directement par WhatsApp ou par email. Nous revenons vers vous avec une proposition d'itinéraire.",
  },
  {
    q: 'Peut-on modifier un circuit ?',
    a: "Oui. Les circuits présentés sont des bases de départ : durée, étapes, hébergements et activités peuvent être adaptés à vos envies.",
  },
  {
    q: 'Voyagez-vous en petit groupe ou en privé ?',
    a: "Tous nos voyages peuvent être organisés en privé pour vous, votre famille ou vos amis. Contactez-nous pour parler de votre projet.",
  },
]

const values = [
  { title: 'Sur mesure', text: "Chaque itinéraire est adapté à vos dates, votre rythme et votre budget." },
  { title: 'Guides locaux', text: "Des guides qui connaissent chaque piste, chaque village et chaque forêt." },
  { title: 'Un seul interlocuteur', text: "De la demande de devis au retour, une équipe joignable par WhatsApp." },
  { title: 'Voyage responsable', text: "Hébergements, restaurants et prestataires locaux privilégiés." },
]

const howItWorks = [
  { title: 'Parlez-nous de votre projet', text: 'Dates, envies, nombre de voyageurs : quelques minutes suffisent.' },
  { title: 'Nous composons votre itinéraire', text: 'Étapes, hébergements, transports et activités.' },
  { title: 'Vous validez le devis', text: 'Nous ajustons ensemble jusqu\'à ce que tout vous convienne.' },
  { title: 'Vous voyagez', text: 'Votre guide vous accueille et vous accompagne sur place.' },
]

// Articles d'exemple : brouillons à remplacer par vos propres articles
const posts = [
  {
    id: 1,
    tag: 'Conseils',
    title: 'Quand partir à Madagascar ?',
    excerpt: "Saison sèche, saison des pluies, baleines, baobabs en fleurs : comment choisir sa période.",
  },
  {
    id: 2,
    tag: 'Destinations',
    title: "Cinq lémuriens à ne pas manquer",
    excerpt: "Indri, maki catta, sifaka, microcèbe : où les observer et comment les respecter.",
  },
  {
    id: 3,
    tag: 'Préparer son voyage',
    title: 'Préparer sa valise pour un circuit à Madagascar',
    excerpt: "L'essentiel à emporter selon les régions et la saison.",
  },
]

// Galerie : renseigne `src` (ex : '/images/gallery/baobabs.jpg') quand tu as tes photos
const gallery = [
  { id: 1, caption: 'Avenue des Baobabs', tone: 'sunset', ratio: '4/5', src: 'images/DestinationMada/Morondava&AvenueDesBaobabs.jpg' },
  { id: 2, caption: 'Tsingy de Bemaraha', tone: 'stone', ratio: '1/1', src: 'images/DestinationMada/TsingyDeBemaraha.jpg' },
  { id: 3, caption: "Massif de l'Isalo", tone: 'canyon', ratio: '4/3', src: 'images/DestinationMada/Isalo&GrandSud.jpg' },
  { id: 4, caption: 'Andasibe', tone: 'rainforest', ratio: '3/4', src: 'images/DestinationMada/Andasibe-Mantadia.jpg' },
  { id: 5, caption: 'Nosy Be', tone: 'ocean', ratio: '4/3', src: 'images/DestinationMada/NosyBe&IleDuNord.jpg' },
  { id: 6, caption: 'Hauts-Plateaux', tone: 'highland', ratio: '1/1', src: 'images/DestinationMada/Antananarivo&Haut-plateaux.jpg' },
]

window.STM = { site, destinations, getDestination, destinationsFaq, regions, themes, categories, circuits, getCircuit, circuitsForDestination, practicalInfo, quickFaq, values, howItWorks, posts, gallery };
})();
