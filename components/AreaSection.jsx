/** Bölge sayfalarına özel anlatım, örnek hesap ve teklif hazırlık listesi. */
export default function AreaSection({ local }) {
  return (
    <section className="section wrap">
      <div className="section-head">
        <h2>{local.heading}</h2>
        <p>{local.lead}</p>
      </div>
      <div className="area-cards">
        {local.cards.map(({ title, text }) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="area-details">
        <div>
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
                    {row.label}, {`${row.count}\u00a0kişi`}
                  </th>
                  <td>{row.intro}</td>
                  <td>{row.regular}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{local.exampleNote}</p>
        </div>
        <div>
          <h3>{local.checklistTitle}</h3>
          <ul className="contents">
            {local.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
