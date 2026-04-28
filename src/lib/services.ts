export type ServiceSlug =
  | "wedding"
  | "pre-wedding"
  | "personal"
  | "birthday"
  | "kitty"
  | "branding"
  | "model";

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  image: string;
  alt: string;
}

export const SERVICES: Service[] = [
  {
    slug: "wedding",
    title: "Wedding Shoots",
    short: "Ceremony to reception — full-day storytelling.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
    alt: "Wedding couple portrait golden hour",
  },
  {
    slug: "pre-wedding",
    title: "Pre-Wedding",
    short: "Cinematic locations, editorial mood.",
    image:
      "https://images.unsplash.com/photo-1522673602040-be62ccf37eae?w=1200&q=80",
    alt: "Pre-wedding couple outdoor shoot",
  },
  {
    slug: "personal",
    title: "Personal Shoots",
    short: "Portraits that feel like you.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=80",
    alt: "Personal portrait photography",
  },
  {
    slug: "birthday",
    title: "Birthday Parties",
    short: "Joy, detail, and candid energy.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
    alt: "Birthday celebration photography",
  },
  {
    slug: "kitty",
    title: "Kitty Parties",
    short: "Elegant group coverage & candids.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=80",
    alt: "Social gathering event photography",
  },
  {
    slug: "branding",
    title: "Business Branding",
    short: "Founders, teams, and product stories.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80",
    alt: "Corporate branding photography",
  },
  {
    slug: "model",
    title: "Model Shoots",
    short: "Portfolio, lookbooks, and campaigns.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80",
    alt: "Fashion model editorial shoot",
  },
];
