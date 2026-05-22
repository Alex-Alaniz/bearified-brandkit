/* global React, ArrowUpRight */
const PROJECTS = [
  { name: "₿earo", tag: "iOS App · Crypto Payments",
    body: "Instant crypto payments made simple. Gas-free, self-custody, multi-chain.",
    stack: ["React Native", "Expo", "Privy", "Solana", "EVM"], url: "https://bearo.cash" },
  { name: "OpenClaws", tag: "AI Platform · Managed Hosting",
    body: "Deploy your own 24/7 AI assistant with 1000+ integrations.",
    stack: ["Next.js", "Fly.io", "Composio", "Stripe"], url: "https://openclaws.biz" },
  { name: "BearCrawl", tag: "Web Scraping API",
    body: "High-performance web scraping and crawling infrastructure at scale.",
    stack: ["Node.js", "Playwright", "API"], url: "https://bearcrawl.ai" },
  { name: "₿earified Interface", tag: "Design System",
    body: "The canonical design system and component library. Source of truth.",
    stack: ["Next.js 16", "Tailwind 4", "GSAP"] },
  { name: "CTO Node", tag: "Autonomous Agent",
    body: "24/7 autonomous AI CTO running on Mac mini M4 Pro.",
    stack: ["Claude", "OpenClaw", "Tailscale"] },
  { name: "Multi-Chain Infra", tag: "Web3 · Blockchain",
    body: "Gas-sponsored transactions across Ethereum, Base, Polygon, Arbitrum, Optimism, and Solana.",
    stack: ["thirdweb", "Privy", "Solana"] },
];

function ProjectTile({ p, i }) {
  const Wrapper = p.url ? "a" : "div";
  const wp = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Wrapper {...wp} className={"project" + (p.url ? " is-link" : "")}>
      <div className="project-top">
        <span className="eyebrow">No. {String(i + 1).padStart(2, "0")}</span>
        {p.url && <ArrowUpRight size={14} />}
      </div>
      <h3 className="project-name">{p.name}</h3>
      <span className="project-tag">{p.tag}</span>
      <p className="project-body">{p.body}</p>
      <div className="project-stack">
        {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
      </div>
    </Wrapper>
  );
}

function Work() {
  return (
    <section id="work" className="section section-pad">
      <div className="section-head">
        <span className="eyebrow eyebrow-accent">02 / Projects</span>
        <h2 className="section-title">SELECTED WORK</h2>
      </div>
      <div className="work-grid">
        {PROJECTS.map((p, i) => <ProjectTile key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}

window.Work = Work;
