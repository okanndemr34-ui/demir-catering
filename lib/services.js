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
    h1: ["İş yerinize her gün", "personel yemeği"],
    summary:
      "Fabrika, atölye ve ofislere günlük yemek. İlk hafta kişi başı 179 TL + KDV’den başlar.",
    packagesTitle: "Paketler ve fiyatlar",
    packagesText:
      "Paketi seçin, kişi sayınızı yazın. Tahmini tutarı formda hemen görürsünüz.",
    faqTitle: "Personel yemeği hakkında sorular",
    intro:
      "Fabrika, atölye ve ofisler için tabldot yemek. Kişi sayınızı ve vardiya saatinizi söyleyin, çorbasından salatasına bütün öğünü planlayalım.",
    photo: "personel",
    ogImage: "/assets/og-image.jpg",
    imageAlt:
      "Üç gözlü kapta tavuk sote, pilav ve salatadan oluşan personel yemeği örnek sunumu",
    defaultPackage: "standart",
    serviceName: "Personel yemeği ve tabldot catering",
    highlights: [
      "İlk hafta kişi başı Standart 179 TL, Premium 209 TL + KDV",
      "Sonraki haftalarda ekibiniz büyüdükçe kişi başı fiyat düşer",
      "Beylikdüzü, Esenyurt, Hadımköy, Büyükçekmece ve Avcılar",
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
    h1: ["Mevlüt yemeği", "ve pilav menüleri"],
    summary:
      "Tavuklu veya kavurmalı pilav, su böreği, tatlı, ayran ve su. Kişi başı 169 TL’den, KDV dahil.",
    packagesTitle: "Mevlüt menüleri ve fiyatlar",
    packagesText:
      "Pilavı ve tatlıyı seçin. Fiyat kişi başıdır ve KDV içindedir.",
    faqTitle: "Mevlüt yemeği hakkında sorular",
    intro:
      "Pilavı, su böreği, tatlısı ve ayranı hazır gelir. Siz tarihi ve kişi sayısını söyleyin, misafirlerinizle ilgilenin.",
    photo: "mevlut",
    ogImage: "/assets/og-mevlut.jpg",
    imageAlt:
      "Üç gözlü kapta tavuklu pilav, su böreği, tulumba, ayran ve sudan oluşan mevlüt menüsü örnek sunumu",
    defaultPackage: "tavuk-tulumba",
    serviceName: "Mevlüt yemeği ve toplu pilav catering",
    highlights: [
      "Kişi başı 169 TL’den başlayan dört menü, KDV dahil",
      "Tatlıda tulumba veya baklava seçebilirsiniz",
      "Beylikdüzü, Esenyurt, Hadımköy, Büyükçekmece ve Avcılar",
    ],
    faqIndexes: [0, 1, 2, 4, 5],
  },
  "organizasyon-catering": {
    slug: "organizasyon-catering",
    path: "/organizasyon-catering/",
    label: "Düğün, Nişan ve Davet",
    title: "Düğün, Nişan ve Fuar Organizasyon Catering | Demir Catering",
    description:
      "Beylikdüzü ve Avrupa Yakası’nda düğün, nişan, söz, doğum günü, fuar ve kurumsal davetler için özel catering menüleri. Tarih ve kişi sayınızla teklif alın.",
    h1: ["Düğün, nişan", "ve fuar yemekleri"],
    summary:
      "Düğün, nişan, doğum günü, fuar ve şirket davetleri için size özel menü ve fiyat.",
    packagesTitle: "Teklif için ne gerekiyor?",
    packagesText:
      "Davetlerde hazır paket yok. Şu dört bilgiyi yazın, menüyü ve fiyatı size göre çıkaralım.",
    faqTitle: "Davet yemekleri hakkında sorular",
    intro:
      "Davetinizin menüsünü birlikte seçiyoruz. Tarihi, yeri ve kişi sayısını yazın, size özel teklif hazırlayalım.",
    photo: "fuar",
    ogImage: "/assets/og-organizasyon.jpg",
    imageAlt:
      "Demir Catering düğün, nişan ve fuar organizasyon catering tanıtımı",
    defaultPackage: "ozel",
    serviceName: "Düğün, nişan, fuar ve özel gün organizasyon catering",
    highlights: [
      "Düğün, nişan, söz, doğum günü, fuar ve şirket daveti",
      "Yalnız teslimat da isteyebilirsiniz, kurulum ve servis de",
      "Beylikdüzü, Esenyurt, Hadımköy, Büyükçekmece ve Avcılar",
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
          url: service.ogImage ?? "/assets/og-image.jpg",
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
      images: [service.ogImage ?? "/assets/og-image.jpg"],
    },
  };
}
