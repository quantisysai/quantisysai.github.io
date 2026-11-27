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
  studioName: "PixelLeaf Studios",
  partnerName: "DiscreteKernel Systems",
  location: "New Jersey, United States",
  region: "NJ",
  country: "US",
  url: "https://quantisysai.com",
  description:
    "Quantisys builds consumer apps under PixelLeaf Studios and enterprise products for financial services, and offers technology-enabled AI consulting for healthcare and finance.",

  emails: {
    general: "contactus@quantisysai.com",
    business: "contactus@quantisysai.com",
    support: "product@quantisysai.com",
    privacy: "contactus@quantisysai.com",
  },

  /** Shown as "Last updated" on the Privacy Policy and Terms of Use. */
  legalEffectiveDate: "November 27, 2026",

  features: {
    /** Phase 2: per-app pages from src/config/products.ts (/products/[slug], /support/[slug], /privacy/[slug]). */
    products: false,
    /** Legacy flag for the old /studio route. PixelLeaf Studios now lives at /pixelleaf. */
    studio: false,
    /** Leadership section on the About page. */
    leadership: false,
  },

  leadership: [] as Leader[],
} as const;

export type Site = typeof site;
