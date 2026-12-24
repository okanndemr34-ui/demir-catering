"use client";
import { useState } from "react";
import Link from "next/link";
import { site } from "../lib/site";
import { PhoneIcon } from "./Icons";

const links = [
  ["/personel-yemegi/", "Personel yemeği"],
  ["/mevlut-yemegi/", "Mevlüt"],
  ["/organizasyon-catering/", "Düğün ve davet"],
  ["/#menuler", "Fiyatlar"],
  ["/#iletisim", "İletişim"],
];

export default function Header({ ctaHref = "#teklif" }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link className="brand" href="/" aria-label="Demir Catering ana sayfa">
        <img
          src="/assets/logo.webp"
          alt=""
          width={192}
          height={192}
          decoding="async"
        />
        <span className="brand-name">
          DEMİR <small>CATERING</small>
        </span>
      </Link>
      <button
        type="button"
        id="nav-toggle"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Kapat" : "Menü"}
      </button>
      <nav
        id="nav"
        aria-label="Ana menü"
        className={open ? "open" : ""}
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        {links.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <a className="header-phone" href={site.phone.href}>
        <PhoneIcon />
        {site.phone.label}
      </a>
      <a className="button header-cta" href={ctaHref}>
        Teklif alın
      </a>
    </header>
  );
}
