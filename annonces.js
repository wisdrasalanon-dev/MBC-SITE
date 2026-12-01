/**
 * MBC IMMOBILIER & SERVICES — Biens disponibles
 * Pour ajouter un bien : copier un bloc { ... }, changer l'id (unique, sans espace),
 * déposer les photos dans images/biens/<id>/ (01.webp, 02.webp, ...).
 * Pour retirer un bien loué ou vendu : supprimer son bloc (ou mettre visible: false).
 */
window.MBC_ANNONCES = [
  {
    id: "akpakpa-maison-01",
    visible: true,
    datePublication: "2026-12-01",
    transaction: "vente",
    type: { fr: "Maison", en: "House" },
    titre: {
      fr: "Maison à vendre au bord de la nouvelle corniche",
      en: "House for sale on the new waterfront road"
    },
    usage: { fr: "Commerce, restaurant, guesthouse ou habitation", en: "Retail, restaurant, guesthouse or residential" },
    localisation: {
      fr: "Cotonou, Akpakpa – au bord du goudron et de la nouvelle corniche, près du pont de Tokpa",
      en: "Cotonou, Akpakpa – on the main road and the new waterfront, near Tokpa bridge"
    },
    ville: "Cotonou",
    prix: 40000000,
    periode: { fr: "", en: "" },
    chiffres: { chambres: 2, niveau: { fr: "Garage + dépendances", en: "Garage + outbuildings" } },
    accroche: {
      fr: "Opportunité rare à Akpakpa : maison très bien située au bord du goudron et de la nouvelle corniche, près du pont de Tokpa. Un emplacement idéal pour un commerce, un restaurant, une guesthouse ou une simple habitation.",
      en: "A rare opportunity in Akpakpa: a very well-located house on the main road and the new waterfront, near Tokpa bridge. An ideal spot for a shop, a restaurant, a guesthouse or a family home."
    },
    pointsForts: {
      fr: [
        "Au bord du goudron et de la nouvelle corniche",
        "Près du pont de Tokpa",
        "Appartement principal : 2 chambres salon, tout carrelé",
        "Arrière-cour",
        "Dépendances (chambres) extérieures pour le personnel ou les visiteurs",
        "Grand garage",
        "Idéal commerce, restaurant, guesthouse ou habitation"
      ],
      en: [
        "On the main road and the new waterfront",
        "Near Tokpa bridge",
        "Main apartment: 2 bedrooms and living room, fully tiled",
        "Backyard",
        "Outbuildings (rooms) for staff or guests",
        "Large garage",
        "Ideal for retail, restaurant, guesthouse or residential use"
      ]
    },
    conditions: [
      { fr: ["Prix de vente", "40 000 000 FCFA"], en: ["Sale price", "40,000,000 FCFA"] },
      { fr: ["Permis d'habiter", "Disponible"], en: ["Occupancy permit", "Available"] },
      { fr: ["Convention notariée", "Disponible"], en: ["Notarised agreement", "Available"] },
      { fr: ["Attestation de recasement", "En cours"], en: ["Resettlement certificate", "In progress"] },
      { fr: ["Commission d'agence", "Nous consulter"], en: ["Agency commission", "Please ask us"] }
    ],
    photos: [
      { src: "images/biens/akpakpa-maison-01/01.webp", fr: "Devant la maison : la nouvelle corniche", en: "In front of the house: the new waterfront road" },
      { src: "images/biens/akpakpa-maison-01/02.webp", fr: "Grand salon", en: "Large living room" },
      { src: "images/biens/akpakpa-maison-01/03.webp", fr: "Salon", en: "Living room" },
      { src: "images/biens/akpakpa-maison-01/04.webp", fr: "Cour et dépendances", en: "Courtyard and outbuildings" },
      { src: "images/biens/akpakpa-maison-01/05.webp", fr: "Entrée / sortie portail et garage", en: "Gate entrance and garage" }
    ]
  },
  {
    id: "godomey-3ch-01",
    visible: true,
    datePublication: "2026-12-01",
    transaction: "location",            // "location" ou "vente"
    type: { fr: "Appartement", en: "Apartment" },
    titre: {
      fr: "Appartement chic 3 chambres salon",
      en: "Stylish 3-bedroom apartment with living room"
    },
    usage: { fr: "Habitation ou bureau", en: "Residential or office use" },
    localisation: {
      fr: "Godomey – Nouveau goudron Talon, au bord de la voie",
      en: "Godomey – New Talon road, roadside"
    },
    ville: "Godomey",
    prix: 160000,
    periode: { fr: "/ mois", en: "/ month" },
    chiffres: { chambres: 3, sallesDeBain: 3, niveau: { fr: "Rez-de-chaussée", en: "Ground floor" } },
    accroche: {
      fr: "Immeuble nouvellement construit à deux pas du goudron, dans une zone calme et résidentielle. Appartement seul au rez-de-chaussée, maison avec portail toujours fermé.",
      en: "Newly built building a short walk from the main road, in a quiet residential area. The only apartment on the ground floor, in a compound with a gate that is always closed."
    },
    pointsForts: {
      fr: [
        "Immeuble nouvellement construit, à 2 pas du goudron",
        "Zone calme et résidentielle",
        "Appartement seul au rez-de-chaussée",
        "Grand salon staffé avec 2 brasseurs",
        "3 chambres, chacune avec sa salle de bain",
        "Brasseur dans chaque chambre",
        "Cuisine à part",
        "Grande véranda",
        "Arrière-cour",
        "Portail toujours fermé"
      ],
      en: [
        "Newly built, a short walk from the main road",
        "Quiet residential area",
        "Only apartment on the ground floor",
        "Large living room with decorative ceiling and 2 ceiling fans",
        "3 bedrooms, each with its own bathroom",
        "Ceiling fan in every bedroom",
        "Separate kitchen",
        "Large veranda",
        "Backyard",
        "Gate always closed"
      ]
    },
    conditions: [
      { fr: ["Loyer mensuel", "160 000 FCFA"], en: ["Monthly rent", "160,000 FCFA"] },
      { fr: ["Caution", "3 mois"], en: ["Security deposit", "3 months"] },
      { fr: ["Loyer prépayé", "3 mois"], en: ["Prepaid rent", "3 months"] },
      { fr: ["Caution eau", "50 000 FCFA"], en: ["Water deposit", "50,000 FCFA"] },
      { fr: ["Commission d'agence", "Nous consulter"], en: ["Agency commission", "Please ask us"] },
      { fr: ["Frais de visite", "3 000 FCFA"], en: ["Viewing fee", "3,000 FCFA"] }
    ],
    photos: [
      { src: "images/biens/godomey-3ch-01/01.webp", fr: "Façade de l'immeuble et portail", en: "Building facade and gate" },
      { src: "images/biens/godomey-3ch-01/02.webp", fr: "Grand salon staffé", en: "Large living room" },
      { src: "images/biens/godomey-3ch-01/03.webp", fr: "Salon et accès aux chambres", en: "Living room and access to bedrooms" },
      { src: "images/biens/godomey-3ch-01/04.webp", fr: "Entrée", en: "Entrance" },
      { src: "images/biens/godomey-3ch-01/05.webp", fr: "Grande véranda", en: "Large veranda" },
      { src: "images/biens/godomey-3ch-01/06.webp", fr: "Salle de bain", en: "Bathroom" },
      { src: "images/biens/godomey-3ch-01/07.webp", fr: "Douche", en: "Shower" },
      { src: "images/biens/godomey-3ch-01/08.webp", fr: "Couloir vers la cour", en: "Hallway to the yard" },
      { src: "images/biens/godomey-3ch-01/09.webp", fr: "L'immeuble côté rue", en: "Building from the street" }
    ]
  }
];
