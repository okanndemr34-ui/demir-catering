import { site } from "../lib/site";
import { ChatIcon, PhoneIcon } from "./Icons";

export default function QuoteIntro() {
  return (
    <div className="quote-copy">
      <h2>Fiyatınızı şimdi görün.</h2>
      <p>
        Formu doldurun, tahmini tutar altta çıksın. Butona basınca WhatsApp hazır
        mesajla açılır, göndermek size kalır.
      </p>
      <p>
        İş yeri için istiyorsanız vardiya saatini ve haftada kaç gün yemek
        alacağınızı notlara ekleyin.
      </p>
      <div className="contact-lines">
        <a href={site.phone.href}>
          <PhoneIcon /> {site.phone.label}
        </a>
        <a href={site.whatsapp} target="_blank" rel="noopener">
          <ChatIcon /> WhatsApp’tan yazın
        </a>
      </div>
    </div>
  );
}
