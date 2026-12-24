import Link from "next/link";
import Picture from "./Picture";
import { ArrowIcon } from "./Icons";
import { images } from "../lib/images";

const items = [
  {
    href: "/personel-yemegi/",
    image: images.personel,
    title: "Personel yemeği",
    text: "Fabrika, atölye ve ofisler için iş günlerinizde her gün. Kişi sayınıza ve vardiya saatinize göre planlanır, kişi başı fiyat baştan bellidir.",
    link: "Personel yemeğini inceleyin",
    note: "Örnek sunum",
  },
  {
    href: "/mevlut-yemegi/",
    image: images.mevlut,
    title: "Mevlüt yemeği",
    text: "Tavuklu veya kavurmalı pilav, su böreği, tatlı, ayran ve su. Kişi başı 169 TL’den başlar, KDV dahildir.",
    link: "Mevlüt menülerine bakın",
    note: "Örnek sunum",
  },
  {
    href: "/organizasyon-catering/",
    image: images.fuar,
    title: "Düğün, nişan ve fuar",
    text: "Tarihi, yeri ve kişi sayısını söyleyin. Menüyü birlikte seçelim, davetinize özel fiyat verelim.",
    link: "Davet yemeklerini görün",
    note: "Temsili görsel",
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="section wrap">
      <div className="section-head">
        <h2>Hangi sofrayı kuralım?</h2>
        <p>
          Beylikdüzü, Esenyurt, Hadımköy, Büyükçekmece ve Avcılar’da üç işi
          yapıyoruz.
        </p>
      </div>
      <div className="services">
        {items.map((item) => (
          <article key={item.href} className="service">
            <div className="service-photo">
              <Picture
                image={item.image}
                sizes="(max-width: 760px) 92vw, (max-width: 1240px) 45vw, 600px"
              />
              <small>{item.note}</small>
            </div>
            <div className="service-text">
              <h3>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p>{item.text}</p>
              <span className="more" aria-hidden="true">
                {item.link} <ArrowIcon />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
