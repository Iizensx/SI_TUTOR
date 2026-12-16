import styles from "./catalog.module.css";

const ribbon = (lift: number) =>
  `M0 ${262 - lift * 0.2}C190 ${276 - lift} 330 ${262 - lift} 520 ${214 - lift}S800 ${176 - lift * 0.5} 960 ${222 - lift * 0.4}S1180 ${212 - lift} 1290 ${92 - lift}`;

/** Light ribbons flowing along the bottom of the All Courses banner. */
export function BannerWaves() {
  return (
    <svg className={styles.bannerWaves} viewBox="0 0 1290 290" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="banner-wave-line">
          <stop offset="0" stopColor="#7c3aed" stopOpacity=".5" />
          <stop offset=".3" stopColor="#1d8bff" />
          <stop offset=".58" stopColor="#7df3ff" />
          <stop offset=".8" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <linearGradient id="banner-wave-fill" x2="0" y2="1">
          <stop offset="0" stopColor="#22b8ff" stopOpacity=".5" />
          <stop offset="1" stopColor="#1d4ed8" stopOpacity=".08" />
        </linearGradient>
        <linearGradient id="banner-wave-violet">
          <stop offset="0" stopColor="#7c3aed" stopOpacity=".75" />
          <stop offset=".4" stopColor="#4338ca" stopOpacity="0" />
          <stop offset=".75" stopColor="#4f46e5" stopOpacity=".15" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <path d="M0 226C130 284 300 292 470 290H0ZM760 290C980 280 1150 200 1290 40V290Z" fill="url(#banner-wave-violet)" />
      <path d={`${ribbon(0)}V290H0Z`} fill="url(#banner-wave-fill)" />
      <path d="M300 290C470 270 590 196 740 200S980 268 1290 196V290Z" fill="url(#banner-wave-fill)" />
      <g fill="none" stroke="url(#banner-wave-line)">
        <path d={ribbon(0)} strokeWidth="9" opacity=".22" />
        <path d={ribbon(0)} strokeWidth="2.4" />
        <path d={ribbon(9)} strokeWidth="1" opacity=".6" />
        <path d={ribbon(18)} strokeWidth="1" opacity=".35" />
        <path d="M300 290C470 270 590 196 740 200S980 268 1290 196" strokeWidth="1.8" opacity=".9" />
        <path d="M340 290C500 276 610 212 750 214S990 278 1290 214" strokeWidth="1" opacity=".5" />
      </g>
    </svg>
  );
}

/** Wireframe globe and orbit that sit behind the mascot. */
export function BannerGlobe() {
  return (
    <svg className={styles.bannerGlobe} viewBox="0 0 300 220" aria-hidden="true">
      <defs>
        <radialGradient id="banner-globe" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#38bdf8" stopOpacity=".6" />
          <stop offset=".6" stopColor="#1d4ed8" stopOpacity=".4" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity=".35" />
        </radialGradient>
        <pattern id="banner-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#8ff0fa" />
        </pattern>
      </defs>
      <g transform="rotate(-14 120 100)">
        <circle cx="120" cy="100" r="78" fill="url(#banner-globe)" stroke="#45e5f5" strokeWidth="1.6" />
        <g fill="none" stroke="#7dd3fc" strokeOpacity=".4">
          <ellipse cx="120" cy="100" rx="28" ry="78" />
          <ellipse cx="120" cy="100" rx="56" ry="78" />
          <path d="M120 22V178M42 100H198M53 60H187M53 140H187" />
        </g>
        <path
          d="M62 62C76 40 98 34 112 40L106 54 118 62 104 78 92 80 88 94 76 86 60 84ZM86 102 104 106 112 120 102 140 94 158 86 136 78 116ZM134 44 160 48 180 72 170 84 176 100 160 96 150 112 142 92 130 84 136 66Z"
          fill="url(#banner-dots)"
          opacity=".85"
        />
      </g>
      <g fill="none" stroke="#45e5f5" transform="rotate(-12 140 128)">
        <ellipse cx="140" cy="128" rx="136" ry="34" strokeWidth="5" opacity=".16" />
        <ellipse cx="140" cy="128" rx="136" ry="34" strokeWidth="1.6" opacity=".85" />
      </g>
      <circle cx="10" cy="150" r="4" fill="#c9fbff" />
    </svg>
  );
}
