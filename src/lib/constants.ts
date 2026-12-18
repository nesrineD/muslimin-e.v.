/**
 * Application-wide constants
 * Centralized location for repeated values across the app
 */

// Beratungskategorien / Counseling Categories
export const CATEGORIES = {
  PSYCHOLOGICAL: "Psychologische Beratung",
  SOCIAL: "Sozialberatung",
  PREGNANCY: "Schwangerschaftsbegleitung",
  OTHER: "Andere Anliegen",
} as const;

export const CATEGORY_LIST = [
  CATEGORIES.PSYCHOLOGICAL,
  CATEGORIES.SOCIAL,
  CATEGORIES.PREGNANCY,
  CATEGORIES.OTHER,
];

// Category metadata with icons and descriptions
export const CATEGORY_DETAILS = [
  {
    id: "psychological",
    name: CATEGORIES.PSYCHOLOGICAL,
    description:
      "Unterstützung bei Stress, Angst, Depression oder anderen psychischen Belastungen",
    icon: "🧠",
  },
  {
    id: "social",
    name: CATEGORIES.SOCIAL,
    description:
      "Hilfe bei Behördengängen, Anträgen, Kindergeld und sozialen Angelegenheiten",
    icon: "🤝",
  },
  {
    id: "pregnancy",
    name: CATEGORIES.PREGNANCY,
    description: "Beratung während der Schwangerschaft und nach der Geburt",
    icon: "🤱",
  },
  {
    id: "other",
    name: CATEGORIES.OTHER,
    description: "Weitere Themen in denen Sie helfen möchten",
    icon: "💬",
  },
];

// Type exports
export type CategoryKey = keyof typeof CATEGORIES;
export type CategoryValue = (typeof CATEGORIES)[CategoryKey];
export type CategoryDetail = (typeof CATEGORY_DETAILS)[number];
// ============================================================================
// NAVIGATION & WEBSITE CONFIGURATION
// ============================================================================

/**
 * Social Media URLs (optional - bei leerem String wird Link im Footer nicht gerendert)
 */
export const SOCIAL_LINKS = {
  instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
  facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
  twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || "",
  linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
} as const;

/**
 * Spenden & Zahlungen
 */
export const DONATION_CONFIG = {
  // Externe Spendenplattform (falls vorhanden)
  externalUrl: process.env.NEXT_PUBLIC_DONATION_URL || "",

  // Interne Route für Spenden-Seite
  internalRoute: "/spenden",

  // PayPal Donation Link (optional)
  paypalUrl: process.env.NEXT_PUBLIC_PAYPAL_DONATION_URL || "",
} as const;

/**
 * Kontaktinformationen
 */
export const CONTACT_INFO = {
  email: "info@muslimin-ev.de",
  phone: "", // Optional - bei Bedarf ergänzen

  // Kontaktformular oder externe Links
  formUrl: "/kontakt",

  // WhatsApp Business (optional)
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || "",
} as const;

/**
 * Primary Navigation (5 items)
 */
export const NAV_LINKS = [
  {
    href: "/uber-uns",
    label: "Über uns",
    description: "Mission und Werte kennenlernen",
    icon: "HeartHandshake",
  },
  {
    href: "/veranstaltungen",
    label: "Veranstaltungen",
    description: "Unsere aktuellen Veranstaltungen & Highlights",
    icon: "Calendar",
  },
  {
    href: "/veranstaltungen/aschura",
    label: "Aschura-Frauenveranstaltung 2026",
    description: "Jetzt für die Aschura-Veranstaltung anmelden",
    icon: "Star",
  },
  {
    href: "/mitglied-werden",
    label: "Mitgliedschaft",
    description: "Werden Sie Teil unserer Gemeinschaft",
    icon: "Sparkles",
    children: [
      { href: "/mitglied-werden", label: "Mitglied werden" },
      { href: "/mitglied-werden#aktivitaeten", label: "Mitgliederaktivitäten" },
      { href: "/mitglied-werden#lesezirkel", label: "Lesezirkel" },
    ],
  },
  {
    href: "/kontakt",
    label: "Kontakt",
    description: "Schreiben Sie uns eine Nachricht",
    icon: "Mail",
  },
] as const;

// Member Navigation (authenticated)
export const MEMBER_NAV_LINKS = [
  {
    label: "Termin buchen",
    href: "/book",
    description: "Vereinbaren Sie einen Beratungstermin",
    icon: "BookOpen",
    requiresAuth: true,
  },
  {
    label: "Beratungsstellen",
    href: "/beratungsstellen",
    description: "Externe Beratungsstellen finden",
    icon: "MapPin",
    requiresAuth: true,
  },
  {
    label: "Mitgliederkarte",
    href: "/member-map",
    description: "Mitglieder und Helferinnen in Ihrer Nähe finden",
    icon: "Map",
    requiresAuth: true,
  },
] as const;

/**
 * Charity-Projekte — auf der Startseite verlinkt, auf /spenden als Anker (#id)
 * TODO: Beschreibungen vom Verein finalisieren
 */
export const CHARITY_PROJECTS = [
  {
    id: "krankenhaeuser",
    title: "Krankenhäuser",
    description: "Unterstützung medizinischer Einrichtungen für Menschen in Not.",
  },
  {
    id: "brotfabrik",
    title: "Brotfabrik",
    description: "Täglich frisches Brot für Familien, die es am nötigsten brauchen.",
  },
  {
    id: "schule",
    title: "Schule",
    description: "Bildung ermöglichen — durch Schulmaterial und Lehrkräfte.",
  },
  {
    id: "patenschaften",
    title: "Patenschaften",
    description: "Langfristige Unterstützung für Waisenkinder und Familien.",
  },
  {
    id: "essensspenden-berlin",
    title: "Essensspenden in Berlin",
    description: "Warme Mahlzeiten und Lebensmittel direkt vor unserer Haustür.",
  },
] as const;

export type CharityProjectId = (typeof CHARITY_PROJECTS)[number]["id"];

/**
 * Footer Legal Links
 */
export const LEGAL_LINKS = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
] as const;

/**
 * Helpers für Social Links
 */
export const hasAnySocialLink = () =>
  Object.values(SOCIAL_LINKS).some((url) => url.length > 0);

export const getActiveSocialLinks = () =>
  Object.entries(SOCIAL_LINKS)
    .filter(([, url]) => url.length > 0)
    .map(([platform, url]) => ({ platform, url }));

/**
 * Build social url with simple UTM params for tracking per source
 * Example usage: getSocialUrl(SOCIAL_LINKS.instagram, 'public-landing')
 */
export const getSocialUrl = (url: string, source = "site") => {
  if (!url) return url;
  try {
    const u = new URL(url);
    // append utm_source only if not present
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", source);
      u.searchParams.set("utm_medium", "social");
      u.searchParams.set("utm_campaign", "social_follow");
    }
    return u.toString();
  } catch {
    return url;
  }
};
