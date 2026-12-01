/**
 * MBC IMMOBILIER & SERVICES SARL — Mahalakshmi Business Center
 * Centralized Configuration (Single Source of Truth)
 * 
 * Strict Data Rule:
 * Any missing or unconfirmed field remains null or empty string (""),
 * and is strictly masked in the interface without displaying empty brackets.
 */

const SITE_CONFIG = {
  company: {
    legalName: "MBC IMMOBILIER & SERVICES SARL",
    brandName: "Mahalakshmi Business Center",
    shortName: "MBC SARL",
    tradeName: "MBC IMMOBILIER & SERVICES SARL — Mahalakshmi Business Center",
    signatureFR: "Votre partenaire de confiance !",
    signatureEN: "Your trusted partner!",
    taglineFR: "Une vision globale, six départements, un seul partenaire.",
    taglineEN: "A comprehensive vision, six departments, one single partner.",
    internalMotto: "Vision • Stratégie • Contrôle • Développement",
    siteUrl: "https://mbc-immobilier-services.bj"
  },
  contacts: {
    primaryPhone: {
      display: "+229 01 97 58 20 37",
      raw: "2290197582037",
      waUrl: "https://wa.me/2290197582037",
      label: "Standard / WhatsApp Principal",
      isPrimary: true
    },
    secondaryPhones: [
      { display: "+229 01 53 77 91 91", raw: "2290153779191", waUrl: "https://wa.me/2290153779191", label: "Ligne 2" },
      { display: "+229 01 57 63 63 72", raw: "2290157636372", waUrl: "https://wa.me/2290157636372", label: "Ligne 3" },
      { display: "+1 (859) 529-6838", raw: "18595296838", waUrl: "https://wa.me/18595296838", label: "Ligne USA" }
    ],
    email: "mahalakshmibusinesscenter@gmail.com",
    facebook: {
      name: "MBC IMMOBILIER & SERVICES",
      url: null // [Lien exact à fournir : masqué tant que non fourni]
    },
    address: {
      street: "Quartier Agla",
      city: "Cotonou",
      country: "Bénin",
      landmark: null, // [Repère à fournir : masqué]
      googleMapsEmbedUrl: null, // [Coordonnées à fournir : masqué]
      googleMapsDirectionsUrl: null
    },
    openingHours: {
      fr: null, // [À fournir : masqué]
      en: null
    },
    legal: {
      rccm: null, // [Numéro RCCM à fournir : masqué]
      ifu: null, // [Numéro IFU à fournir : masqué]
      country: "République du Bénin",
      court: "Tribunal de Commerce de Cotonou"
    }
  },
  departments: [
    {
      id: "immobilier",
      number: "01",
      code: "IMM",
      nameFR: "Immobilier",
      nameEN: "Real Estate",
      taglineFR: "Acheter, vendre, louer, gérer",
      taglineEN: "Buy, sell, rent, manage",
      slug: "/immobilier",
      accentColor: "#0B3FA8",
      whatsappPhone: "2290197582037",
      signatureFR: "Votre patrimoine immobilier, de A à Z.",
      signatureEN: "Your real estate assets, from A to Z.",
      image: "/public/images/dept-immobilier.webp",
      heroImage: "/public/images/hero-villa-benin.webp"
    },
    {
      id: "btp",
      number: "02",
      code: "BTP",
      nameFR: "BTP & Construction",
      nameEN: "Construction & Civil Works",
      taglineFR: "Concevoir, construire, rénover, suivre",
      taglineEN: "Design, build, renovate, supervise",
      slug: "/btp-construction",
      accentColor: "#E07A1F",
      whatsappPhone: "2290197582037",
      signatureFR: "MBC BTP — Construisons vos projets avec méthode et confiance.",
      signatureEN: "MBC BTP — Building your projects with precision and confidence.",
      image: "/public/images/dept-btp.webp",
      heroImage: "/public/images/dept-btp.webp"
    },
    {
      id: "nettoyage",
      number: "03",
      code: "NET",
      nameFR: "Nettoyage & Entretien",
      nameEN: "Cleaning & Maintenance",
      taglineFR: "Maisons, bureaux, immeubles, après chantier",
      taglineEN: "Homes, offices, buildings, post-construction",
      slug: "/nettoyage-entretien",
      accentColor: "#1AA6A6",
      whatsappPhone: "2290197582037",
      signatureFR: "MBC Nettoyage — Nous prenons soin de vos espaces.",
      signatureEN: "MBC Cleaning — Taking meticulous care of your spaces.",
      image: "/public/images/dept-nettoyage.webp",
      heroImage: "/public/images/dept-nettoyage.webp"
    },
    {
      id: "voyages",
      number: "04",
      code: "VOY",
      nameFR: "Voyages & Tourisme",
      nameEN: "Travel & Tourism",
      taglineFR: "Billetterie, hôtels, séjours, assistance",
      taglineEN: "Ticketing, hotels, vacations, assistance",
      slug: "/voyages-tourisme",
      accentColor: "#2D9CDB",
      whatsappPhone: "2290197582037",
      signatureFR: "MBC Voyages & Tourisme — Votre voyage commence avec nous.",
      signatureEN: "MBC Travel & Tourism — Your journey begins with us.",
      image: "/public/images/dept-voyages.webp",
      heroImage: "/public/images/dept-voyages.webp"
    },
    {
      id: "vehicules",
      number: "05",
      code: "VEH",
      nameFR: "Location de véhicules",
      nameEN: "Vehicle Rental",
      taglineFR: "Courte ou longue durée, avec ou sans chauffeur",
      taglineEN: "Short or long term, with or without chauffeur",
      slug: "/location-vehicules",
      accentColor: "#3A3F4B",
      whatsappPhone: "2290197582037",
      signatureFR: "MBC Location de véhicules — Votre mobilité, notre priorité.",
      signatureEN: "MBC Vehicle Rental — Your mobility, our priority.",
      image: "/public/images/dept-vehicules.webp",
      heroImage: "/public/images/dept-vehicules.webp"
    },
    {
      id: "communication",
      number: "06",
      code: "COM",
      nameFR: "Communication & Digital",
      nameEN: "Communication & Digital",
      taglineFR: "Sites web, logos, publicité, réseaux sociaux",
      taglineEN: "Websites, branding, advertising, social media",
      slug: "/communication-digital",
      accentColor: "#6B3FD4",
      whatsappPhone: "2290197582037",
      signatureFR: "MBC Communication & Digital — Votre image mérite le meilleur.",
      signatureEN: "MBC Communication & Digital — Your brand deserves the best.",
      image: "/public/images/dept-communication.webp",
      heroImage: "/public/images/dept-communication.webp"
    }
  ]
};

if (typeof window !== 'undefined') {
  window.SITE_CONFIG = SITE_CONFIG;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
