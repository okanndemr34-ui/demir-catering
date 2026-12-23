/** Bölge sayfalarına özel anlatım, örnek hesap ve teklif hazırlık listesi. */
export default function AreaSection({ local }) {
  return (
    <section className="section area-section">
      <div className="section-head">
        <div>
          <p className="eyebrow">{local.eyebrow}</p>
          <h2>{local.heading}</h2>
        </div>
        <p>{local.lead}</p>
      </div>
      <div className="area-cards">
        {local.cards.map(({ title, text }) => (
          <article key={title} className="area-card">
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="area-details">
        <div className="area-example">
          <h3>{local.exampleTitle}</h3>
          <table className="rate-table">
            <thead>
              <tr>
                <th scope="col">İş yeri</th>
                <th scope="col">İlk hafta</th>
                <th scope="col">Sonrasında</th>
              </tr>
            </thead>
            <tbody>
              {local.examples.map((row) => (
                <tr key={row.label}>
                  <th scope="row">
                    {row.label}, {row.count} kişi
                  </th>
                  <td>{row.intro}</td>
                  <td>{row.regular}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="area-note">{local.exampleNote}</p>
        </div>
        <div className="area-checklist">
          <h3>{local.checklistTitle}</h3>
          <ul className="service-highlights">
            {local.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
