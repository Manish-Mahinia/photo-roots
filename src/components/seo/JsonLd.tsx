import { SITE } from "@/lib/site";

/** LocalBusiness + WebSite structured data for rich results */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: SITE.locale,
        publisher: { "@id": `${SITE.url}/#business` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        image: `${SITE.url}${SITE.ogImage}`,
        url: SITE.url,
        telephone: SITE.whatsappDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: SITE.region,
        },
        areaServed: {
          "@type": "City",
          name: SITE.city,
        },
        priceRange: "$$",
        description: SITE.description,
        sameAs: [
          `https://instagram.com/${SITE.instagramHandle}`,
          SITE.youtubeChannelUrl,
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
