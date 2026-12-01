/**
 * ==============================================================================
 * RESTAURANT LE TERANGA - DONNÉES CENTRALISÉES DU SITE
 * Haie Vive, Cotonou (Bénin)
 * ==============================================================================
 * Ce fichier centralise toutes les informations, coordonnées, textes, prix,
 * horaires et liens photos du restaurant pour faciliter les modifications.
 * 
 * ⚠️ RÈGLE PHOTOS :
 * Si une URL est renseignée ci-dessous, la carte affiche la vraie photo.
 * Si le champ reste vide ("") ou égal à "[LIEN]", la carte bascule automatiquement
 * sur un design texturé très élégant (fond wax/bogolan discret + or chaud + icône),
 * garantissant ainsi qu'AUCUNE image de stock ni IA ne sera jamais affichée.
 */

const SITE_DATA = {
  restaurant: {
    name: "Restaurant Le Teranga",
    shortName: "Le Teranga",
    baseline: "Restaurant, Bar à Cocktails & Pizzeria",
    tagline: "L'hospitalité à table, au cœur de Haie Vive",
    slogan: "Goûtez la différence",
    logoUrl: "assets/logo-teranga.jpg",
    terangaMeaning: "En wolof et dans toute l'Afrique de l'Ouest, « Teranga » est bien plus qu'un mot : c'est l'art sacré de recevoir, la générosité du partage et la chaleur d'un sourire sincère.",
    description: "Une adresse incontournable de Haie Vive où l'on se retrouve pour déjeuner, dîner ou partager un verre en terrasse. Cuisine africaine & béninoise mijotée avec amour, pizzas croustillantes au feu de bois et cocktails signatures dans une atmosphère feutrée et festive.",
    address: {
      street: "Rue 375 (fin de voie pavée), Haie Vive",
      district: "Haie Vive",
      city: "Cotonou",
      country: "Bénin",
      landmarks: "Au cœur du quartier animé de Haie Vive, à deux pas des commerces et ambassades",
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.2673523455794!2d2.4085449749914717!3d6.359424693630656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x102355ea2dc4c45b%3A0xe21ba5da0fdf23ec!2sLe%20Teranga!5e0!3m2!1sfr!2sbj!4v1700000000000!5m2!1sfr!2sbj",
      googleMapsDirectionsUrl: "https://maps.google.com/?q=Le+Teranga+Haie+Vive+Cotonou"
    },
    contacts: {
      phoneCall: "+229 01 21 30 29 29",
      phoneCallRaw: "+2290121302929",
      whatsappNumber: "2290121302929",
      whatsappDisplay: "+229 01 21 30 29 29",
      email: "contact@leteranga-cotonou.com"
    },
    hours: {
      days: "Tous les jours (7j/7)",
      schedule: "9h00 – 1h00 du matin",
      openHour: 9,
      openMinute: 0,
      closeHour: 1, // 1h du matin le lendemain
      closeMinute: 0,
      timeZone: "Africa/Porto-Novo", // UTC+1 (Cotonou, Bénin)
      utcOffset: 1
    },
    googleStats: {
      rating: "4.1",
      ratingMax: "5.0",
      reviewCount: "+1 100",
      reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Le+Teranga+Haie+Vive+Cotonou"
    },
    socials: {
      facebook: "https://www.facebook.com/leterangacotonou",
      instagram: "https://www.instagram.com/leterangacotonou",
      whatsapp: "https://wa.me/2290121302929?text=Bonjour%20Le%20Teranga,%20j'aimerais%20avoir%20des%20informations.",
      maps: "https://maps.google.com/?q=Le+Teranga+Haie+Vive+Cotonou"
    }
  },

  /* --------------------------------------------------------------------------
   * PHOTOS OFFICIELLES DU RESTAURANT
   * Collez vos vrais liens d'images ci-dessous.
   * Si une photo est vide ("") ou égale à "[LIEN]", la carte bascule
   * automatiquement sur un élégant fond texturé avec icône dorée.
   * -------------------------------------------------------------------------- */
  photos: {
    // HERO – terrasse illuminée de nuit (Section 1)
    hero: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QPn-_XpcoPcHorGGGoIlShMkfxZmDhbRmVSO3ZJ9nMgAZ3hlgg13qqdX5B47bB_xu-B3dQJZnyFdmBlxQx7F4UMclh_XUPT5q_zRdNa9Y1vIQCkd-au-T0IIeIi5Ggz4vut0KT=s1600",
      alt: "Terrasse illuminée du Restaurant Le Teranga le soir, ambiance chaleureuse à Haie Vive Cotonou",
      title: "La terrasse du Teranga la nuit",
      section: "Hero"
    },

    // PLATS (photos fournies)
    poissonBraise: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Qmh9APNP9aEhIVXDy_RtDy8uZYAeqJp2jorfil9kqY5Jih6CBPgDzwNKf0qEQ0sckcrQZq-NHRUVlwYwQHdobOQfe4mib6LkrVJuq42RBMSm1goUjK1GHW2dcQ17-PZOe-F-Yc=s1600",
      alt: "Poisson braisé avec pommes de terre sautées et sauce pimentée maison au Restaurant Le Teranga, Cotonou",
      title: "Poisson braisé, pommes de terre & sauce pimentée",
      section: "Nos spécialités"
    },
    pizza: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QwC_bZjZG8aWRQQ_FPvws_ZiUUxATU55v5dLWECeo39OJ88yepL7MweFy8Wdq14nwnrmBJKYx35UAsUvJHvhsNpcH6gN-k6JCjuK9c0vhEAVKKKymxMXVqrC7mzueHDErEjT0HlnSGUg4=s1600",
      alt: "Pizza maison du Teranga servie sur planche en bois avec une bière fraîche à Cotonou",
      title: "Pizza maison sur planche & bière fraîche",
      section: "Nos spécialités"
    },
    cocktailSignature: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Q-T46EJd-iDs2Z4Kyn8Fn_UPpU58uIg1RsapYuZMxnhTpgSts6NANWnNkYyuFLfjFpDS44ZlNxV2-R75YpWe08kiHPSDELc62a971vXXiAGrHkiRPTDZYAdCIFjfkZl2Jf9d5p4w=s1600",
      alt: "Cocktail signature servi en terrasse illuminée du Restaurant Le Teranga à Haie Vive",
      title: "Cocktail signature en terrasse",
      section: "Nos spécialités & La terrasse"
    },
    buffetEvenements: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QdMuJLuzdq3r48skrN-W1W8_qAyq4NLyQlfNNnfVf56vG1_z9oUgTNDfWc_8mJKvDnk-OR3bTpxZlC9szqPLT45sRuDE-vS2mpAbBVRg2T0V9DgOJT4fF8Fzv15efCCqB4_68=s1600",
      alt: "Buffet d'événement avec salades, frites et plats chauds dressés pour groupe au Restaurant Le Teranga",
      title: "Buffet & plateaux pour événements",
      section: "Événements & groupes & Galerie"
    },

    // LE LIEU (photos fournies)
    salleclimatisee: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TSOdJvPcgU05WeDwPR0KQsJQmXCyX5mjIvsyxYvXEwq0140w-QnSptFLY6pxbMUAMQx4lgWAEGx3MqtDGMq8EIAksH0zXgUwvrWfwJ_BCw0N0RKcbCH2A2BJr6cEKa202yCBOv=s1600",
      alt: "Grande salle climatisée élégante du Restaurant Le Teranga à Haie Vive, Cotonou",
      title: "La grande salle climatisée",
      section: "Bienvenue"
    },
    tableEvenement: {
      url: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TWy5t9E1XXfP8Czks1xhG4h6PxYMeWdc4yIaRxMx4YfRmeF-WwA9ouPJkFvrUAJawalP07TudbZw1l5D-_NonDf4jR6kTJaoBXGg9SzpnuQ4LpcSLquk-KJCz0zkVS8CDM5JIlTQ=s1600",
      alt: "Grande table dressée pour un événement privé au Restaurant Le Teranga à Cotonou",
      title: "Grande table dressée pour événement",
      section: "Événements & groupes"
    },

    // PLATS sans photo fournie → carte texturée élégante (aucun stock, aucune IA)
    sauceMoutonAkassa: {
      url: "",
      alt: "Sauce mouton mijotée et akassa traditionnel béninois servi au Teranga, Cotonou",
      title: "Sauce mouton & akassa",
      section: "Nos spécialités"
    },
    pouletBraise: {
      url: "",
      alt: "Poulet braisé croustillant aux épices douces au Teranga, Haie Vive Cotonou",
      title: "Poulet braisé mariné",
      section: "Nos spécialités"
    }
  },

  /* --------------------------------------------------------------------------
   * SPÉCIALITÉS VEDETTES (Section 3)
   * -------------------------------------------------------------------------- */
  specialties: [
    {
      id: "sauce-mouton-akassa",
      name: "Sauce mouton & akassa",
      category: "Tradition Béninoise",
      description: "Morceaux de mouton tendres et fondants mijotés lentement dans une sauce tomate onctueuse et épicée, accompagnés d'akassa traditionnel dans sa feuille.",
      price: 6500,
      priceFormatted: "6 500 FCFA",
      photoKey: "sauceMoutonAkassa",
      icon: "pot",
      badge: "Incontournable Bénin",
      popular: true
    },
    {
      id: "poisson-braise",
      name: "Poisson braisé Teranga",
      category: "Grillades & Braises",
      description: "Capitaine ou daurade fraîche mariné aux épices du terroir, braisé au charbon de bois avec son piment vert frais, alloco fondant ou attiéké doux.",
      price: 7500,
      priceFormatted: "7 500 FCFA",
      photoKey: "poissonBraise",
      icon: "fish",
      badge: "Coup de Cœur",
      popular: true
    },
    {
      id: "poulet-braise",
      name: "Poulet bicyclette braisé",
      category: "Grillades",
      description: "Demi-poulet fermier mariné au gingembre, ail et moutarde, braisé à cœur avec une peau croustillante et servi avec oignons sautés et frites.",
      price: 5500,
      priceFormatted: "5 500 FCFA",
      photoKey: "pouletBraise",
      icon: "drumstick",
      badge: "Saveur Fumée",
      popular: false
    },
    {
      id: "pizza-maison",
      name: "Pizza spéciale Teranga",
      category: "Pizzeria",
      description: "Pâte fine travaillée maison, sauce tomate mijotée, mozzarella fondante, viande hachée assaisonnée, poivrons doux, champignons frais et origan.",
      price: 6000,
      priceFormatted: "6 000 FCFA",
      photoKey: "pizza",
      icon: "pizza",
      badge: "Spécialité Maison",
      popular: true
    },
    {
      id: "cocktail-signature",
      name: "Cocktail signature « Teranga Sunset »",
      category: "Bar à Cocktails",
      description: "Rhum ambré infusé aux gousses de vanille, coulis de mangue fraîche de Cotonou, fruit de la passion acidulé, jus de citron vert et trait d'angostura.",
      price: 4500,
      priceFormatted: "4 500 FCFA",
      photoKey: "cocktailSignature",
      icon: "cocktail",
      badge: "Création Barman",
      popular: true
    },
    {
      id: "alloco-brochettes",
      name: "Dibi d'agneau & Alloco doré",
      category: "Spécialité Ouest-Africaine",
      description: "Fines découpes d'agneau grillées au feu de bois façon dibiterie, saupoudrées de kankankan aromatique, servies avec des bananes plantains frites dorées.",
      price: 5500,
      priceFormatted: "5 500 FCFA",
      photoKey: "autrePlat",
      icon: "flame",
      badge: "Gourmandise",
      popular: false
    }
  ],

  /* --------------------------------------------------------------------------
   * NOTRE CARTE (Section 4 - Menu textuel raffiné par catégories)
   * -------------------------------------------------------------------------- */
  menuCategories: [
    {
      id: "africaine",
      name: "Cuisine africaine & béninoise",
      icon: "pot",
      description: "Mijotés authentiques, sauces parfumées et traditions culinaires béninoises",
      items: [
        { name: "Sauce mouton fondante & Akassa traditionnel", price: "6 500 FCFA", desc: "Viande de mouton mijotée aux aromates du Bénin, pâte de maïs fermentée", badge: "Signature" },
        { name: "Tchébou Dienn sénégalais royal", price: "6 000 FCFA", desc: "Riz rouge au mérou frais, légumes mijotés (chou, carotte, manioc) et tamarin doux" },
        { name: "Amiwo au poulet fermier d'Afrique", price: "5 500 FCFA", desc: "Pâte rouge de maïs au jus de poulet savoureux, piment doux et tomates concassées" },
        { name: "Sauce graine au bœuf braisé & igname pilée", price: "6 000 FCFA", desc: "Sauce à la pulpe de noix de palme mijotée des heures, viande de bœuf tendre" },
        { name: "Moyyo de poisson frais béninois", price: "5 000 FCFA", desc: "Jus de cuisson épicé aux rondelles d'oignons rouges, tomates fraîches et piment vert" }
      ]
    },
    {
      id: "grillades",
      name: "Grillades & Braises",
      icon: "flame",
      description: "Cuissons lentes au charbon de bois pour une chair juteuse et fumée",
      items: [
        { name: "Capitaine ou Mérou braisé entier (selon calibre)", price: "7 500 – 9 500 FCFA", desc: "Mariné aux herbes locales, ail frais, gingembre et servi avec attiéké ou alloco", badge: "Incontournable" },
        { name: "Demi-poulet bicyclette braisé à la moutarde", price: "5 500 FCFA", desc: "Poulet fermier tendre et croustillant, oignons doux caramélisés et frites" },
        { name: "Brochettes de filet de bœuf au kankankan (3 pcs)", price: "4 500 FCFA", desc: "Morceaux choisis saisis à la braise vive, mélange d'épices d'Afrique de l'Ouest" },
        { name: "Dibi d'agneau grillé façon Dakar", price: "6 000 FCFA", desc: "Épaule d'agneau tranchée menu, oignons sautés au vinaigre et moutarde douce" },
        { name: "Côtes de porc grillées caramélisées", price: "5 500 FCFA", desc: "Marinade sucrée-salée aux épices douces, accompagnement au choix" }
      ]
    },
    {
      id: "pizzas",
      name: "Pizzas artisanales",
      icon: "pizza",
      description: "Pâte pétrie chaque jour et garnitures généreuses cuites minute",
      items: [
        { name: "Pizza Teranga Signature", price: "6 000 FCFA", desc: "Sauce tomate maison, mozzarella, émincé de bœuf mariné, oignons rouges, poivrons", badge: "Best-Seller" },
        { name: "Pizza Reine classique", price: "5 000 FCFA", desc: "Sauce tomate, mozzarella crémeuse, jambon supérieur, champignons frais de Paris" },
        { name: "Pizza 4 Fromages fondants", price: "5 500 FCFA", desc: "Mozzarella, gorgonzola, chèvre doux et emmental gratiné doré" },
        { name: "Pizza Orientale épicée", price: "5 500 FCFA", desc: "Sauce tomate, mozzarella, merguez artisanale grillée, poivrons doux, œuf miroir" },
        { name: "Pizza Végétarienne du jardin", price: "4 500 FCFA", desc: "Légumes grillés de saison, courgettes, aubergines, tomates confites, origan" }
      ]
    },
    {
      id: "europeens",
      name: "Plats européens & Salades",
      icon: "utensils",
      description: "Classiques de brasserie et fraîcheur pour un déjeuner ou un dîner chic",
      items: [
        { name: "Filet de capitaine poêlé façon meunière", price: "7 000 FCFA", desc: "Beurre citronné, persil plat frais, pommes vapeur ou riz parfumé" },
        { name: "Entrecôte de bœuf grillée au poivre vert de Madagascar", price: "8 000 FCFA", desc: "Pièce tendre saisie à la commande, sauce crémée au poivre, frites croustillantes" },
        { name: "Pâtes fraîches tagliatelles aux fruits de mer", price: "7 500 FCFA", desc: "Gambas, calamars sautés à l'ail, tomates cerises et touche de basilic" },
        { name: "Grande salade César au poulet croustillant", price: "5 000 FCFA", desc: "Cœur de romaine, aiguillettes panées dorées, copeaux de parmesan, sauce César" }
      ]
    },
    {
      id: "desserts",
      name: "Desserts & Douceurs",
      icon: "cupcake",
      description: "Une note sucrée délicate pour clore votre instant Teranga",
      items: [
        { name: "Tiramisu traditionnel maison au mascarpone", price: "3 500 FCFA", desc: "Biscuits cuillère imbibés d'expresso corsé, cacao pur non sucré", badge: "Fait Maison" },
        { name: "Moelleux au chocolat grand cru & cœur coulant", price: "3 500 FCFA", desc: "Chocolat noir intense, boule de glace vanille Bourbon" },
        { name: "Carpaccio d'ananas frais de Cotonou au coulis passion", price: "2 500 FCFA", desc: "Ananas Pain de Sucre doux et parfumé, feuilles de menthe fraîche" },
        { name: "Coupe de glaces artisanales (2 ou 3 boules)", price: "2 500 FCFA", desc: "Parfums : Vanille, Chocolat, Coco, Pistache, Mangue, Passion" }
      ]
    },
    {
      id: "cocktails",
      name: "Cocktails du Barman",
      icon: "cocktail",
      description: "Créations originales et grands classiques mixés avec passion",
      items: [
        { name: "Le Teranga Sunset Signature", price: "4 500 FCFA", desc: "Rhum ambré, mangue fraîche, maracuja, citron vert, vanille et angostura", badge: "Signature" },
        { name: "Mojito Mangue & Menthe fraîche", price: "4 000 FCFA", desc: "Rhum blanc, menthe du jardin pilée, coulis de mangue, eau pétillante" },
        { name: "Piña Colada Haie Vive", price: "4 000 FCFA", desc: "Rhum blanc & brun, crème de coco onctueuse, jus d'ananas frais pressé" },
        { name: "Spritz Teranga pétillant", price: "4 500 FCFA", desc: "Apérol, vin mousseux frais, trait de soda et zeste d'orange douce" },
        { name: "Cocktail Virgin Teranga (Sans alcool)", price: "3 000 FCFA", desc: "Jus de bissap parfumé, menthe fraîche, citron vert et soda tonic" }
      ]
    },
    {
      id: "boissons",
      name: "Boissons fraîches & Vins",
      icon: "wine",
      description: "Bières glacées, jus maison d'Afrique et sélection de vins",
      items: [
        { name: "Bière locale La Béninoise bien frappée (65 cl)", price: "1 500 FCFA", desc: "La fierté brassée du Bénin, servie très fraîche" },
        { name: "Bières spéciales : Beaufort, Castel, Heineken", price: "1 800 FCFA", desc: "Servies dans un seau à glaçons sur votre table" },
        { name: "Jus de Bissap artisanal à la menthe", price: "1 500 FCFA", desc: "Préparé chaque matin, infusion de fleurs d'hibiscus et sucre de canne" },
        { name: "Jus de Gingembre énergisant & citron vert", price: "1 500 FCFA", desc: "Racines fraîches pressées au pilon et adoucies d'un filet de miel" },
        { name: "Verre ou Bouteille de vin rouge, blanc ou rosé", price: "3 000 – 18 000 FCFA", desc: "Carte de vins français et du monde sélectionnés avec soin" }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * AVIS CLIENTS (Section 8)
   * -------------------------------------------------------------------------- */
  reviews: [
    {
      author: "Marc-Aurel K.",
      date: "Il y a 2 semaines",
      rating: 5,
      role: "Client fidèle",
      text: "La meilleure terrasse de Haie Vive le soir ! L'ambiance est conviviale, la sauce mouton avec l'akassa est un pur délice et le service incarne vraiment la Teranga. Toujours un plaisir d'y passer la soirée entre amis.",
      source: "Avis vérifié Google"
    },
    {
      author: "Sophie de Souza",
      date: "Il y a 1 mois",
      rating: 5,
      role: "Guide local Cotonou",
      text: "Cadre très agréable et aéré. Les pizzas sont croustillantes à souhait et les cocktails bien dosés. Ouvert tard jusqu'à 1h du matin, ce qui est très pratique après une longue journée de travail.",
      source: "Avis vérifié Google"
    },
    {
      author: "Ibrahim D.",
      date: "Il y a 3 semaines",
      rating: 4.5,
      role: "Dîner d'affaires",
      text: "Très bel accueil chaleureux dès l'entrée. Le poisson braisé était d'une fraîcheur irréprochable avec un assaisonnement au top. C'est l'adresse parfaite pour un afterwork ou un repas détendu à Cotonou.",
      source: "Avis vérifié Google"
    },
    {
      author: "Béatrice H.",
      date: "Il y a 1 mois",
      rating: 5,
      role: "Soirée en famille",
      text: "Nous y avons fêté un anniversaire sur la terrasse. Équipe aux petits soins, musique d'ambiance agréable sans être trop forte. Plus de 1 100 avis amplement mérités !",
      source: "Avis vérifié Google"
    }
  ],

  /* --------------------------------------------------------------------------
   * GALERIE (Section 7)
   * -------------------------------------------------------------------------- */
  gallery: [
    {
      photoKey: "hero",
      title: "La grande terrasse sous les étoiles",
      category: "Cadre & Ambiance",
      description: "Une terrasse illuminée verdoyante et chaleureuse, idéale pour les douces soirées de Haie Vive."
    },
    {
      photoKey: "salleclimatisee",
      title: "La grande salle climatisée",
      category: "Le Lieu",
      description: "Un espace feutré, climatisé et confortable pour vos déjeuners et dîners au calme."
    },
    {
      photoKey: "poissonBraise",
      title: "Poisson braisé aux aromates & pommes sautées",
      category: "Grillades",
      description: "Poisson entier du jour grillé sur les braises rougeoyantes du Teranga avec sa sauce pimentée maison."
    },
    {
      photoKey: "pizza",
      title: "Pizza maison sur planche & bière fraîche",
      category: "Pizzeria",
      description: "Pâte fine travaillée à la main, croustillante et garnie d'ingrédients choisis avec minutie."
    },
    {
      photoKey: "cocktailSignature",
      title: "Cocktail signature en terrasse",
      category: "Bar à Cocktails",
      description: "Saveurs exotiques et créations du barman pour accompagner vos soirées sous les étoiles."
    },
    {
      photoKey: "tableEvenement",
      title: "Grande table dressée pour vos événements",
      category: "Événements & Groupes",
      description: "Un cadre soigné et privatisable pour vos anniversaires, réunions d'affaires et banquets."
    },
    {
      photoKey: "buffetEvenements",
      title: "Buffets & plateaux traiteur sur mesure",
      category: "Événements & Groupes",
      description: "Assortiment gourmand de salades, frites croustillantes et plats chauds servis pour vos convives."
    }
  ]
};

// Export global pour être utilisé dans app.js
if (typeof window !== "undefined") {
  window.SITE_DATA = SITE_DATA;
}
