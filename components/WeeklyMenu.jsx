import Link from "next/link";
import { weeklyMenu } from "../lib/weekly-menu";
import { ArrowIcon } from "./Icons";

/** Ana sayfada kısa, personel yemeği sayfasında tam örnek hafta. */
export default function WeeklyMenu({ full = false }) {
  return (
    <section id="ornek-menu" className="section paper-band">
      <div className="wrap">
        <div className="section-head">
          <h2>Örnek bir hafta</h2>
          <p>
            {full
              ? "Her gün çorba, ana yemek, yardımcı yemek, salata, ekmek ve su. Tatlı ve içecek Premium pakette."
              : "Böyle bir hafta hazırlayabiliriz. Menünüzü kişi sayınıza ve isteğinize göre birlikte kesinleştiririz."}
          </p>
        </div>
        <ol className={`week ${full ? "full" : ""}`}>
          {weeklyMenu.map((d) => (
            <li key={d.day}>
              <h3>{d.day}</h3>
              <strong>{d.main}</strong>
              {full ? (
                <dl>
                  <div>
                    <dt>Çorba</dt>
                    <dd>{d.soup}</dd>
                  </div>
                  <div>
                    <dt>Yardımcı yemek</dt>
                    <dd>{d.side}</dd>
                  </div>
                  <div>
                    <dt>Salata</dt>
                    <dd>{d.salad}</dd>
                  </div>
                  <div>
                    <dt>Tatlı (Premium)</dt>
                    <dd>{d.dessert}</dd>
                  </div>
                </dl>
              ) : (
                <p>
                  {d.soup}, {d.side.toLocaleLowerCase("tr")}
                </p>
              )}
            </li>
          ))}
        </ol>
        {!full && (
          <Link className="more" href="/personel-yemegi/#ornek-menu">
            Bütün haftayı görün <ArrowIcon />
          </Link>
        )}
      </div>
    </section>
  );
}
