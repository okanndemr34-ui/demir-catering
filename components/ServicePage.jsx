import Link from "next/link";
import { preload } from "react-dom";
import Header from "./Header";
import Regions from "./Regions";
import AreaSection from "./AreaSection";
import QuoteIntro from "./QuoteIntro";
import QuoteForm from "./QuoteForm";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import { PackageSelectArea, QuoteProvider } from "./QuoteProvider";
import { faq } from "../lib/faq";
import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
import { buildServiceStructuredData } from "../lib/seo";

/** Hizmet ve bölge landing sayfaları için ortak statik sayfa şablonu. */
export default function ServicePage({ service, panel }) {
  preload(service.image, { as: "image", fetchPriority: "high" });
  const schema = buildServiceStructuredData(service);
  const serviceFaqs = [
    ...(service.faqs ?? []),
    ...service.faqIndexes.map((i) => faq[i]).filter(Boolean),
  ];
  // Bölge sayfaları yalnızca personel yemeği sayfalarıyla karşılıklı bağlanır
  const isPersonnel = service.slug === "personel-yemegi" || service.area;
  const otherServices = [
    ...(isPersonnel ? areaPageList : []),
    ...serviceList,
  ].filter((item) => item.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip" href="#icerik">
        İçeriğe geç
      </a>
      <Header />
      <QuoteProvider initialSelected={service.defaultPackage}>
        <main id="icerik">
          {/* Hizmet tanıtım ve odak anahtar kelime bölümü */}
          <section className="section service-hero">
            <div>
              <nav className="breadcrumb" aria-label="Sayfa yolu">
                <Link href="/">Ana Sayfa</Link>
                <span aria-hidden="true">/</span>
                {service.parent && (
                  <>
                    <Link href={service.parent.path}>
                      {service.parent.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
                <span aria-current="page">{service.label}</span>
              </nav>
              <p className="eyebrow">{service.eyebrow}</p>
              <h1>{service.h1}</h1>
              <p className="intro">{service.intro}</p>
              <ul className="service-highlights">
                {service.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="actions">
                <a className="button" href="#teklif">
                  WhatsApp teklif alın <span>→</span>
                </a>
                <a className="text-link" href="#paketler">
                  Menü ve fiyatları inceleyin →
                </a>
              </div>
            </div>
            <div className="service-hero-media">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1280}
                height={853}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </section>

          <Regions />

          {service.local && <AreaSection local={service.local} />}

          {/* İlgili hizmetin mevcut fiyat / menü paneli */}
          <section id="paketler" className="section menu-section">
            <div className="section-head">
              <div>
                <p className="eyebrow">MENÜLER &amp; FİYATLAR</p>
                <h2>
                  {service.packagesTitle ?? `${service.label} paketleri.`}
                </h2>
              </div>
              <p>
                Paket seçin, kişi sayınıza göre tahmini tutarı aşağıda anında
                hesaplayıp WhatsApp’tan teklif isteyin.
              </p>
            </div>
            <PackageSelectArea>{panel}</PackageSelectArea>
          </section>

          <section id="teklif" className="section quote">
            <QuoteIntro />
            <QuoteForm defaultRegion={service.area} />
          </section>

          {/* Hizmete ilgili sık sorulan sorular */}
          <section className="section faq">
            <div>
              <p className="eyebrow">MERAK EDİLENLER</p>
              <h2>
                {service.label} hakkında
                <br />
                sık sorulanlar.
              </h2>
            </div>
            <div>
              {serviceFaqs.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Diğer hizmet sayfalarına iç bağlantılar */}
          <section className="section other-services">
            <p className="eyebrow">DİĞER CATERING HİZMETLERİMİZ</p>
            <div className="other-services-grid">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={item.path}
                  className="other-service-card"
                >
                  <h3>{item.label}</h3>
                  <p>{item.intro}</p>
                  <span>İncele →</span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </QuoteProvider>
      <Footer />
      <MobileBar />
    </>
  );
}
