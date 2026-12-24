import { quoteDetails } from "./whatsapp.js";
import { site } from "./site.js";

/** Teklif formundan, ziyaretçinin kendi e-postasında açılacak hazır metni üretir. */
export function buildQuoteEmail(fields, quote) {
  const name = fields.name.replace(/\s+/g, " ").trim();
  const subject = `Teklif talebi: ${name}, ${fields.people} kişi`;
  const body = [
    "Merhaba Demir Catering,",
    "",
    "Aşağıdaki bilgilerle teklif almak istiyorum.",
    "",
    ...quoteDetails(fields, quote).filter(Boolean),
    "",
    "Menü, teslimat, servis ve uygunluk detaylarını bu adrese yazabilir misiniz?",
  ].join("\n");
  // E-posta bağlantılarında satır sonu CRLF olmalıdır (RFC 6068).
  const encoded = encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
  return {
    subject,
    body,
    href: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encoded}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
