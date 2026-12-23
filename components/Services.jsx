import Link from "next/link";
export default function Services() {
  return (
    <>
      <section id="hizmetler" className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">01 / HİZMETLERİMİZ</p>
            <h2>
              Her buluşmaya özel
              <br />
              catering sofrası.
            </h2>
          </div>
          <p>
            Günlük yemek ihtiyaçlarından hayatınızdaki özel anlara, ihtiyacınıza
            uygun catering hizmeti.
          </p>
        </div>
        <div className="services">
          <Link href="/personel-yemegi/" className="service">
            <div className="service-photo staff">
              <img
                src="/assets/personel-sunum.webp"
                alt="Üç gözlü kapta tavuk sote, pilav ve salata; örnek personel yemeği sunumu"
                loading="lazy"
                width={1280}
                height={853}
                decoding="async"
              />
              <small>Örnek sunum</small>
            </div>
            <div className="service-title">
              <span>01</span>
              <h3>Personel yemeği</h3>
              <b>→</b>
            </div>
            <p>
              Fabrika, atölye ve ofisler için günlük yemek. Kişi sayınıza ve
              vardiyanıza göre planlama.
            </p>
          </Link>
          <Link href="/mevlut-yemegi/" className="service">
            <div className="service-photo memorial">
              <img
                src="/assets/mevlut-sunum.webp"
                alt="Üç gözlü kapta tavuklu pilav, su böreği ve tulumba; örnek mevlüt yemeği sunumu"
                loading="lazy"
                width={1280}
                height={853}
                decoding="async"
              />
              <small>Örnek sunum</small>
            </div>
            <div className="service-title">
              <span>02</span>
              <h3>Mevlüt yemeği</h3>
              <b>→</b>
            </div>
            <p>
              Tavuklu veya kavurmalı pilav menüleriyle misafirlerinize özenli
              bir ikram.
            </p>
          </Link>
          <Link href="/organizasyon-catering/" className="service">
            <div className="service-photo event">
              <img
                src="/assets/organizasyon-afis.webp"
                alt="Düğün, nişan, fuar ve özel gün davet organizasyonu catering hizmeti"
                loading="lazy"
                width={1280}
                height={853}
                decoding="async"
              />
            </div>
            <div className="service-title">
              <span>03</span>
              <h3>Özel gün &amp; davet</h3>
              <b>→</b>
            </div>
            <p>
              Düğün, nişan, söz, doğum günü, fuar ve kurumsal buluşmalarınıza
              özel menüler.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
