"use client";
import { useRef, useState, useEffect } from "react";

const posters = [
  {
    name: "afis-personel",
    title: "Personel yemeği",
    alt: "Personel yemeği afişi: ilk hafta Standart 179 TL + KDV, Premium 209 TL + KDV",
  },
  {
    name: "afis-mevlut",
    title: "Mevlüt menüleri",
    alt: "Mevlüt afişi: tavuklu pilav 169 ve 219 TL, kavurmalı pilav 289 ve 319 TL, KDV dahil",
  },
  {
    name: "afis-organizasyon",
    title: "Düğün, nişan ve fuar",
    alt: "Davet yemekleri afişi: düğün, nişan, doğum günü ve fuar için özel teklif",
  },
];

export default function Gallery() {
  const dialog = useRef(null);
  const [poster, setPoster] = useState(null);
  useEffect(() => {
    if (poster && !dialog.current.open) dialog.current.showModal();
  }, [poster]);
  return (
    <section className="section wrap">
      <div className="section-head">
        <h2>Afişlerimiz</h2>
        <p>Büyütmek için dokunun. İş yerinizde veya WhatsApp’ta paylaşın.</p>
      </div>
      <div className="posters">
        {posters.map((item) => (
          <button
            type="button"
            key={item.name}
            onClick={() => setPoster(item)}
            aria-label={`${item.title} afişini büyüt`}
          >
            <img
              src={`/assets/${item.name}-480.webp`}
              srcSet={`/assets/${item.name}-480.webp 480w, /assets/${item.name}.webp 1080w`}
              sizes="(max-width: 760px) 70vw, 380px"
              alt={item.alt}
              width={1080}
              height={1440}
              loading="lazy"
              decoding="async"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        id="poster-dialog"
        aria-label={poster ? `${poster.title} afişi` : "Afiş"}
        onClose={() => setPoster(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <button type="button" onClick={() => dialog.current.close()}>
          Kapat
        </button>
        {poster && (
          <img
            src={`/assets/${poster.name}.webp`}
            alt={poster.alt}
            width={1080}
            height={1440}
          />
        )}
      </dialog>
    </section>
  );
}
