import { site } from "./site.js";

const CHOICE_KEY = "dc-cerez-tercihi";
const COOKIE_LIFETIME = 60 * 60 * 24 * 395; // saniye, yaklaşık 13 ay
let active = false;

/** Ziyaretçinin kayıtlı tercihi: "kabul", "ret" ya da henüz seçmediyse null. */
export function readChoice() {
  try {
    const value = window.localStorage.getItem(CHOICE_KEY);
    return value === "kabul" || value === "ret" ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(value) {
  try {
    window.localStorage.setItem(CHOICE_KEY, value);
  } catch {
    // Depolama kapalıysa tercih yalnızca bu sayfa için geçerli olur.
  }
}

/** Google Analytics'i yükler. Yalnızca izin verildikten sonra çağrılır. */
export function startAnalytics(id = site.analyticsId) {
  if (!id || active) return;
  active = true;
  window[`ga-disable-${id}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  // Yalnızca istatistik: reklam izni ve reklam sinyalleri kapalı kalır.
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: COOKIE_LIFETIME,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Ölçümü durdurur ve Analytics çerezlerini siler. */
export function stopAnalytics(id = site.analyticsId) {
  active = false;
  if (!id) return;
  window[`ga-disable-${id}`] = true;
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function choose(value) {
  saveChoice(value);
  if (value === "kabul") startAnalytics();
  else stopAnalytics();
}

/** İzin verilmediyse hiçbir şey göndermez. */
export function trackEvent(name, params = {}) {
  if (!active || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}

/** Telefon, WhatsApp ve e-posta bağlantılarına dokunuşları sayar; numara veya adres gönderilmez. */
export function trackContactClick(event) {
  const link = event.target.closest?.("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (href.startsWith("tel:")) trackEvent("telefon_tiklama");
  else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href))
    trackEvent("whatsapp_tiklama");
  else if (href.startsWith("mailto:")) trackEvent("eposta_tiklama");
}
