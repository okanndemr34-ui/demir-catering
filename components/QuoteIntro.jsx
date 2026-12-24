import { site } from "../lib/site";
import { ChatIcon, MailIcon, PhoneIcon } from "./Icons";

const copy = {
  personel: {
    title: "Fiyatınızı şimdi görün.",
    note: "İş yeri için istiyorsanız vardiya saatini ve haftada kaç gün yemek alacağınızı notlara ekleyin.",
  },
  mevlut: {
    title: "Fiyatınızı şimdi görün.",
    note: "Sofranın kurulacağı saati ve adresi notlara ekleyin, teslimatı ona göre konuşalım.",
  },
  fuar: {
    title: "Davetinizi anlatın.",
    text: "Formu doldurun, WhatsApp’ı veya e-postayı seçin. Mesajınız hazır açılır, göndermek size kalır.",
    note: "Aklınızdaki yemekleri ve servis isteyip istemediğinizi notlara yazın. Teklifinizi buna göre hazırlarız.",
  },
};

export default function QuoteIntro({ kind = "personel" }) {
  const { title, text, note } = copy[kind];
  return (
    <div className="quote-copy">
      <h2>{title}</h2>
      <p>
        {text ??
          "Formu doldurun, tahmini tutar altta çıksın. WhatsApp’ı veya e-postayı seçin; mesajınız hazır açılır, göndermek size kalır."}
      </p>
      <p>{note}</p>
      <div className="contact-lines">
        <a href={site.phone.href}>
          <PhoneIcon /> {site.phone.label}
        </a>
        <a href={site.whatsapp} target="_blank" rel="noopener">
          <ChatIcon /> WhatsApp’tan yazın
        </a>
        <a href={`mailto:${site.email}`} className="mail-line">
          <MailIcon /> {site.email}
        </a>
      </div>
    </div>
  );
}
