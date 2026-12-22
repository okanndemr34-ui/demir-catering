"use client";
import { createContext, useContext, useState } from "react";
const QuoteContext = createContext(null);

/** Teklif formu paket/dönem seçim durumunu alt bileşenlere sağlar. */
export function QuoteProvider({ children, initialSelected = "standart" }) {
  const [selected, setSelected] = useState(initialSelected);
  const [period, setPeriod] = useState("intro");
  function choosePackage(key) {
    setSelected(key);
    setPeriod("intro");
    document.getElementById("teklif")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <QuoteContext.Provider
      value={{ selected, setSelected, period, setPeriod, choosePackage }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

/** Sunucu bileşeni içindeki data-select butonlarını teklif formuna bağlar. */
export function PackageSelectArea({ children, className }) {
  const { choosePackage } = useQuote();
  return (
    <div
      className={className}
      onClick={(e) => {
        const button = e.target.closest("[data-select]");
        if (button) choosePackage(button.dataset.select);
      }}
    >
      {children}
    </div>
  );
}

export const useQuote = () => useContext(QuoteContext);
