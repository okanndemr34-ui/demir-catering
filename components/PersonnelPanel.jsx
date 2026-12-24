import PersonnelCard from "./PersonnelCard";

/** compact: bölge sayfalarında kendi örnek hesabı olduğu için ortak örneği göstermez. */
export default function PersonnelPanel({ compact = false }) {
  return (
    <div className="panel">
      <div className="price-grid">
        <PersonnelCard type="standart" />
        <PersonnelCard type="premium" />
      </div>
      {!compact && (
        <div className="savings-example">
          <h3>50 kişilik bir iş yeri ilk hafta ne kazanır?</h3>
          <p>
            Standart pakette günde <b>2.000 TL</b>, Premium pakette günde{" "}
            <b>3.000 TL</b> daha az ödersiniz. Beş iş gününde bu{" "}
            <b>10.000 TL</b> veya <b>15.000 TL</b> eder. Tutarlar KDV hariçtir.
          </p>
        </div>
      )}
      <p className="note">
        Tanışma fiyatı yalnızca ilk hafta geçerlidir. 100 kişinin üzerinde özel
        teklif verilir. Teslimat ve servis kapsamı teklifinizde yazar.
      </p>
    </div>
  );
}
