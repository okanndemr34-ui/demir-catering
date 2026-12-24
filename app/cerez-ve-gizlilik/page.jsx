import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { site } from "../../lib/site";

export const metadata = {
  title: "Çerez ve Gizlilik | Demir Catering",
  description:
    "Demir Catering sitesinde kullanılan ölçüm çerezleri, amaçları, süreleri ve tercihinizi nasıl değiştireceğiniz.",
  alternates: { canonical: "/cerez-ve-gizlilik/" },
};

export default function CookiePage() {
  return (
    <>
      <Header ctaHref="/#teklif" />
      <main id="icerik" className="section wrap legal">
        <nav className="breadcrumb" aria-label="Sayfa yolu">
          <a href="/">Ana sayfa</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Çerez ve gizlilik</span>
        </nav>
        <h1>Çerez ve gizlilik</h1>
        <p>
          Bu metin, demircatering.com adresini ziyaret ettiğinizde hangi
          bilgilerin neden işlendiğini anlatır. Sitenin sahibi ve veri sorumlusu
          Demir Catering’dir (Beylikdüzü, İstanbul).
        </p>

        <h2>Ölçüm yalnızca izninizle başlar</h2>
        <p>
          Siteyi kaç kişinin gezdiğini görmek için Google Analytics kullanırız.
          “Kabul et” demeden bu araç yüklenmez ve çerez bırakmaz. “Reddet”
          derseniz site aynı şekilde çalışır.
        </p>

        <h2>İzin verirseniz ne ölçülür?</h2>
        <ul>
          <li>Hangi sayfaların görüntülendiği ve siteye nereden gelindiği</li>
          <li>Cihaz ve tarayıcı türü ile yaklaşık konum (şehir düzeyinde)</li>
          <li>
            Teklif formunun kullanılması, formda seçilen menü ve gönderme yolu
            (WhatsApp veya e-posta); telefon, WhatsApp ve e-posta bağlantılarına
            dokunulması
          </li>
        </ul>
        <p>
          Forma yazdığınız ad, tarih, bölge, kişi sayısı ve notlar Google
          Analytics’e gönderilmez. Form bu bilgileri sitede de kaydetmez;
          yalnızca sizin göndereceğiniz WhatsApp mesajını veya e-postayı
          hazırlar.
        </p>

        <h2>Bize yazdığınızda</h2>
        <p>
          WhatsApp mesajını veya e-postayı gönderirseniz yazdıklarınız, adınız
          ve numaranız ya da e-posta adresiniz bize ulaşır. Bu bilgileri
          teklifinizi hazırlamak ve size dönmek için kullanırız. E-posta kutumuz
          Google Workspace üzerindedir.
        </p>

        <h2>Kullanılan çerezler</h2>
        <ul>
          <li>
            <strong>_ga ve _ga_ ile başlayan çerez:</strong> Google Analytics’in
            ziyaretleri birbirinden ayırmasını sağlar. İzninizle yerleşir, son
            ziyaretinizden sonra en fazla 13 ay kalır.
          </li>
          <li>
            <strong>dc-cerez-tercihi:</strong> Çerez değil, tarayıcınızda duran
            küçük bir kayıttır. Seçiminizi hatırlar ve bize gönderilmez.
          </li>
        </ul>

        <h2>Bilgiler kiminle paylaşılır?</h2>
        <p>
          Ölçüm verilerini bizim adımıza Google işler ve bu veriler Google’ın
          yurt dışındaki sunucularında tutulabilir. Hukuki dayanak, verdiğiniz
          açık rızadır. Reklam amaçlı izinler kapalıdır.
        </p>

        <h2>Tercihinizi değiştirin</h2>
        <p>
          İzninizi istediğiniz an geri alabilirsiniz. Reddettiğinizde ölçüm
          durur ve Google Analytics çerezleri tarayıcınızdan silinir.
        </p>
        <button type="button" className="button ghost" data-cookie-settings>
          Çerez tercihlerini aç
        </button>

        <h2>Haklarınız</h2>
        <p>
          6698 sayılı Kanun’un 11. maddesi uyarınca verilerinizin işlenip
          işlenmediğini öğrenebilir, düzeltilmesini veya silinmesini
          isteyebilirsiniz. Bunun için bizi{" "}
          <a href="tel:+905342736607">0534 273 66 07</a> numarasından arayabilir
          veya <a href={`mailto:${site.email}`}>{site.email}</a> adresine
          yazabilirsiniz.
        </p>
      </main>
      <Footer />
    </>
  );
}
