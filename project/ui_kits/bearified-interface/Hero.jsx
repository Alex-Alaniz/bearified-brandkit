/* global React, BitmapChevron, Volume2, VolumeX */
const { useState, useEffect, useRef } = React;

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789₿".split("");

// One SplitFlap tile. On mount + on hover, it flickers through random
// glyphs before settling on its target char. Reproduces the visual
// signature of bearified.co's hero, sans WebAudio clack.
function FlapTile({ char, index, version, speed = 80 }) {
  const [shown, setShown] = useState("");
  const [settled, setSettled] = useState(false);
  const isSpace = char === " ";

  useEffect(() => {
    if (isSpace) { setShown(" "); setSettled(true); return; }
    let flip = 0;
    setSettled(false);
    setShown(CHARSET[Math.floor(Math.random() * CHARSET.length)]);
    const startDelay = setTimeout(() => {
      const id = setInterval(() => {
        const threshold = 8 + index * 3;
        if (flip >= threshold) {
          setShown(char.toUpperCase());
          setSettled(true);
          clearInterval(id);
          return;
        }
        setShown(CHARSET[Math.floor(Math.random() * CHARSET.length)]);
        flip++;
      }, speed);
      return () => clearInterval(id);
    }, index * 120);
    return () => clearTimeout(startDelay);
  }, [char, index, version, speed, isSpace]);

  if (isSpace) return <span className="flap-space" aria-hidden="true" />;

  return (
    <span className={"flap-tile" + (settled ? " is-settled" : "")} aria-hidden="true">
      <span className="flap-half flap-top"><span>{shown}</span></span>
      <span className="flap-mid" />
      <span className="flap-half flap-bot"><span>{shown}</span></span>
    </span>
  );
}

function SplitFlap({ text, speed = 80 }) {
  const [version, setVersion] = useState(0);
  return (
    <div
      className="flap-row"
      role="img"
      aria-label={text}
      onMouseEnter={() => setVersion((v) => v + 1)}
    >
      {text.split("").map((c, i) => (
        <FlapTile key={i} char={c} index={i} version={version} speed={speed} />
      ))}
    </div>
  );
}

function Hero() {
  const [muted, setMuted] = useState(true);

  return (
    <section id="hero" className="section hero">
      {/* Vertical rail */}
      <span className="vrail">₿EARIFIED</span>

      <div className="hero-stack">
        <SplitFlap text="₿EARIFIED" speed={80} />

        <button
          type="button"
          className="hero-mute"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{muted ? "Sound Off" : "Sound On"}</span>
        </button>

        <h2 className="hero-sub">Software Development Agency</h2>

        <p className="hero-body">
          We build verified, battle-tested software that performs.
          Engineering solutions from concept to deployment.
        </p>

        <div className="hero-ctas">
          <a href="#work" className="cta">
            <span>View Projects</span>
            <BitmapChevron className="cta-chev" />
          </a>
          <a href="#org" className="cta">
            <span>Meet The Org</span>
            <BitmapChevron className="cta-chev" />
          </a>
          <a href="#signals" className="cta-ghost">Latest Updates</a>
        </div>
      </div>

      <div className="hero-stamp">₿earified Interface / 2026</div>
    </section>
  );
}

window.Hero = Hero;
