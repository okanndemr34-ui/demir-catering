import { site } from "./site";

// Hizmet sayfalarının tek metadata ve içerik kaynağı
export const services = {
  "personel-yemegi": {
    slug: "personel-yemegi",
    path: "/personel-yemegi/",
    label: "Personel Yemeği",
    title: "Beylikdüzü Personel Yemeği ve Tabldot Catering | Demir Catering",
    description:
      "Beylikdüzü, Hadımköy, Esenyurt, Büyükçekmece ve Avcılar’da işletmelere günlük personel yemeği. İlk hafta 179 TL + KDV tanışma fırsatıyla teklif alın.",
    eyebrow: "PERSONEL YEMEĞİ · İSTANBUL AVRUPA YAKASI",
    h1: "İş yeriniz için günlük personel yemeği ve tabldot catering.",
    intro:
      "Fabrika, atölye ve ofisler için kişi sayınıza ve vardiya düzeninize göre sıcak yemek planlaması. İlk haftaya özel tanışma fiyatlarıyla kaliteyi sofranızda görün.",
    image: "/assets/personel-sunum.webp",
    imageAlt:
      "Üç gözlü kapta tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Personel yemeği ve tabldot catering",
    highlights: [
      "İlk haftaya özel Standart 179 TL + KDV, Premium 209 TL + KDV",
      "1–100 kişi arası kademeli tarife ve 100 kişi üzeri özel teklif",
      "Beylikdüzü, Hadımköy, Esenyurt, Büyükçekmece ve Avcılar teslimat",
    ],
    faqIndexes: [0, 1, 2, 3, 4, 5],
  },
  "mevlut-yemegi": {
    slug: "mevlut-yemegi",
    path: "/mevlut-yemegi/",
    label: "Mevlüt Yemeği",
    title: "Beylikdüzü Mevlüt Yemeği ve Pilav Menüleri | Demir Catering",
    description:
      "Tavuklu ve kavurmalı pilav, su böreği, tulumba veya baklava, ayran ve su içeren KDV dahil mevlüt yemeği menüleri. 169 TL’den başlayan fiyatlarla teklif alın.",
    eyebrow: "MEVLÜT YEMEĞİ · İSTANBUL AVRUPA YAKASI",
    h1: "Misafirleriniz için özenli mevlüt yemeği ve pilav menüleri.",
    intro:
      "Tavuklu veya kavurmalı pilav, su böreği, tatlı, ayran ve bardak sudan oluşan KDV dahil hazır paketlerle ikramınızı zahmetsizce planlayın.",
    image: "/assets/mevlut-sunum.webp",
    imageAlt:
      "Üç gözlü kapta tavuklu pilav, su böreği, tulumba, ayran ve sudan oluşan mevlüt menüsü örnek sunumu",
    defaultPackage: "tavuk-tulumba",
    serviceName: "Mevlüt yemeği ve toplu pilav catering",
    highlights: [
      "KDV dahil 169 TL’den başlayan 4 farklı tavuklu ve kavurmalı menü",
      "Her pakette su böreği, tulumba veya baklava, ayran ve bardak su",
      "Beylikdüzü, Hadımköy, Esenyurt, Büyükçekmece ve Avcılar teslimat",
    ],
    faqIndexes: [0, 1, 2, 4, 5],
  },
  "organizasyon-catering": {
    slug: "organizasyon-catering",
    path: "/organizasyon-catering/",
    label: "Özel Gün & Organizasyon",
    title: "Düğün, Nişan ve Fuar Organizasyon Catering | Demir Catering",
    description:
      "Beylikdüzü ve Avrupa Yakası’nda düğün, nişan, söz, doğum günü, fuar ve kurumsal davetler için özel catering menüleri. Tarih ve kişi sayınızla teklif alın.",
    eyebrow: "ÖZEL GÜN & DAVET · İSTANBUL AVRUPA YAKASI",
    h1: "Düğün, nişan ve fuar davetlerinize özel organizasyon catering.",
    intro:
      "Davet konseptinize, kişi sayınıza ve servis ihtiyacınıza göre menüyü birlikte oluşturuyoruz. Tarih ve konumunuzu paylaşın, özel teklifinizi hazırlayalım.",
    image: "/assets/organizasyon-afis.webp",
    imageAlt:
      "Demir Catering düğün, nişan ve fuar organizasyon catering tanıtımı",
    defaultPackage: "ozel",
    serviceName: "Düğün, nişan, fuar ve özel gün organizasyon catering",
    highlights: [
      "Düğün, nişan, söz, doğum günü, fuar ve kurumsal davet menüleri",
      "Kişi sayısı, menü içeriği ve servis kapsamına göre özel fiyatlandırma",
      "Beylikdüzü, Hadımköy, Esenyurt, Büyükçekmece ve Avcılar teslimat",
    ],
    faqIndexes: [0, 2, 3, 4, 5],
  },
};

export const serviceList = Object.values(services);

/** Hizmet landing sayfası için Next.js metadata nesnesi üretir. */
export function buildServiceMetadata(service) {
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: service.path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: `${site.url}${service.path}`,
      siteName: site.name,
      title: service.title,
      description: service.description,
      images: [
        {
          url: "/assets/og-image.jpg",
          width: 1200,
          height: 630,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: ["/assets/og-image.jpg"],
    },
  };
}
