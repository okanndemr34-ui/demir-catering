"use client";
import { useState, useEffect } from "react";
import { useQuote } from "./QuoteProvider";
import { calculateQuote, costPlan } from "../lib/pricing";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { buildQuoteEmail } from "../lib/email";
import { trackEvent } from "../lib/analytics";
import { ChatIcon, MailIcon } from "./Icons";
import MailHelp from "./MailHelp";
export default function QuoteForm({ defaultRegion = "" }) {
  const { selected, setSelected, period, setPeriod } = useQuote();
  const [people, setPeople] = useState("20");
  const [days, setDays] = useState("5");
  const [today, setToday] = useState("");
  const [mail, setMail] = useState(null);
  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Istanbul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date()),
    );
  }, []);
  const quote = calculateQuote(selected, Number(people), period);
  const plan = costPlan(selected, Number(people), period, Number(days));
  function submit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    const byMail = e.nativeEvent.submitter?.value === "eposta";
    if (byMail) {
      const message = buildQuoteEmail(fields, quote);
      setMail(message);
      window.location.href = message.href;
    } else {
      setMail(null);
      window.open(
        buildWhatsAppUrl(fields, quote),
        "_blank",
        "noopener,noreferrer",
      );
    }
    // Yalnızca seçilen menünün kodu ve gönderme yolu sayılır; formdaki kişisel bilgiler gönderilmez.
    trackEvent("teklif_formu", {
      menu: selected,
      yol: byMail ? "eposta" : "whatsapp",
    });
  }
  return (
    <form id="quote-form" onSubmit={submit} onChange={() => setMail(null)}>
      <div className="form-grid">
        <label>
          Adınız / Firma adı
          <input
            name="name"
            required
            maxLength="100"
            placeholder="Adınız veya işletmeniz"
            autoComplete="name"
          />
        </label>
        <label>
          Hizmet / Menü
          <select
            name="package"
            id="package"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="standart">Personel · Standart</option>
            <option value="premium">Personel · Premium</option>
            <option value="tavuk-tulumba">Mevlüt · Tavuklu / Tulumba</option>
            <option value="tavuk-baklava">Mevlüt · Tavuklu / Baklava</option>
            <option value="et-tulumba">Mevlüt · Kavurmalı / Tulumba</option>
            <option value="et-baklava">Mevlüt · Kavurmalı / Baklava</option>
            <option value="ozel">Özel gün / Organizasyon</option>
          </select>
        </label>
        <label className="full" id="period-field" hidden={!quote.staff}>
          Personel yemeği fiyat dönemi
          <select
            id="period"
            name="period"
            value={period}
            disabled={!quote.staff}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option value="intro">İlk hafta · Tanışma fırsatı</option>
            <option value="regular">İlk haftadan sonra · Normal tarife</option>
          </select>
        </label>
        <label>
          Kişi sayısı
          <input
            id="people"
            name="people"
            type="number"
            min="1"
            max="100000"
            step="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            required
            inputMode="numeric"
          />
        </label>
        <label>
          Tarih
          <input id="date" name="date" min={today} type="date" required />
        </label>
        <label hidden={!quote.staff}>
          Haftada kaç gün?
          <select
            id="days"
            name="days"
            value={days}
            disabled={!quote.staff}
            onChange={(e) => setDays(e.target.value)}
          >
            <option value="5">5 gün</option>
            <option value="6">6 gün</option>
          </select>
        </label>
        <label className={quote.staff ? "" : "full"}>
          Hizmet bölgesi
          <select name="region" required defaultValue={defaultRegion}>
            <option value="">Bölgenizi seçin</option>
            <option>Beylikdüzü</option>
            <option>Hadımköy</option>
            <option>Esenyurt</option>
            <option>Büyükçekmece</option>
            <option>Avcılar</option>
            <option>Diğer — uygunluk için görüşelim</option>
          </select>
        </label>
        <label className="full">
          Ek notlar <span>(isteğe bağlı)</span>
          <textarea
            name="notes"
            rows="3"
            maxLength="1500"
            placeholder="Menü tercihi, vardiya, hizmet günü, servis ihtiyacı veya alerjen bilgisi..."
          ></textarea>
        </label>
      </div>
      <div className="estimate">
        <span>Tahmini menü tutarı</span>
        <output id="total" aria-live="polite">
          {quote.totalLabel}
        </output>
        <p id="tax-note">{quote.detail}</p>
        <p id="saving-note" className="saving-note" aria-live="polite">
          {quote.savingsLabel}
        </p>
        {plan && (
          <dl className="cost-plan">
            <div>
              <dt>
                {period === "intro" ? "İlk hafta" : "Haftalık"}, {days} gün
              </dt>
              <dd>{plan.week}</dd>
            </div>
            <div>
              <dt>Aylık, {plan.monthDays} iş günü, normal tarife</dt>
              <dd>{plan.month}</dd>
            </div>
          </dl>
        )}
      </div>
      <p className="form-note">
        Bu hesaplama kesin teklif veya rezervasyon değildir. Teslimat, servis ve
        varsa ek talepler ayrıca netleştirilir.
      </p>
      <div className="send-options">
        <button type="submit" value="whatsapp" className="button full">
          <ChatIcon /> WhatsApp’tan teklif isteyin
        </button>
        <button type="submit" value="eposta" className="button outline full">
          <MailIcon /> E-postayla teklif isteyin
        </button>
      </div>
      {mail && <MailHelp mail={mail} />}
      <p className="privacy-note">
        WhatsApp veya e-postanız hazır metinle açılır, kontrol edip siz
        gönderirsiniz. Bu form bilgilerinizi sitede kaydetmez.
      </p>
    </form>
  );
}
