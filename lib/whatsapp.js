import { contacts } from "./catalog.js";
import { money } from "./pricing.js";

const lines = (list) => list.filter(Boolean).join("\n");

/** WhatsApp ve e-postada aynı görünen teklif bilgileri. */
export function quoteDetails(fields, quote) {
  return [
    `Ad / Firma: ${fields.name}`,
    `Hizmet / Menü: ${quote.name}`,
    `Kişi sayısı: ${fields.people}`,
    fields.days ? `Çalışma düzeni: haftada ${fields.days} gün` : "",
    `Tarih: ${fields.date.split("-").reverse().join(".")}`,
    `Bölge: ${fields.region}`,
    quote.price !== null
      ? `Tahmini menü tutarı: ${money(quote.price * Number(fields.people))} (${quote.tax})`
      : "Fiyat: Özel teklif talebi",
    fields.notes ? `Notlar: ${fields.notes}` : "",
  ];
}

export function buildWhatsAppUrl(fields, quote) {
  const contact = contacts.includes(fields.contact)
    ? fields.contact
    : contacts[0];
  const message = lines([
    "Merhaba Demir Catering, teklif almak istiyorum.",
    ...quoteDetails(fields, quote),
    "Menü, teslimat, servis ve uygunluk detaylarını paylaşabilir misiniz?",
  ]);
  return `https://wa.me/${contact}?text=${encodeURIComponent(message)}`;
}
