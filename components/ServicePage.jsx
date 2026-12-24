import Link from "next/link";
import Header from "./Header";
import AreaSection from "./AreaSection";
import EventPhotos from "./EventPhotos";
import Faq from "./Faq";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import Picture from "./Picture";
import QuoteForm from "./QuoteForm";
import QuoteIntro from "./QuoteIntro";
import WeeklyMenu from "./WeeklyMenu";
import { ArrowIcon, PhoneIcon } from "./Icons";
import { PackageSelectArea, QuoteProvider } from "./QuoteProvider";
import { faq } from "../lib/faq";
import { images } from "../lib/images";
import { serviceList } from "../lib/services";
import { areaPageList } from "../lib/area-pages";
import { buildServiceStructuredData } from "../lib/seo";
import { site } from "../lib/site";

/** Hizmet ve bölge sayfaları için ortak şablon. */
export default function ServicePage({ service, panel }) {
  const schema = buildServiceStructuredData(service);
  const serviceFaqs = [
    ...(service.faqs ?? []),
    ...service.faqIndexes.map((i) => faq[i]).filter(Boolean),
  ];
  const isEvent = service.slug === "organizasyon-catering";
  const isPersonnel = service.slug === "personel-yemegi" || service.area;
  // Bölge sayfaları yalnızca personel yemeği sayfalarıyla karşılıklı bağlanır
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
          <section className={`hero service-hero ${isEvent ? "event" : ""}`}>
            {!isEvent && (
              <div className="hero-media">
                <Picture
                  image={{ ...images[service.photo], alt: service.imageAlt }}
                  sizes="(max-width: 900px) 100vw, 62vw"
                  priority
                />
              </div>
            )}
            <div className="wrap hero-body">
              <div className="hero-copy">
                <nav className="breadcrumb" aria-label="Sayfa yolu">
                  <Link href="/">Ana sayfa</Link>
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
                <h1>
                  {service.h1[0]} <em>{service.h1[1]}</em>
                </h1>
                <p className="lead">{service.intro}</p>
                <ul className="contents">
                  {service.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="actions">
                  <a className="button" href="#teklif">
                    Teklif alın <ArrowIcon />
                  </a>
                  <a className="button ghost" href={site.phone.href}>
                    <PhoneIcon /> {site.phone.label}
                  </a>
                </div>
              </div>
              {isEvent && <EventPhotos priority />}
            </div>
            {!isEvent && <small className="photo-note">Örnek sunum</small>}
          </section>

          {service.local && <AreaSection local={service.local} />}

          {service.slug === "personel-yemegi" && <WeeklyMenu full />}

          <section id="paketler" className="section wrap">
            <div className="section-head">
              <h2>{service.packagesTitle}</h2>
              <p>{service.packagesText}</p>
            </div>
            <PackageSelectArea>{panel}</PackageSelectArea>
          </section>

          <section id="teklif" className="quote">
            <div className="wrap section">
              <QuoteIntro kind={service.photo} />
              <QuoteForm defaultRegion={service.area} />
            </div>
          </section>

          <Faq title={service.faqTitle} items={serviceFaqs} />

          <section className="section wrap">
            <div className="section-head">
              <h2>Diğer hizmetlerimiz</h2>
            </div>
            <div className="other-services">
              {otherServices.map((item) => (
                <Link key={item.slug} href={item.path}>
                  <h3>{item.label}</h3>
                  <p>{item.summary}</p>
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
