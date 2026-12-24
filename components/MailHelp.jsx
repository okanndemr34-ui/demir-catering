"use client";
import { useState } from "react";
import { site } from "../lib/site";

/** E-posta programı açılmayan ziyaretçi için adres, Gmail bağlantısı ve kopyalama. */
export default function MailHelp({ mail }) {
  const [copied, setCopied] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${mail.subject}\n\n${mail.body}`);
      setCopied("Metin kopyalandı.");
    } catch {
      setCopied(
        "Kopyalanamadı. Bilgilerinizi e-postanıza elle yazabilirsiniz.",
      );
    }
  }
  return (
    <div className="mail-help" role="status">
      <p>
        E-postanız hazır metinle açıldıysa kontrol edip gönderin. Açılmadıysa
        aşağıdan devam edin. Adresimiz:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <div>
        <a
          className="button outline"
          href={mail.gmail}
          target="_blank"
          rel="noopener noreferrer"
        >
          Gmail’de açın
        </a>
        <button type="button" className="button outline" onClick={copy}>
          Metni kopyalayın
        </button>
      </div>
      {copied && <p>{copied}</p>}
    </div>
  );
}
