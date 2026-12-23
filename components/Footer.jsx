import Link from "next/link";
import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <>
      <footer id="iletisim">
        <div className="footer-top">
          <div>
            <p className="eyebrow">BİR TELEFON KADAR YAKINIZ</p>
            <h2>
              Güzel sofralarda
              <br />
              buluşalım.
            </h2>
          </div>
          <div>
            <a className="footer-phone" href="tel:+905342736607">
              0534 273 66 07 →
            </a>
            <a
              className="text-link"
              href="https://wa.me/905342736607"
              target="_blank"
              rel="noopener"
            >
              WhatsApp üzerinden bize yazın →
            </a>
          </div>
        </div>
        <nav className="footer-links" aria-label="Hizmet sayfaları">
          <Link href="/">Ana Sayfa</Link>
          {[...serviceList, ...areaPageList].map((service) => (
            <Link key={service.slug} href={service.path}>
              {service.label}
            </Link>
          ))}
        </nav>
        <div className="footer-bottom">
          <span>
            © <span>{new Date().getFullYear()}</span> Demir Catering
          </span>
          <span>Beylikdüzü · Hadımköy · Esenyurt · Büyükçekmece · Avcılar</span>
          {site.analyticsId && (
            <span className="cookie-links">
              <Link href="/cerez-ve-gizlilik/">Çerez ve gizlilik</Link>
              <button type="button" data-cookie-settings>
                Çerez tercihleri
              </button>
            </span>
          )}
          <a href="#">Başa dön ↑</a>
        </div>
      </footer>
    </>
  );
}
