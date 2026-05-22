/* global React */
const PRINCIPLES = [
  { n: "01", lead: "VERIFIED",    rest: " QUALITY",
    note: "Every line of code is tested and verified. We ship software that works.", side: "left",  hl: "start" },
  { n: "02", lead: "SCALABLE",    rest: " ARCHITECTURE",
    note: "Build foundations that grow. Engineering systems designed for the future.", side: "right", hl: "start" },
  { n: "03", lead: "TRANSPARENT ", rest: "PROCESS",
    note: "Clear communication at every stage. You know exactly where your project stands.", side: "left",  hl: "end" },
  { n: "04", lead: "DELIVER ",    rest: "RESULTS",
    note: "On time, on budget, exceeding expectations. Performance is non-negotiable.", side: "right", hl: "end" },
];

function Principles() {
  return (
    <section id="principles" className="section section-pad">
      <div className="section-head">
        <span className="eyebrow eyebrow-accent">03 / Process</span>
        <h2 className="section-title">OUR APPROACH</h2>
      </div>

      <div className="principles">
        {PRINCIPLES.map((p) => {
          const start = p.lead.split(" ")[0];
          const Highlight = ({ text }) => (
            <span className="hl"><span>{text}</span></span>
          );
          return (
            <article key={p.n} className={"principle is-" + p.side}>
              <span className="eyebrow principle-num">{p.n} / {start}</span>
              <h3 className="principle-title">
                {p.hl === "start"
                  ? <><Highlight text={p.lead.trim()} />{p.rest}</>
                  : <>{p.lead}<Highlight text={p.rest.trim()} /></>}
              </h3>
              <p className="principle-note">{p.note}</p>
              <div className="principle-rule" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

window.Principles = Principles;
