import { site } from "./site";
import { areas, packages } from "./catalog";
import { faq } from "./faq";

const servedPlaces = areas.map((name) => ({
  "@type": "Place",
  name: `${name}, İstanbul`,
}));

// Katalogdaki sabit fiyatlı paketleri Schema.org Offer listesine dönüştürür
const catalogOffers = Object.entries(packages)
  .filter(([, menu]) => menu.price !== null)
  .map(([key, menu]) => {
    const isPersonnel = key === "standart" || key === "premium";
    return {
      "@type": "Offer",
      name: menu.name,
      price: menu.price,
      priceCurrency: "TRY",
      url: `${site.url}/${isPersonnel ? "personel-yemegi" : "mevlut-yemegi"}/`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: menu.price,
        priceCurrency: "TRY",
        valueAddedTaxIncluded: !isPersonnel,
      },
    };
  });

const businessNode = {
  "@type": ["LocalBusiness", "FoodEstablishment"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  image: `${site.url}/assets/og-image.jpg`,
  logo: `${site.url}/assets/apple-touch-icon.png`,
  priceRange: "₺₺",
  servesCuisine: "Türk Mutfağı",
  telephone: "+90-530-556-3261",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beylikdüzü",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+90-530-556-3261",
      contactType: "sales",
      availableLanguage: "Turkish",
    },
    {
      "@type": "ContactPoint",
      telephone: "+90-534-273-6607",
      contactType: "sales",
      availableLanguage: "Turkish",
    },
  ],
  areaServed: servedPlaces,
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    businessNode,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "tr-TR",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Service",
      name: "Personel yemeği, mevlüt ve organizasyon catering",
      provider: { "@id": `${site.url}/#organization` },
      areaServed: servedPlaces,
      serviceType: "Catering",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Demir Catering Menü ve Fiyatları",
        itemListElement: catalogOffers,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

/** Hizmet alt sayfası için BreadcrumbList, Service ve ilgili Offer şemalarını üretir. */
export function buildServiceStructuredData(service) {
  const serviceOffers = catalogOffers.filter((offer) =>
    offer.url.endsWith(service.path),
  );
  const serviceNode = {
    "@type": "Service",
    name: service.serviceName,
    description: service.description,
    url: `${site.url}${service.path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: servedPlaces,
    serviceType: "Catering",
  };
  if (serviceOffers.length > 0) {
    serviceNode.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: `${service.label} Fiyatları`,
      itemListElement: serviceOffers,
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: `${site.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.label,
            item: `${site.url}${service.path}`,
          },
        ],
      },
      serviceNode,
    ],
  };
}
