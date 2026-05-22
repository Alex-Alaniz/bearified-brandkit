/* global React */
const SIGNALS = [
  { date: "2026.03.05", title: "OpenClaws Live",
    note: "Managed AI assistants with 1000+ integrations, powered by the open-source OpenClaw project." },
  { date: "2026.03.04", title: "Clawtributor",
    note: "Merged security contribution to OpenClaw — gateway network exposure check." },
  { date: "2026.03.03", title: "BearCrawl",
    note: "BearCrawl web scraping API enters development. High-performance data extraction at scale." },
  { date: "2026.02.06", title: "CTO Node", link: "#org",
    note: "Autonomous AI CTO deployed on Mac mini M4 Pro. 24/7 engineering operations." },
  { date: "2026.01.22", title: "Interface Launch",
    note: "₿earified Interface goes live. Built with Next.js, Tailwind 4, and GSAP." },
];

function SignalCard({ signal, index }) {
  const Wrapper = signal.link ? "a" : "article";
  const props = signal.link ? { href: signal.link } : {};
  return (
    <Wrapper {...props} className={"signal" + (signal.link ? " is-link" : "")}>
      <div className="signal-torn" />
      <div className="signal-top">
        <span>No. {String(index + 1).padStart(2, "0")}</span>
        <time>{signal.date}</time>
      </div>
      <h3 className="signal-title">{signal.title}</h3>
      <div className="signal-rule" />
      <p className="signal-note">{signal.note}</p>
      {signal.link && <span className="signal-arrow" aria-hidden="true">↗</span>}
      <div className="signal-fold" />
    </Wrapper>
  );
}

function Signals() {
  return (
    <section id="signals" className="section section-pad">
      <div className="section-head">
        <span className="eyebrow eyebrow-accent">01 / Updates</span>
        <h2 className="section-title">LATEST NEWS</h2>
      </div>
      <div className="signals-scroll">
        {SIGNALS.map((s, i) => <SignalCard key={i} signal={s} index={i} />)}
      </div>
    </section>
  );
}

window.Signals = Signals;
