import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = { title: "Sayfa bulunamadı | Demir Catering" };

export default function NotFound() {
  return (
    <>
      <Header ctaHref="/#teklif" />
      <main id="icerik" className="section wrap legal">
        <h1>Bu sayfa yok</h1>
        <p>Adres değişmiş olabilir. Aradığınız bilgi ana sayfada.</p>
        <a className="button" href="/">
          Ana sayfaya dön
        </a>
      </main>
      <Footer />
    </>
  );
}
