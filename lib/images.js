/** Görsellerin tek listesi: dosya, gerçek boyut, ekran genişliğine göre kopyalar. */
const tray = (name) => ({
  src: `/assets/${name}.webp`,
  srcSet: `/assets/${name}-480.webp 480w, /assets/${name}-800.webp 800w, /assets/${name}.webp 1280w`,
  width: 1280,
  height: 853,
});
const event = (name) => ({
  src: `/assets/${name}.webp`,
  srcSet: `/assets/${name}-400.webp 400w, /assets/${name}-640.webp 640w, /assets/${name}.webp 1080w`,
  width: 1080,
  height: 720,
});

export const images = {
  personel: {
    ...tray("personel-sunum"),
    alt: "Üç gözlü kapta tavuk sote, şehriyeli pilav ve salata: personel yemeği örnek sunumu",
  },
  mevlut: {
    ...tray("mevlut-sunum"),
    alt: "Üç gözlü kapta tavuklu pilav, su böreği ve tulumba, yanında ayran ve su: mevlüt menüsü örnek sunumu",
  },
  dugun: {
    ...event("davet-dugun"),
    alt: "Çiçekli düğün masası ve hazır tabaklar, temsili görsel",
  },
  nisan: {
    ...event("davet-nisan"),
    alt: "Çiçekli tak ve iki koltukla hazırlanmış nişan alanı, temsili görsel",
  },
  fuar: {
    ...event("davet-fuar"),
    alt: "Fuar alanında sıcak yemek büfesi, temsili görsel",
  },
};

export const eventPhotos = [
  ["fuar", "Fuar ve kurumsal"],
  ["dugun", "Düğün"],
  ["nisan", "Nişan ve söz"],
];
