/* global React */
const { useEffect } = React;

function Backgrounds() {
  // Mount once: drop the fixed overlays into <body> so they cover the
  // whole viewport, not just the component subtree.
  useEffect(() => {
    if (document.getElementById("bearified-bg-root")) return;
    const root = document.createElement("div");
    root.id = "bearified-bg-root";
    root.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:0;";
    root.innerHTML = `
      <div class="bearified-grid" style="
        position:absolute;inset:0;opacity:0.30;
        background-image:
          linear-gradient(to right, oklch(0.20 0 0) 1px, transparent 1px),
          linear-gradient(to bottom, oklch(0.20 0 0) 1px, transparent 1px);
        background-size: 60px 60px;
      "></div>
      <div class="bearified-blueprint" style="
        position:absolute;inset:0;
        background:url('../../assets/blueprint-master-dark.png') center/cover no-repeat;
        opacity:0.10;filter:blur(1.5px);
      "></div>
      <div class="bearified-noise" style="
        position:absolute;inset:0;opacity:0.03;mix-blend-mode:overlay;
        background-image:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");
      "></div>
    `;
    document.body.prepend(root);
    return () => { root.remove(); };
  }, []);
  return null;
}

window.Backgrounds = Backgrounds;
