/* global React */
const { useState } = React;

// 27x27 bitmap chevron — only filled icon in the system.
function BitmapChevron({ className = "" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 27 27" className={className} aria-hidden="true">
      <path
        d="M3.85715 3.85715H19.2857L23.0553 7.64066L17.5163 13.1595L22.8462 17.5055V23.1429H17.5055V13.1703L7.65696 22.9832L3.8874 19.2L13.9259 9.19781H3.85715V3.85715Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Lucide-style stroke icons. fill=none, stroke=currentColor.
function Stroke({ children, size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Volume2 = (p) => (
  <Stroke {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </Stroke>
);
const VolumeX = (p) => (
  <Stroke {...p}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="22" y1="9" x2="16" y2="15" />
    <line x1="16" y1="9" x2="22" y2="15" />
  </Stroke>
);
const Mail = (p) => (
  <Stroke {...p}>
    <rect x="2" y="4" width="20" height="16" />
    <polyline points="22,6 12,13 2,6" />
  </Stroke>
);
const Github = (p) => (
  <Stroke {...p}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Stroke>
);
const TwitterX = (p) => (
  <Stroke {...p}>
    <path d="M18 4l-5.4 7.6L19 20h-4.7l-4-5.6L5 20H3l5.8-8L3 4h4.8l3.6 5.1L15.7 4z" />
  </Stroke>
);
const ArrowUpRight = (p) => (
  <Stroke {...p}>
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </Stroke>
);
const Cpu = (p) => (
  <Stroke {...p}>
    <rect x="4" y="4" width="16" height="16" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="2" x2="9" y2="4" />
    <line x1="15" y1="2" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="22" />
    <line x1="15" y1="20" x2="15" y2="22" />
    <line x1="20" y1="9" x2="22" y2="9" />
    <line x1="20" y1="14" x2="22" y2="14" />
    <line x1="2" y1="9" x2="4" y2="9" />
    <line x1="2" y1="14" x2="4" y2="14" />
  </Stroke>
);

Object.assign(window, {
  BitmapChevron, Volume2, VolumeX, Mail, Github, TwitterX, ArrowUpRight, Cpu,
});
