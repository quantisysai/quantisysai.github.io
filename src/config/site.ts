/**
 * Single source of truth for company facts and feature flags.
 * Edit values here — never hardcode them in components or pages.
 */

export interface Leader {
  name: string;
  title: string;
  bio: string;
}

export const site = {
  legalName: "Quantisys Consulting LLC",
  brand: "Quantisys",
  location: "New Jersey, United States",
  region: "NJ",
  country: "US",
  url: "https://quantisysai.com",
  description:
    "Quantisys brings together artificial intelligence, advanced analytics and software engineering to solve complex business challenges and create meaningful digital experiences.",

  /** All route to the same verified mailbox for now. Change once aliases exist. */
  emails: {
    general: "himavanth@quantisysai.com",
    business: "himavanth@quantisysai.com",
    support: "himavanth@quantisysai.com",
    privacy: "himavanth@quantisysai.com",
  },

  /** Shown as "Last updated" on the Privacy Policy and Terms of Use. */
  legalEffectiveDate: "November 27, 2026",

  features: {
    /** Phase 2: /products, /products/[slug], /support, product privacy pages. */
    products: false,
    /** PixelLeaf Studios page and branding — off until legal/brand status is confirmed. */
    studio: false,
    /** Leadership section on the About page. */
    leadership: false,
  },

  /** Only rendered when features.leadership is true. */
  leadership: [] as Leader[],
} as const;

export type Site = typeof site;
