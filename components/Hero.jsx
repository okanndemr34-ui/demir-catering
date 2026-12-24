import Picture from "./Picture";
import { ArrowIcon, PhoneIcon } from "./Icons";
import { images } from "../lib/images";
import { packages } from "../lib/catalog";
import { site } from "../lib/site";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-media">
        <Picture
          image={images.personel}
          sizes="(max-width: 900px) 100vw, 62vw"
          priority
        />
      </div>
      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1>
            <span className="kicker">
              Demir Catering: Beylikdüzü personel yemeği
            </span>
            Ekibiniz <em>iyi yesin.</em>
          </h1>
          <p className="lead">
            Fabrika, atölye ve ofisinize her gün çorbası, ana yemeği ve yardımcı
            yemeğiyle tam bir öğün. Mevlüt, düğün ve fuar yemeklerinizi de biz
            hazırlayalım.
          </p>
          <div className="actions">
            <a className="button" href="#teklif">
              Teklif alın <ArrowIcon />
            </a>
            <a className="button ghost" href={site.phone.href}>
              <PhoneIcon /> {site.phone.label}
            </a>
          </div>
        </div>
        <div className="hero-prices">
          <p>İlk hafta tanışma fiyatı, kişi başı</p>
          <a href="#menuler" className="chip-price paper">
            <span>Standart</span>
            <strong>{packages.standart.price}</strong>
            <small>TL + KDV</small>
          </a>
          <a href="#menuler" className="chip-price red">
            <span>Premium</span>
            <strong>{packages.premium.price}</strong>
            <small>TL + KDV</small>
          </a>
        </div>
      </div>
      <small className="photo-note">Örnek sunum</small>
    </section>
  );
}
