import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <footer id="iletisim" className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="/assets/logo.webp"
              alt="Demir Catering logosu"
              width={192}
              height={192}
              loading="lazy"
              decoding="async"
            />
            <p>
              Beylikdüzü, Esenyurt, Hadımköy, Büyükçekmece ve Avcılar’da
              personel, mevlüt ve davet yemeği.
            </p>
          </div>
          <nav aria-label="Hizmet sayfaları">
            <h2>Hizmetler</h2>
            {serviceList.map((s) => (
              <a key={s.slug} href={s.path}>
                {s.label}
              </a>
            ))}
            {areaPageList.map((s) => (
              <a key={s.slug} href={s.path}>
                {s.label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>Bize ulaşın</h2>
            <a className="footer-phone" href={site.phone.href}>
              {site.phone.label}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener">
              WhatsApp’tan yazın
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram.href} target="_blank" rel="noopener">
              Instagram: {site.instagram.label}
            </a>
            <a href={site.review} target="_blank" rel="noopener">
              Müşterimizseniz Google’da yorum yazın
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Demir Catering</span>
          {site.analyticsId && (
            <span className="cookie-links">
              <a href="/cerez-ve-gizlilik/">Çerez ve gizlilik</a>
              <button type="button" data-cookie-settings>
                Çerez tercihleri
              </button>
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
