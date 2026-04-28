export type GalleryMood = "romantic" | "cinematic" | "candid";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  mood: GalleryMood;
  width: number;
  height: number;
  /** 0–1 heuristic “hero score” for AI-style recommendations */
  heroScore: number;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1606800052052-a29c17a75b39?w=800&q=80",
    alt: "Bride and groom walking through venue arch",
    category: "Wedding",
    mood: "romantic",
    width: 3,
    height: 4,
    heroScore: 0.92,
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    alt: "Wedding rings on invitation stationery",
    category: "Wedding",
    mood: "cinematic",
    width: 4,
    height: 3,
    heroScore: 0.78,
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1520854221050-0f4caff44e90?w=800&q=80",
    alt: "Candid laughter during reception toast",
    category: "Wedding",
    mood: "candid",
    width: 3,
    height: 3,
    heroScore: 0.85,
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
    alt: "Couple silhouette at sunset",
    category: "Pre-Wedding",
    mood: "cinematic",
    width: 4,
    height: 5,
    heroScore: 0.95,
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
    alt: "Editorial portrait with soft light",
    category: "Personal",
    mood: "romantic",
    width: 3,
    height: 4,
    heroScore: 0.81,
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=80",
    alt: "Fashion portrait urban background",
    category: "Model",
    mood: "cinematic",
    width: 3,
    height: 4,
    heroScore: 0.88,
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
    alt: "Dance floor candid motion",
    category: "Wedding",
    mood: "candid",
    width: 4,
    height: 3,
    heroScore: 0.72,
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    alt: "Couple under floral arch",
    category: "Wedding",
    mood: "romantic",
    width: 4,
    height: 3,
    heroScore: 0.9,
  },
];
