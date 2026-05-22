/* global React */
const { useEffect, useState } = React;

const NAV = [
  { id: "hero",       label: "Index"    },
  { id: "signals",    label: "Updates"  },
  { id: "work",       label: "Projects" },
  { id: "principles", label: "Process"  },
  { id: "colophon",   label: "Contact"  },
];

function SideNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { threshold: 0.3 }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="side-nav" aria-label="Section">
      <div className="side-nav-stack">
        {NAV.map(({ id, label }) => {
          const on = active === id;
          return (
            <button
              key={id}
              type="button"
              className={"side-nav-item" + (on ? " is-active" : "")}
              onClick={() => jump(id)}
              aria-current={on ? "true" : undefined}
              aria-label={label}
            >
              <span className="side-nav-dot" />
              <span className="side-nav-label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

window.SideNav = SideNav;
