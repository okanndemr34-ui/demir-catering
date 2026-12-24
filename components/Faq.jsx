import { faq } from "../lib/faq";

export default function Faq({ title = "Sık sorulanlar", items = faq }) {
  return (
    <section className="section wrap faq">
      <h2>{title}</h2>
      <div>
        {items.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
