const steps = [
  [
    "Bize yazın",
    "Hizmet türünü, tarihi, yeri ve kişi sayısını WhatsApp’tan veya e-postayla gönderin ya da arayın.",
  ],
  [
    "Teklifinizi alın",
    "Menüyü, teslimat saatini, servisi ve fiyatı birlikte netleştiririz.",
  ],
  [
    "Sofra kurulsun",
    "Siz onaylayınca hazırlığı ve teslimat saatini planlarız.",
  ],
];

export default function Process() {
  return (
    <section id="nasil" className="section wrap">
      <div className="section-head">
        <h2>Nasıl çalışır?</h2>
      </div>
      <ol className="process">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span aria-hidden="true">{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
