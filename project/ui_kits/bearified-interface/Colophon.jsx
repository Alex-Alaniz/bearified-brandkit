/* global React */
const COLS = [
  { h: "Services",  items: ["Web Development", "Mobile Apps", "AI Platforms", "API Design"] },
  { h: "Stack",     items: ["Next.js", "React Native", "Node.js", "Fly.io"] },
  { h: "Expertise", items: ["AI Agents", "Web3 / Blockchain", "Cloud Infrastructure"] },
  { h: "Location",  items: ["Remote-First", "Worldwide"] },
  { h: "Contact",   items: [
      { l: "Email",      href: "mailto:alex@bearified.co" },
      { l: "Twitter/X",  href: "https://x.com/BearifiedCo" },
      { l: "GitHub",     href: "https://github.com/Alex-Alaniz" },
      { l: "Our Org ↗",  href: "#org", accent: true },
    ] },
  { h: "Status",    items: ["Available", "2026"] },
];

function Colophon() {
  return (
    <section id="colophon" className="section section-pad section-border-top">
      <div className="section-head">
        <span className="eyebrow eyebrow-accent">04 / Contact</span>
        <h2 className="section-title">GET IN TOUCH</h2>
      </div>

      <div className="colophon-grid">
        {COLS.map((c) => (
          <div key={c.h} className="colophon-col">
            <h4 className="colophon-h">{c.h}</h4>
            <ul>
              {c.items.map((it) => {
                if (typeof it === "string") {
                  return <li key={it} className="colophon-item">{it}</li>;
                }
                return (
                  <li key={it.l}>
                    <a
                      href={it.href}
                      target={it.href?.startsWith("http") ? "_blank" : undefined}
                      rel={it.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={"colophon-link" + (it.accent ? " is-accent" : "")}
                    >
                      {it.l}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="colophon-foot">
        <p>© 2026 ₿earified. All rights reserved.</p>
        <p>Verified builds. Battle-tested code.</p>
      </div>
    </section>
  );
}

window.Colophon = Colophon;
