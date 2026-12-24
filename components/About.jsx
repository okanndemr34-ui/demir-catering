import { site } from "../lib/site";

/** Firmayı tanıtan bölüm. Aynı adı taşıyan işletmelerden ayırt edilmesini sağlar. */
export default function About() {
  return (
    <section id="hakkimizda" className="section wrap about">
      <div>
        <h2>
          Demir <span lang="en">Catering</span> hakkında
        </h2>
        <p className="lead">
          Demir Catering, Beylikdüzü’nde bir toplu yemek firmasıdır. İş
          yerlerine günlük personel yemeği; mevlüt, düğün, nişan ve fuarlara
          davet yemeği hazırlar.
        </p>
        <p>
          Fiyatlarımız bu sitede açık yazar ve kişi sayısına göre değişir. Resmî
          sitemiz demircatering.com, Instagram hesabımız{" "}
          <a href={site.instagram.href} target="_blank" rel="noopener">
            {site.instagram.label}
          </a>
          , telefon ve WhatsApp numaramız{" "}
          <a href={site.phone.href}>{site.phone.label}</a>.
        </p>
      </div>
      <div>
        <h3>Hizmet verdiğimiz bölgeler</h3>
        <ul className="regions">
          <li>
            <a href="/personel-yemegi/">Beylikdüzü</a> ve{" "}
            <a href="/beylikduzu-osb-personel-yemegi/">Beylikdüzü OSB</a>
          </li>
          <li>
            <a href="/esenyurt-personel-yemegi/">Esenyurt</a>
          </li>
          <li>
            <a href="/hadimkoy-personel-yemegi/">Hadımköy</a>
          </li>
          <li>
            <a href="/buyukcekmece-personel-yemegi/">Büyükçekmece</a>
          </li>
          <li>
            <a href="/avcilar-personel-yemegi/">Avcılar</a>
          </li>
        </ul>
        <p>Başka bir yerdeyseniz tarih ve kişi sayınızla sorun.</p>
      </div>
    </section>
  );
}
