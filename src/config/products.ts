/**
 * Product catalog. Pages are generated only for products with
 * visibility: "public", and only when site.features.products is true.
 * Hidden products are never rendered, linked or listed in the sitemap.
 */
import { site } from "./site";

export type ProductStatus = "concept" | "in-development" | "available";
export type ProductBrand = "quantisys" | "pixelleaf";

export interface Product {
  slug: string;
  name: string;
  /** Path under /public, e.g. "/products/unzombify.svg" */
  logo?: string;
  shortDescription: string;
  /** Paragraphs for the product detail page. */
  description: string[];
  category: string;
  audience: string;
  status: ProductStatus;
  websiteUrl?: string;
  /** External support URL. If omitted, /support/[slug] is generated. */
  supportUrl?: string;
  /** External privacy policy URL. If omitted, /privacy/[slug] is generated from privacyPolicy. */
  privacyUrl?: string;
  /** App-specific privacy policy paragraphs. Required before a /privacy/[slug] page is generated. */
  privacyPolicy?: string[];
  /** Only set once the app is live on the App Store. */
  appStoreUrl?: string;
  brand: ProductBrand;
  visibility: "public" | "hidden";
}

export const statusLabel: Record<ProductStatus, string> = {
  concept: "Concept",
  "in-development": "In development",
  available: "Available",
};

export const products: Product[] = [
  {
    slug: "unzombify",
    name: "Unzombify",
    shortDescription:
      "A digital wellbeing app that helps people become more intentional about screen time and interrupt habitual scrolling.",
    description: [
      "Unzombify is a digital wellbeing application designed to help people become more intentional about their screen time and interrupt habitual scrolling.",
    ],
    category: "Digital wellbeing",
    audience: "Adults who want healthier phone habits",
    status: "in-development",
    websiteUrl: "https://unzombify.app",
    brand: "pixelleaf",
    visibility: "hidden",
  },
  {
    slug: "little-worlds",
    name: "Little Worlds",
    shortDescription:
      "Interactive learning experiences that encourage children to explore, experiment and learn through play.",
    description: [
      "Little Worlds is a potential collection of interactive learning experiences that encourage children to explore, experiment and learn through play, across engineering, programming, science, creativity and problem-solving.",
    ],
    category: "Interactive education",
    audience: "Children and families",
    status: "concept",
    brand: "pixelleaf",
    visibility: "hidden",
  },
  {
    slug: "festa",
    name: "Festa",
    shortDescription: "Event photo and video sharing.",
    description: [],
    category: "Social & events",
    audience: "Event hosts and guests",
    status: "in-development",
    websiteUrl: "https://festa.film",
    brand: "pixelleaf",
    visibility: "hidden",
  },
  {
    slug: "tourpad",
    name: "TourPad",
    shortDescription: "",
    description: [],
    category: "",
    audience: "",
    status: "in-development",
    brand: "pixelleaf",
    visibility: "hidden",
  },
  {
    slug: "katha",
    name: "Katha",
    shortDescription: "",
    description: [],
    category: "",
    audience: "",
    status: "in-development",
    brand: "pixelleaf",
    visibility: "hidden",
  },
];

/** Products that may appear on the public site. Empty unless the products feature is on. */
export const publicProducts: Product[] = site.features.products
  ? products.filter((p) => p.visibility === "public")
  : [];
