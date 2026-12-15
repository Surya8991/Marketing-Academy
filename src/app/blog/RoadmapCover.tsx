/** Decorative calendar illustration for the 30-day guide. */
export default function RoadmapCover() {
  return (
    <svg viewBox="0 0 560 350" className="w-full rounded-2xl bg-[var(--lav)]" aria-hidden="true">
      <defs>
        <pattern id="cover-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.2" fill="var(--accent)" opacity=".23" />
        </pattern>
      </defs>
      <rect width="560" height="350" fill="url(#cover-grid)" />
      <circle cx="279" cy="175" r="147" fill="var(--accent)" opacity=".1" />
      <g transform="rotate(-9 273 175)" stroke="var(--foreground)" strokeWidth="2.5">
        <rect x="181" y="79" width="212" height="219" rx="15" fill="var(--foreground)" />
        <rect x="171" y="71" width="212" height="219" rx="15" fill="var(--card)" />
        <rect x="166" y="63" width="212" height="219" rx="15" fill="var(--card)" />
        <path d="M166 112V78Q166 63 181 63H363Q378 63 378 78V112Z" fill="var(--accent)" />
        {[202,249,296,343].map(x => <rect key={x} x={x-6} y="48" width="12" height="36" rx="6" fill="var(--card)" />)}
        <text x="272" y="237" fontSize="145" textAnchor="middle" className="font-serif" fontWeight="600" fill="var(--foreground)" stroke="none">30</text>
        <path d="M208 255Q265 246 330 256" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      <g fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 265 Q74 183 115 208 C157 231 92 267 99 217 Q102 194 139 178 M116 174L139 178L134 203" strokeWidth="4" />
        <path d="M419 219C456 197 440 128 505 93 M477 88L506 92L502 120" strokeWidth="5" />
        <circle cx="417" cy="226" r="23" fill="var(--accent)" />
        <path d="M406 225L415 233L429 217" stroke="var(--accent-foreground)" strokeWidth="4" />
      </g>
      <path d="M106 51Q108 78 134 81Q108 85 106 111Q102 85 77 81Q102 78 106 51ZM484 241Q486 263 506 265Q486 269 484 289Q481 269 461 265Q481 263 484 241Z" fill="var(--accent)" />
    </svg>
  );
}
