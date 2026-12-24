import { packages } from "../lib/catalog";

const ranges = ["1–20 kişi", "21–50 kişi", "51–100 kişi"];
const contents = {
  standart: ["Çorba", "Ana yemek", "Yardımcı yemek", "Salata", "Ekmek ve su"],
  premium: ["Standart paketteki her şey", "Tatlı", "İçecek"],
};

export default function PersonnelCard({ type }) {
  const menu = packages[type];
  const premium = type === "premium";
  const savings = menu.regular.map((price) => price - menu.price);
  return (
    <article className={`price-card ${premium ? "red" : "paper"}`}>
      <h3>{premium ? "Premium" : "Standart"}</h3>
      <p className="price">
        <strong>{menu.price}</strong> TL + KDV
      </p>
      <p className="price-note">
        İlk hafta, kişi başı. Normal fiyata göre {Math.min(...savings)}–
        {Math.max(...savings)} TL avantajlı.
      </p>
      <ul className="contents">
        {contents[type].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <table className="rate-table">
        <caption>İlk haftadan sonra kişi başı</caption>
        <tbody>
          {menu.regular.map((price, i) => (
            <tr key={ranges[i]}>
              <th scope="row">{ranges[i]}</th>
              <td>{price} TL + KDV</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        className={`button ${premium ? "on-red" : ""}`}
        data-package={type}
        data-select={type}
      >
        {premium ? "Premium" : "Standart"} için teklif alın
      </button>
    </article>
  );
}
