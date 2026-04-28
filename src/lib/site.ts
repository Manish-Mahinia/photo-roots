/** Central branding + SEO + WhatsApp — swap city/photographer for production */
export const SITE = {
  name: "PhotoRoots",
  tagline: "Capturing Moments That Last Forever",
  description:
    "Premium wedding, pre-wedding, and lifestyle photography. Book the best photographer for candid, cinematic, and editorial imagery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://photoroots.example.com",
  locale: "en_IN",
  city: "Your City",
  region: "IN",
  whatsappE164: "918556801773",
  whatsappDisplay: "+91 85568 01773",
  instagramHandle: "photoroots",
  youtubeChannelUrl: "https://www.youtube.com/@photoroots",
  ogImage: "/og-default.jpg",
} as const;

export const WHATSAPP_PREFILL =
  "Hi, I came from your website and want to book a shoot.";

export function whatsappHref(message: string = WHATSAPP_PREFILL): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappE164}?text=${text}`;
}
