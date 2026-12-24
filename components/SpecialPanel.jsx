import EventPhotos from "./EventPhotos";

const steps = [
  ["Tarih ve yer", "Davetin günü, saati ve adresi"],
  ["Kişi sayısı", "Yaklaşık sayı yeterli, sonra netleşir"],
  ["Menü", "İstediğiniz yemekler, tatlı ve içecekler"],
  ["Servis", "Yalnız teslimat mı, kurulum ve servis de mi"],
];

export default function SpecialPanel({ photos = true }) {
  return (
    <div className={`panel custom-event ${photos ? "" : "solo"}`}>
      {photos && <EventPhotos />}
      <div>
        {photos && (
          <>
            <h3>Fiyatı davetinize göre çıkarıyoruz.</h3>
            <p>
              Düğün, nişan, söz, doğum günü, fuar veya şirket yemeği. Şu dört
              bilgiyi yazın, size özel teklif hazırlayalım.
            </p>
          </>
        )}
        <dl className="needs">
          {steps.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className="button"
          data-package="ozel"
          data-select="ozel"
        >
          Davetim için teklif alın
        </button>
      </div>
    </div>
  );
}
