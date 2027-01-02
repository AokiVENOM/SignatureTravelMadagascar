// Pack de langue : anglais.
//
// Le site est écrit en français. Ce fichier donne l'équivalent anglais de chaque texte.
//  - data : contenu de data.js (destinations, circuits, FAQ...), dans le même ordre que data.js ;
//  - ui   : autres textes (menus, boutons, formulaires, pages)  `texte français`: `English text`.
// Les autres langues (ex. lang-zh.js) s'appuient sur ces textes anglais comme clés.

(function () {
  'use strict';
  var EN = {
    destinations: [
      {
        name: `Antananarivo & the Highlands`,
        region: `Central`,
        intro: `The capital perched on its hills, its markets and palaces, then the terraced rice fields and brick villages of the Highlands.`,
        highlights: [
          `The Rova of the capital and the old town`,
          `The royal hill of Ambohimanga`,
          `Antsirabe, a spa town known for its pousse-pousse (rickshaws)`,
          `Crafts: silk, raffia, carved wood`,
        ],
        bestSeason: `April to November (cool, dry weather)`,
        access: `Ivato International Airport, about twenty minutes from the city centre.`,
      },
      {
        name: `Andasibe-Mantadia`,
        region: `East`,
        intro: `A rainforest a few hours' drive from the capital, famous for the indri, the largest of the lemurs, whose song carries for miles.`,
        highlights: [
          `Indri indri and other lemurs`,
          `Night walk: chameleons, geckos, frogs`,
          `Mantadia National Park`,
          `Orchids and tree ferns`,
        ],
        bestSeason: `All year round; drier from April to November`,
        access: `About three to four hours by road from Antananarivo.`,
      },
      {
        name: `Morondava & the Avenue of the Baobabs`,
        region: `West`,
        intro: `Giant baobabs at sunset, the dry forest of Kirindy and the laid-back charm of the west coast.`,
        highlights: [
          `Avenue of the Baobabs at sunset`,
          `Kirindy Reserve: fossa and nocturnal lemurs`,
          `The fishing village of Betania`,
          `Starry skies far from any light`,
        ],
        bestSeason: `April to November`,
        access: `Domestic flight or a long road trip from Antananarivo.`,
      },
      {
        name: `Tsingy de Bemaraha`,
        region: `West`,
        intro: `A UNESCO-listed forest of limestone pinnacles, explored by walkways, suspension bridges and via ferrata.`,
        highlights: [
          `Grands Tsingy and suspension bridges`,
          `Manambolo Gorges by pirogue`,
          `Endemic wildlife and plants of the reserve`,
          `An adventure you have to earn: 4x4 tracks`,
        ],
        bestSeason: `April to November (hard to reach in the rainy season)`,
        access: `Track from Morondava; allow several days of travel there and back.`,
      },
      {
        name: `Isalo & the Deep South`,
        region: `South`,
        intro: `Sandstone canyons, natural pools, plateaus and spectacular sunsets, all the way to the beaches of the southwest.`,
        highlights: [
          `Isalo National Park: Makis Canyon, Rats Canyon`,
          `Natural pools`,
          `The Isalo Window at sunset`,
          `Ifaty beaches and the Toliara lagoon`,
        ],
        bestSeason: `April to October (dry season)`,
        access: `Via National Road 7 or by air to Toliara.`,
      },
      {
        name: `Nosy Be & the Northern Islands`,
        region: `North`,
        intro: `The perfume island and its islets: beaches, snorkelling, ylang-ylang and colourful markets.`,
        highlights: [
          `Nosy Komba and Nosy Tanikely: lemurs and snorkelling`,
          `Nosy Iranja and its sandbar`,
          `Lokobe Reserve`,
          `Whale sharks, depending on the season`,
        ],
        bestSeason: `April to December (dry season)`,
        access: `Direct flight from Antananarivo.`,
      },
    ],

    categories: [`Wildlife & plants`, `Hiking`, `Culture`, `Beaches & islands`, `Adventure`],

    circuits: [
      {
        title: `Baobabs & Tsingy de Bemaraha`,
        category: `Adventure`,
        difficulty: `Moderate`,
        season: `Apr - Nov`,
        summary: `From sunsets on the Avenue of the Baobabs to the walkways of the Grands Tsingy, the west coast in a single trip.`,
        highlights: [
          `Avenue of the Baobabs at sunset`,
          `Kirindy Reserve and its nocturnal animals`,
          `Grands Tsingy and suspension bridges`,
          `Pirogue trip down the Manambolo`,
        ],
        steps: [
          { title: `Antananarivo - Morondava`, text: `Flight or drive to the west coast, settling in and a first evening by the water.` },
          { title: `Avenue of the Baobabs and Kirindy`, text: `Sunset over the baobabs, then a night walk in the dry forest looking for lemurs and the fossa.` },
          { title: `Track to Bekopaka`, text: `Through villages and rice fields, a river crossing by ferry, arriving at the gates of the Tsingy.` },
          { title: `Grands Tsingy`, text: `A day of walking and walkways through the stone forest, with suspension bridges and viewpoints.` },
          { title: `Manambolo Gorges`, text: `A pirogue trip between limestone cliffs, then back to Morondava.` },
        ],
      },
      {
        title: `Andasibe Express`,
        category: `Wildlife & plants`,
        difficulty: `Easy`,
        season: `All year round`,
        summary: `An extended weekend in the rainforest to meet the indri and chameleons, without leaving the capital region.`,
        highlights: [`Meeting the indri indri`, `Night walk in the forest`, `Mantadia Park`, `Easy return to the capital`],
        steps: [
          { title: `Road to Andasibe`, text: `Leave Antananarivo, settle in, then a first walk along the forest edge.` },
          { title: `Lemurs and forest`, text: `A morning meeting the indris, a night outing for the forest's small creatures.` },
          { title: `Mantadia and return`, text: `A walk in Mantadia Park, then back to the capital.` },
        ],
      },
      {
        title: `National Road 7, from the Highlands to the South`,
        category: `Culture`,
        difficulty: `Moderate`,
        season: `Apr - Oct`,
        summary: `The country's legendary road: towns, markets, rice fields, mountains and canyons, all the way to the Toliara lagoon.`,
        highlights: [`Antsirabe and its pousse-pousse`, `Local crafts and markets`, `Isalo Massif`, `Beaches of the southwest coast`],
        steps: [
          { title: `Antananarivo`, text: `Discover the capital, its royal hill and its markets.` },
          { title: `Antsirabe and the Highlands`, text: `A drive through terraced rice fields, with a stop in the spa town.` },
          { title: `Heading south`, text: `Mountains, villages and markets along the national road, with stops to suit your pace.` },
          { title: `Isalo Massif`, text: `Canyons, natural pools and sunset at the Isalo Window.` },
          { title: `Toliara and the coast`, text: `Relaxing by the lagoon before heading home.` },
        ],
      },
      {
        title: `Trek in the Isalo Massif`,
        category: `Hiking`,
        difficulty: `Moderate`,
        season: `May - Oct`,
        summary: `Four days of walking through canyons, plateaus and natural pools, with a bivouac under the stars.`,
        highlights: [`Makis Canyon`, `Natural pools`, `Isalo Window`, `Bivouac or lodge, depending on the comfort you want`],
        steps: [
          { title: `Entering the park`, text: `A first walk on the plateau, picnic and views of the sandstone formations.` },
          { title: `Canyons and pools`, text: `Descent into the canyons, swimming in the natural pools.` },
          { title: `Plateaus and bivouac`, text: `A longer stage, setting up camp and an evening under the open sky.` },
          { title: `Final loop`, text: `Sunset at the Isalo Window and return.` },
        ],
      },
      {
        title: `Nosy Be and the Northern Islands`,
        category: `Beaches & islands`,
        difficulty: `Easy`,
        season: `Apr - Dec`,
        summary: `Beaches, snorkelling and paradise islets: the relaxing trip after a tour of the mainland.`,
        highlights: [`Nosy Komba and Nosy Tanikely`, `Nosy Iranja`, `Lokobe Reserve`, `Boat excursions`],
        steps: [
          { title: `Arrival in Nosy Be`, text: `Settling in by the sea and first steps on the perfume island.` },
          { title: `Nosy Komba and Nosy Tanikely`, text: `Lemurs, a craftsmen's village and snorkelling on the reefs.` },
          { title: `Nosy Iranja`, text: `A day by boat to the sandbar linking the two islets.` },
          { title: `Lokobe and relaxation`, text: `A walk in the Lokobe Reserve, then free time on the beach.` },
        ],
      },
      {
        title: `Grand Tour of Madagascar`,
        category: `Adventure`,
        difficulty: `Moderate`,
        season: `Apr - Nov`,
        summary: `Rainforest, baobabs, canyons and beaches: the best of the island in fifteen days, at a pace that suits you.`,
        highlights: [`Indri at Andasibe`, `Baobabs of Morondava`, `Isalo canyons`, `Southwest beaches`],
        steps: [
          { title: `Capital and Highlands`, text: `Arrival, discovering the capital and its surroundings.` },
          { title: `Rainforest`, text: `Andasibe-Mantadia and its lemurs.` },
          { title: `West coast`, text: `Morondava, the Avenue of the Baobabs and Kirindy forest.` },
          { title: `Deep South`, text: `Isalo Massif, then relaxing by the lagoon.` },
        ],
      },
    ],

    practicalInfo: [
      {
        q: `Visa and formalities`,
        a: `Most travellers need a visa to enter Madagascar. It can usually be obtained on arrival or online, depending on your nationality. Your passport must be valid for several months after your return date. Rules change: check them with the embassy or the official website before booking your tickets.`,
      },
      {
        q: `When to go?`,
        a: `The dry season, from April-May to October-November, is the best time to travel: roads are easier and the weather is clear. From December to March it is the rainy season, with a risk of cyclones on the coasts, and some tracks (such as the one to the Tsingy) become difficult. Each region has its own strengths depending on the season.`,
      },
      {
        q: `Health and vaccinations`,
        a: `See your doctor or a vaccination centre at least a month before departure. Malaria prevention is often advised depending on the regions visited. Bring a first-aid kit, sun protection and mosquito repellent.`,
      },
      {
        q: `What to pack?`,
        a: `Light, breathable clothes, a jacket for the cool evenings in the Highlands, good walking shoes, a hat, sunglasses and a head torch. Choose a soft bag rather than a rigid suitcase, which is more practical in a car or a pirogue.`,
      },
      {
        q: `Money and payment`,
        a: `The local currency is the ariary. Bank cards are mostly accepted in big cities and some hotels: bring cash for markets, tips and remote regions. We advise you on the budget to plan when we prepare your quote.`,
      },
      {
        q: `Electricity and connectivity`,
        a: `The mains voltage is 220 V. Bring a universal adapter and a power bank: electricity and mobile coverage can be limited outside the towns. A local SIM card is easy to get on arrival.`,
      },
      {
        q: `Respecting local customs`,
        a: `Some local rules (the "fady") vary from one region to another. Your guide will explain them on the spot. Always ask permission before photographing someone, and dress modestly in villages and sacred places.`,
      },
    ],

    quickFaq: [
      {
        q: `How do I request a quote?`,
        a: `Fill in the quote form in a few steps, or write to us directly on WhatsApp or by email. We will come back to you with a proposed itinerary.`,
      },
      {
        q: `Can a tour be modified?`,
        a: `Yes. The tours shown are starting points: duration, stops, accommodation and activities can all be adapted to your wishes.`,
      },
      {
        q: `Do you travel in small groups or privately?`,
        a: `All our trips can be organised privately for you, your family or your friends. Contact us to talk about your project.`,
      },
    ],

    values: [
      { title: `Tailor-made`, text: `Every itinerary is adapted to your dates, your pace and your budget.` },
      { title: `Local guides`, text: `Guides who know every track, every village and every forest.` },
      { title: `One point of contact`, text: `From the quote request to your return, one team you can reach on WhatsApp.` },
      { title: `Responsible travel`, text: `Local accommodation, restaurants and providers are our priority.` },
    ],

    howItWorks: [
      { title: `Tell us about your project`, text: `Dates, wishes, number of travellers: a few minutes is all it takes.` },
      { title: `We design your itinerary`, text: `Stops, accommodation, transport and activities.` },
      { title: `You approve the quote`, text: `We adjust it together until everything suits you.` },
      { title: `You travel`, text: `Your guide welcomes you and accompanies you on the ground.` },
    ],

    posts: [
      { tag: `Advice`, title: `When to go to Madagascar?`, excerpt: `Dry season, rainy season, whales, baobabs in bloom: how to choose your period.` },
      { tag: `Destinations`, title: `Five lemurs you shouldn't miss`, excerpt: `Indri, ring-tailed lemur, sifaka, mouse lemur: where to see them and how to respect them.` },
      { tag: `Planning your trip`, title: `Packing for a tour of Madagascar`, excerpt: `The essentials to bring, depending on the regions and the season.` },
    ],

    gallery: [
      { caption: `Avenue of the Baobabs` },
      { caption: `Tsingy de Bemaraha` },
      { caption: `Isalo Massif` },
      { caption: `Andasibe` },
      { caption: `Nosy Be` },
      { caption: `Highlands` },
    ],

    destinationsFaq: [
      {
        q: `What is the best tour to discover Madagascar?`,
        a: `It depends on your time and your wishes. With two weeks, National Road 7 or the West (Avenue of the Baobabs, Tsingy de Bemaraha) give a great overview of the landscapes, wildlife and encounters. With one week, you can combine Antananarivo and the Andasibe forest, or choose Nosy Be for the sea. Every tour is a starting point that we adapt to you.`,
      },
      {
        q: `Where to go on a family holiday in Madagascar?`,
        a: `Andasibe to see lemurs without long journeys, Nosy Be for beaches and snorkelling, or the Avenue of the Baobabs for an unforgettable sunset. With young children, we limit long stages on tracks and plan regular breaks.`,
      },
      {
        q: `Which natural sites and national parks are a must-see?`,
        a: `Among the essentials: Andasibe-Mantadia (lemurs and rainforest), the Tsingy de Bemaraha, the Isalo Massif, the Avenue of the Baobabs near Morondava and Montagne d'Ambre in the North. We combine them according to your pace and the season.`,
      },
      {
        q: `Can you do a self-drive tour in Madagascar?`,
        a: `It is possible on some routes, but distances are long and road conditions vary greatly by region and season. To travel with peace of mind, we recommend a local driver-guide, who knows the roads, the stops and the good addresses.`,
      },
      {
        q: `What is the best time to see Madagascar's wildlife?`,
        a: `Lemurs can be seen all year round. The dry season, from April to November, makes trails easier and days clearer. Depending on the regions and species, the best period changes: tell us what you would like to see.`,
      },
      {
        q: `What budget should I plan for a trip to Madagascar?`,
        a: `The budget depends on the length of the trip, the comfort level, the number of travellers and transport (especially domestic flights). Give us a range in your request: we will suggest a suitable itinerary and a detailed quote, with no commitment.`,
      },
      {
        q: `How do I get to Madagascar?`,
        a: `Most people arrive by plane in Antananarivo (Ivato airport), with direct flights or with a stopover depending on your departure city and the season. Nosy Be also has an airport. We can advise you on the domestic flights to include in the itinerary.`,
      },
      {
        q: `Do I need a visa / passport to travel to Madagascar?`,
        a: `Most travellers need a visa, usually obtained on arrival or online depending on nationality. Your passport must be valid for several months after your return. Rules change: check them with the embassy or the official website before booking.`,
      },
      {
        q: `Which vaccinations for Madagascar?`,
        a: `See your doctor or a vaccination centre at least a month before departure: recommendations depend on your profile and the regions visited. Malaria prevention is often advised.`,
      },
      {
        q: `Safety in Madagascar: how to travel with peace of mind?`,
        a: `The vast majority of trips go without any problem. We apply the usual precautions: travelling with a local guide, not showing valuables and not walking alone at night in towns. Also check your country's official travel advice before departure.`,
      },
    ],

    regions: [
      {
        name: `East of Madagascar`,
        summary: `The side of the rainforests: lemurs and indris, waterfalls, canals and long palm-fringed beaches. A green, rainy region, most pleasant from April to November.`,
      },
      {
        name: `Highlands of Madagascar`,
        summary: `The heart of the island: the capital Antananarivo, its hills, markets and palaces, then terraced rice fields and brick villages. A mild climate, cool in the evening.`,
      },
      {
        name: `North of Madagascar`,
        summary: `Montagne d'Ambre, the Red Tsingy, the bays of the Emerald Sea and the vanilla coast: a wilder, hotter North, often combined with Nosy Be.`,
      },
      {
        name: `Nosy Be`,
        summary: `The perfume island: beaches, snorkelling, ylang-ylang and colourful markets, with islets a boat ride away. The dry season, from April to December, is the most pleasant.`,
      },
      {
        name: `West of Madagascar`,
        summary: `Giant baobabs at sunset, the Tsingy de Bemaraha and a river trip by pirogue: a dry, spectacular region, ideal from April to November.`,
      },
      {
        name: `South of Madagascar`,
        summary: `Sandstone canyons, natural pools and plateaus of Isalo, then the beaches of the southwest coast and the spiny forest. A dry region, best visited from April to October.`,
      },
    ],

    themes: [
      { label: `Our favourites` },
      { label: `Families with children` },
      { label: `Hiking & trekking` },
      { label: `Nature` },
      { label: `Honeymoon` },
      { label: `Join a group` },
      { label: `Islands` },
      { label: `Diving & snorkelling` },
      { label: `Paradise beach` },
    ],
  };

  /* ---------------- Autres textes du site (texte français -> anglais) ---------------- */

  var UI = {
    // Menus, pied de page
    'Accueil': `Home`,
    'À propos': `About`,
    'Destinations': `Destinations`,
    'Circuits': `Tours`,
    'Ressources': `Resources`,
    'Infos pratiques': `Practical info`,
    'Actualités': `News`,
    'Galerie': `Gallery`,
    'Contact': `Contact`,
    'Demander un devis': `Request a quote`,
    'Explorer': `Explore`,
    'Suivez-nous': `Follow us`,
    'Partenaires': `Partners`,
    'Mentions légales': `Legal notice`,
    'Signature Travel Madagascar - Accueil': `Signature Travel Madagascar - Home`,
    'Navigation principale': `Main navigation`,
    'Ouvrir le menu': `Open menu`,
    'Voir les éléments précédents': `See previous items`,
    'Voir la suite': `See more`,
    'Fermer': `Close`,
    'Filtrer par thème': `Filter by theme`,
    'Carte des destinations': `Map of destinations`,

    // Titres d'onglet et description
    'Circuits sur mesure à Madagascar': `Tailor-made tours in Madagascar`,
    'Signature Travel Madagascar : circuits sur mesure, guides locaux et voyages à Madagascar. Demandez votre devis.':
      `Signature Travel Madagascar: tailor-made tours, local guides and trips to Madagascar. Request your quote.`,
    'Des bases de voyage que nous adaptons à vos dates, votre rythme et votre budget.': `Starting points for your trip, adapted to your dates, your pace and your budget.`,
    'Circuit': `Tour`,
    'Destination': `Destination`,
    'Page introuvable': `Page not found`,

    // Accueil
    'Madagascar, comme vous ne l\'avez jamais vécu': `Madagascar, like you've never experienced it`,
    'Circuits sur mesure, guides locaux et itinéraires imaginés pour vous, des baobabs aux forêts de pierre.':
      `Tailor-made tours, local guides and itineraries designed for you, from baobabs to forests of stone.`,
    'Voir les circuits': `View tours`,
    'Circuits proposés': `Tours offered`,
    'Types de voyage': `Types of trip`,
    'Où voulez-vous aller ?': `Where do you want to go?`,
    'Forêts humides, baobabs, canyons, plages : choisissez une région pour découvrir ce qui vous y attend.':
      `Rainforests, baobabs, canyons, beaches: pick a region to discover what awaits you there.`,
    'Toutes les destinations': `All destinations`,
    'Nos circuits à découvrir': `Our tours to discover`,
    'Des bases de départ que nous adaptons à vos dates, votre rythme et votre budget.':
      `Starting points that we adapt to your dates, your pace and your budget.`,
    'Voir tous les circuits': `View all tours`,
    'Pourquoi nous': `Why us`,
    'Un voyage pensé avec vous': `A trip designed with you`,
    'Comment ça marche': `How it works`,
    'De votre idée au départ': `From your idea to departure`,
    'Quatre étapes simples pour organiser votre voyage.': `Four simple steps to organise your trip.`,
    'Visa, saison, santé : consulter les infos pratiques': `Visa, season, health: see the practical info`,
    'Un projet de voyage à Madagascar ?': `Planning a trip to Madagascar?`,
    'Parlez-nous de vos envies : nous composons un itinéraire sur mesure et vous envoyons un devis.':
      `Tell us what you'd like: we design a tailor-made itinerary and send you a quote.`,

    // À propos
    'Notre approche': `Our approach`,
    'Signature Travel Madagascar conçoit des voyages sur mesure à travers l\'île : des itinéraires construits avec des guides locaux, au rythme de chacun, des sentiers les plus connus aux endroits plus secrets.':
      `Signature Travel Madagascar designs tailor-made trips across the island: itineraries built with local guides, at everyone's own pace, from the best-known trails to more secret places.`,
    'Notre signature, c\'est l\'écoute : nous partons de vos envies pour composer un voyage qui vous ressemble, puis nous vous accompagnons de la première question jusqu\'au retour.':
      `Our signature is listening: we start from your wishes to create a trip that suits you, then we support you from your first question until your return.`,
    'Nos valeurs': `Our values`,
    'Ce qui guide nos voyages': `What guides our trips`,
    'Ils nous font confiance': `They trust us`,

    // Destinations
    'Les régions de Madagascar': `The regions of Madagascar`,
    'Chaque région a son paysage, sa faune et sa meilleure saison. Choisissez celle qui vous fait rêver.':
      `Each region has its own landscape, wildlife and best season. Choose the one that makes you dream.`,
    'Parcourez toute l\'île, ou seulement une région': `Explore the whole island, or just one region`,
    'Choisissez une région dans la liste, ou touchez un lieu sur la carte, pour en voir le résumé.':
      `Pick a region from the list, or tap a place on the map, to see its summary.`,
    'Nos régions recommandées': `Our recommended regions`,
    'Voir toute l\'île': `View the whole island`,
    'Voyager à Madagascar : vos questions, nos réponses': `Travelling to Madagascar: your questions, our answers`,
    'À découvrir': `To discover`,
    'Demander un devis pour cette région': `Request a quote for this region`,
    'Découvrir cette destination': `Discover this destination`,
    'Découvrir': `Discover`,
    'Meilleure période :': `Best time:`,
    'La carte n\'a pas pu se charger. Utilisez les cartes de destinations ci-dessus.':
      `The map could not be loaded. Use the destination cards above.`,
    'À ne pas manquer': `Not to miss`,
    'Pour s\'y rendre': `Getting there`,
    'Envie d\'y aller ?': `Want to go there?`,
    'Nous composons un itinéraire adapté à vos dates et à votre rythme.':
      `We design an itinerary adapted to your dates and your pace.`,
    'Circuits qui passent par ici': `Tours that pass through here`,

    // Circuits
    'Circuits & activités': `Tours & activities`,
    'Nos circuits': `Our tours`,
    'Des idées de circuits pour explorer Madagascar': `Tour ideas to explore Madagascar`,
    'Laissez-vous inspirer, puis imaginez votre voyage avec nos guides sur place : nous l\'ajustons ensemble, étape par étape.':
      `Get inspired, then imagine your trip with our guides on the ground: we fine-tune it together, step by step.`,
    'Aucun circuit dans cette catégorie pour le moment. Demandez-nous un voyage sur mesure.':
      `No tours in this category yet. Ask us for a tailor-made trip.`,
    'Difficulté': `Difficulty`,
    'Saison': `Season`,
    'Tarif': `Price`,
    'Difficile': `Hard`,
    'Sur devis': `On request`,
    'Tarif sur devis': `Price on request`,
    'Voir le circuit': `View tour`,
    'Les points forts': `Highlights`,
    'L\'itinéraire en bref': `The itinerary at a glance`,
    'Cet itinéraire est une base : nous l\'adaptons à vos dates, votre rythme et vos envies.':
      `This itinerary is a starting point: we adapt it to your dates, your pace and your wishes.`,
    'Régions traversées': `Regions visited`,
    'Par personne, selon la période, le nombre de voyageurs et le confort souhaité.':
      `Per person, depending on the period, the number of travellers and the comfort level.`,
    'Une question ?': `A question?`,
    'Écrivez-nous sur WhatsApp': `Message us on WhatsApp`,

    // Infos pratiques, actualités, galerie, mentions légales, 404
    'Visa, saison, santé, valise : l\'essentiel pour préparer votre voyage sereinement.':
      `Visa, season, health, luggage: the essentials to prepare your trip with peace of mind.`,
    'Ces informations sont données à titre général. Vérifiez toujours les règles d\'entrée et de santé à jour avant votre départ.':
      `This information is general. Always check the current entry and health rules before you leave.`,
    'Actualités et conseils': `News and tips`,
    'Idées de voyage, conseils pratiques et nouvelles de l\'île.': `Travel ideas, practical tips and news from the island.`,
    'Paysages, rencontres et instants de voyage à Madagascar.': `Landscapes, encounters and moments of travel in Madagascar.`,
    'Informations légales': `Legal information`,
    'Éditeur du site': `Website publisher`,
    'Page à compléter avec vos informations légales (forme juridique, numéro d\'immatriculation, hébergeur, responsable de la publication).':
      `Page to complete with your legal information (legal form, registration number, host, publication manager).`,
    'Erreur 404': `Error 404`,
    'Cette page n\'existe pas ou a été déplacée.': `This page does not exist or has been moved.`,
    'Retour à l\'accueil': `Back to home`,

    // Contact
    'Écrivez-nous': `Write to us`,
    'Une question, un projet, une envie ? Nous vous répondons avec plaisir.': `A question, a project, a wish? We'll be happy to reply.`,
    'FAQ': `FAQ`,
    'Questions fréquentes': `Frequently asked questions`,
    'Adresse': `Address`,
    'Téléphone': `Phone`,
    'Email': `Email`,
    'Discuter sur WhatsApp': `Chat on WhatsApp`,
    'Nom': `Name`,
    'Message': `Message`,
    'Envoyer': `Send`,
    'Envoi...': `Sending...`,
    'Message envoyé, merci !': `Message sent, thank you!`,
    'Nous vous répondons dès que possible.': `We will reply as soon as possible.`,
    'Mode démo : aucune API n\'est connectée, le message n\'a pas été envoyé. Voir':
      `Demo mode: no API is connected, the message was not sent. See`,
    'Envoyer un autre message': `Send another message`,
    'Votre nom est requis.': `Your name is required.`,
    'Adresse email invalide.': `Invalid email address.`,
    'Écrivez-nous quelques mots.': `Write us a few words.`,

    // Demande de devis
    'Demande de devis': `Quote request`,
    'Parlons de votre voyage': `Let's talk about your trip`,
    'Quelques questions pour composer un itinéraire qui vous ressemble. Sans engagement.':
      `A few questions to design an itinerary that suits you. No commitment.`,
    'Votre voyage': `Your trip`,
    'Les voyageurs': `Travellers`,
    'Vos envies': `Your wishes`,
    'Vos coordonnées': `Your details`,
    'Retour': `Back`,
    'Continuer': `Continue`,
    'Envoyer ma demande': `Send my request`,
    'Quel voyage vous intéresse ?': `Which trip interests you?`,
    'Choisir...': `Choose...`,
    'Voyage sur mesure': `Tailor-made trip`,
    'Date de départ souhaitée': `Preferred departure date`,
    'Durée (en jours)': `Length (in days)`,
    'Optionnel': `Optional`,
    'Mes dates sont flexibles': `My dates are flexible`,
    'Adultes': `Adults`,
    'Enfants (moins de 12 ans)': `Children (under 12)`,
    'Budget indicatif': `Indicative budget`,
    'Pour nous aider à proposer des options adaptées': `To help us suggest suitable options`,
    'Moins de 1 500 € par personne': `Less than 1,500 € per person`,
    'Entre 1 500 € et 3 000 € par personne': `Between 1,500 € and 3,000 € per person`,
    'Entre 3 000 € et 5 000 € par personne': `Between 3,000 € and 5,000 € per person`,
    'Plus de 5 000 € par personne': `More than 5,000 € per person`,
    'Je ne sais pas encore': `I don't know yet`,
    'Ce qui vous attire': `What appeals to you`,
    'Niveau de confort souhaité': `Preferred comfort level`,
    'Simple et authentique': `Simple and authentic`,
    'Confortable': `Comfortable`,
    'Haut de gamme': `High-end`,
    'Un message pour nous ?': `A message for us?`,
    'Envies particulières, occasion spéciale, contraintes...': `Special wishes, special occasion, constraints...`,
    'Nom et prénom': `Full name`,
    'Téléphone / WhatsApp': `Phone / WhatsApp`,
    'Optionnel, pratique pour échanger rapidement': `Optional, handy for quick exchanges`,
    'J\'accepte que mes informations soient utilisées pour répondre à ma demande de devis.':
      `I agree that my information may be used to answer my quote request.`,
    'Choisissez un circuit ou "Voyage sur mesure".': `Choose a tour or "Tailor-made trip".`,
    'Indiquez une date, ou cochez "mes dates sont flexibles".': `Enter a date, or tick "my dates are flexible".`,
    'Au moins 1 adulte.': `At least 1 adult.`,
    'Nombre invalide.': `Invalid number.`,
    'Merci d\'accepter pour que nous puissions vous répondre.': `Please accept so that we can reply to you.`,
    'Merci, votre demande est prête': `Thank you, your request is ready`,
    'Nous revenons vers vous très vite': `We'll get back to you very soon`,
    'Nous préparons une proposition d\'itinéraire à partir de vos réponses. Pour aller plus vite, vous pouvez aussi nous écrire sur WhatsApp.':
      `We are preparing an itinerary proposal based on your answers. To go faster, you can also write to us on WhatsApp.`,
    'Mode démo : aucune API n\'est connectée, la demande n\'a pas été envoyée. Voir':
      `Demo mode: no API is connected, the request was not sent. See`,
  };


  window.STM_PACKS = window.STM_PACKS || {};
  window.STM_PACKS.en = {
    label: 'English',
    short: 'EN',
    htmlLang: 'en',
    locale: 'en-US',
    switchTo: 'Switch language',
    data: EN,
    ui: UI,
    rules: function (T) {
      return [
        [/^(\d+) jours$/, function (m) { return m[1] + ' days'; }],
        [/^À partir de (.+)$/, function (m) { return 'From ' + m[1]; }],
        [/^Difficulté : (.+)$/, function (m) { return 'Difficulty: ' + T(m[1]); }],
        [/^Saison : (.+)$/, function (m) { return 'Season: ' + T(m[1]); }],
        [/^Meilleure période : (.+)$/, function (m) { return 'Best time: ' + T(m[1]); }],
        [/^Destination - (.+)$/, function (m) { return 'Destination - ' + T(m[1]); }],
        [/^Étape (\d+) sur (\d+) : (.+)$/, function (m) { return 'Step ' + m[1] + ' of ' + m[2] + ': ' + T(m[3]); }],
        [/^(.+) \((\d+) jours\)$/, function (m) { return T(m[1]) + ' (' + m[2] + ' days)'; }],
        [/^Agrandir : (.+)$/, function (m) { return 'Enlarge: ' + T(m[1]); }],
        [/^© (\d+) (.+)\. Tous droits réservés\.$/, function (m) { return '© ' + m[1] + ' ' + m[2] + '. All rights reserved.'; }],
        [/^L'envoi a échoué\. Réessayez, ou écrivez-nous (?:directement )?à (.+)$/, function (m) {
          return 'Sending failed. Please try again, or write to us at ' + m[1];
        }],
      ];
    },
  };
})();
