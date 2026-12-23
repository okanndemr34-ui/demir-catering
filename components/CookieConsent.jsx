"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  choose,
  readChoice,
  startAnalytics,
  trackContactClick,
} from "../lib/analytics";
import { site } from "../lib/site";

/** Çerez izni bandı. İzin verilmeden ölçüm kodu yüklenmez. */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!site.analyticsId) return;
    const choice = readChoice();
    if (choice === "kabul") startAnalytics();
    setOpen(choice === null);
    function onClick(event) {
      if (event.target.closest?.("[data-cookie-settings]")) setOpen(true);
      trackContactClick(event);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!open) return null;

  function decide(value) {
    choose(value);
    setOpen(false);
  }

  return (
    <section className="cookie-banner" aria-label="Çerez tercihi">
      <p>
        Sitemizi kaç kişinin gezdiğini ve hangi butonların kullanıldığını görmek
        için Google Analytics çerezleri kullanmak istiyoruz. Reddederseniz site
        aynı şekilde çalışır. <Link href="/cerez-ve-gizlilik/">Ayrıntılar</Link>
      </p>
      <div>
        <button type="button" onClick={() => decide("ret")}>
          Reddet
        </button>
        <button type="button" onClick={() => decide("kabul")}>
          Kabul et
        </button>
      </div>
    </section>
  );
}
