import { packages } from "../lib/catalog";

const groups = [
  {
    title: "Tavuklu pilav",
    tone: "paper",
    rows: [
      ["tavuk-tulumba", "Tulumbalı", "2 adet tulumba"],
      ["tavuk-baklava", "Baklavalı", "1 adet baklava"],
    ],
  },
  {
    title: "Kavurmalı pilav",
    tone: "red",
    rows: [
      ["et-tulumba", "Tulumbalı", "2 adet tulumba"],
      ["et-baklava", "Baklavalı", "1 adet baklava"],
    ],
  },
];

export default function MemorialPanel() {
  return (
    <div className="panel">
      <div className="price-grid">
        {groups.map((group) => (
          <article key={group.title} className={`price-card ${group.tone}`}>
            <h3>{group.title}</h3>
            <p className="price-note">
              Kişi başı, KDV dahil. Her menüde su böreği, ayran ve bardak su
              vardır.
            </p>
            <ul className="menu-rows">
              {group.rows.map(([key, name, dessert]) => (
                <li key={key}>
                  <div>
                    <strong>{name}</strong>
                    <span>{dessert}</span>
                  </div>
                  <p className="price">
                    <strong>{packages[key].price}</strong> TL
                  </p>
                  <button
                    type="button"
                    className={`button ${group.tone === "red" ? "on-red" : ""}`}
                    data-select={key}
                    aria-label={`${group.title}, ${name} menü için teklif alın`}
                  >
                    Teklif alın
                  </button>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="note">
        Teslimat ve servis kapsamı teklifinizde ayrıca yazar.
      </p>
    </div>
  );
}
