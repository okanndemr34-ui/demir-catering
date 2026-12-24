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
  alternateName: "DemirCatering",
  description: site.description,
  url: `${site.url}/`,
  image: [
    `${site.url}/assets/og-image.jpg`,
    `${site.url}/assets/personel-sunum.webp`,
  ],
  logo: `${site.url}/assets/icon-192.png`,
  hasMap: site.maps,
  sameAs: [site.instagram.href, site.maps],
  priceRange: "₺₺",
  servesCuisine: "Türk Mutfağı",
  telephone: "+90-534-273-6607",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beylikdüzü",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+90-534-273-6607",
      email: site.email,
      contactType: "sales",
      availableLanguage: "Turkish",
    },
  ],
  areaServed: servedPlaces,
  // Google İşletme Profili ile aynı: her gün 24 saat
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    businessNode,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      alternateName: ["DemirCatering", "demircatering.com"],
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
  // Bölge sayfaları fiyatlarını bağlı oldukları hizmet sayfasından alır
  const offerPath = service.parent?.path ?? service.path;
  const serviceOffers = catalogOffers.filter((offer) =>
    offer.url.endsWith(offerPath),
  );
  const serviceNode = {
    "@type": "Service",
    name: service.serviceName,
    description: service.description,
    url: `${site.url}${service.path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: service.area
      ? { "@type": "Place", name: `${service.area}, İstanbul` }
      : servedPlaces,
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
          ...[service.parent, service].filter(Boolean).map((page, i) => ({
            "@type": "ListItem",
            position: i + 2,
            name: page.label,
            item: `${site.url}${page.path}`,
          })),
        ],
      },
      serviceNode,
    ],
  };
}
