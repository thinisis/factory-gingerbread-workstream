import { useMemo } from 'react';
import type { PartId } from './workstreams';

type VillageCanvasProps = {
  deployed: PartId[];
  celebrating: boolean;
};

function hasPart(deployed: PartId[], id: PartId) {
  return deployed.includes(id);
}

function GingerbreadHouse({ x, y, scale = 1, accent }: { x: number; y: number; scale?: number; accent: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="svg-house">
      <path d="M0 62 L58 8 L116 62 Z" fill="#6f2f16" stroke="#fff7e8" strokeWidth="8" strokeLinejoin="round" />
      <path d="M14 62 H102 V150 H14 Z" fill="url(#ginger)" stroke="#fff7e8" strokeWidth="6" />
      <path d="M7 62 H109" stroke={accent} strokeWidth="12" strokeDasharray="10 9" strokeLinecap="round" />
      <rect x="29" y="80" width="20" height="20" rx="4" fill="#ffd56b" stroke="#fff7e8" strokeWidth="5" className="window-glow" />
      <rect x="68" y="80" width="20" height="20" rx="4" fill="#ffd56b" stroke="#fff7e8" strokeWidth="5" className="window-glow" />
      <path d="M47 150 V112 Q47 98 58 98 Q69 98 69 112 V150 Z" fill="#401a0f" stroke="#fff7e8" strokeWidth="4" />
      <circle cx="64" cy="126" r="2.5" fill="#ffbf47" />
      <circle cx="26" cy="55" r="7" fill="#55d7a4" />
      <circle cx="55" cy="42" r="7" fill="#ff6aa2" />
      <circle cx="86" cy="55" r="7" fill="#58d7ff" />
    </g>
  );
}

function FrostedTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="svg-tree">
      <path d="M45 0 L82 70 H62 L94 126 H-4 L28 70 H8 Z" fill="#0d8054" stroke="#e9fbff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M45 -13 L50 -1 L63 0 L53 9 L56 22 L45 15 L34 22 L37 9 L27 0 L40 -1 Z" fill="#ffbf47" className="tree-star" />
      <circle cx="31" cy="62" r="5" fill="#e7354f" />
      <circle cx="57" cy="83" r="5" fill="#58d7ff" />
      <circle cx="38" cy="106" r="5" fill="#ffbf47" />
    </g>
  );
}

function PeppermintSign({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`} className="peppermint-sign">
      <rect x="-7" y="24" width="14" height="83" rx="7" fill="url(#candyStripe)" />
      <path d="M-7 26 A21 21 0 0 1 14 5" fill="none" stroke="#e7354f" strokeWidth="12" strokeLinecap="round" />
      <rect x="-52" y="0" width="104" height="32" rx="12" fill="#fff7e8" stroke="#e7354f" strokeWidth="3" />
      <text x="0" y="21" textAnchor="middle" fontSize="15" fontWeight="800" fill="#6f2f16">{label}</text>
    </g>
  );
}

function ExpressTrain() {
  return (
    <g className="express-train" transform="translate(120 428)">
      <g className="train-smoke">
        <circle cx="36" cy="-52" r="17" />
        <circle cx="17" cy="-34" r="12" />
        <circle cx="57" cy="-31" r="10" />
      </g>
      <g className="engine-car">
        <rect x="0" y="0" width="162" height="58" rx="13" fill="#182033" stroke="#ff8b3d" strokeWidth="5" />
        <path d="M162 13 L205 30 L162 48 Z" fill="#ff8b3d" />
        <rect x="18" y="-24" width="25" height="27" rx="5" fill="#182033" stroke="#ff8b3d" strokeWidth="5" />
        <text x="22" y="36" fill="#ffe0bc" fontSize="19" fontWeight="900" letterSpacing="2">DROID</text>
        <circle cx="133" cy="29" r="12" fill="#ffe58a" className="headlamp" />
        <circle cx="30" cy="62" r="13" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
        <circle cx="72" cy="62" r="13" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
        <circle cx="133" cy="62" r="13" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
      </g>
      <g transform="translate(218 5)">
        <rect width="122" height="53" rx="11" fill="#202940" stroke="#ff8b3d" strokeWidth="5" />
        <rect x="21" y="12" width="31" height="27" rx="5" fill="#e7354f" />
        <path d="M36 12 V39 M21 25 H52" stroke="#ffbf47" strokeWidth="5" />
        <rect x="68" y="12" width="31" height="27" rx="5" fill="#55d7a4" />
        <path d="M83 12 V39 M68 25 H99" stroke="#fff7e8" strokeWidth="5" />
        <circle cx="28" cy="57" r="12" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
        <circle cx="93" cy="57" r="12" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
      </g>
      <g transform="translate(356 5)">
        <rect width="122" height="53" rx="11" fill="#202940" stroke="#ff8b3d" strokeWidth="5" />
        <rect x="45" y="11" width="33" height="29" rx="5" fill="#58d7ff" />
        <path d="M61 11 V40 M45 25 H78" stroke="#ffbf47" strokeWidth="5" />
        <circle cx="28" cy="57" r="12" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
        <circle cx="93" cy="57" r="12" fill="#101420" stroke="#ff9c4a" strokeWidth="5" />
      </g>
    </g>
  );
}

export function VillageCanvas({ deployed, celebrating }: VillageCanvasProps) {
  const stars = useMemo(() => Array.from({ length: 58 }, (_, i) => ({
    x: (i * 173) % 980 + 10,
    y: (i * 89) % 250 + 12,
    r: 1 + ((i * 7) % 3) * 0.55,
    delay: `${(i % 9) * 0.35}s`,
  })), []);

  const flakes = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    x: (i * 137) % 1000,
    y: (i * 83) % 620,
    r: 1.4 + ((i * 5) % 4) * 0.7,
    duration: `${7 + (i % 8)}s`,
    delay: `${-(i % 13)}s`,
  })), []);

  return (
    <div className={`village-canvas ${celebrating ? 'celebrating' : ''}`}>
      <svg viewBox="0 0 1000 620" role="img" aria-label="Gingerbread village assembled by workstream agents">
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#10284b" />
            <stop offset="0.58" stopColor="#071326" />
            <stop offset="1" stopColor="#040914" />
          </linearGradient>
          <linearGradient id="ginger" x1="0" x2="1">
            <stop offset="0" stopColor="#7e3c1c" />
            <stop offset="0.5" stopColor="#c76e34" />
            <stop offset="1" stopColor="#8e451f" />
          </linearGradient>
          <linearGradient id="candyStripe" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.18" stopColor="#fff" />
            <stop offset="0.18" stopColor="#e7354f" />
            <stop offset="0.36" stopColor="#e7354f" />
            <stop offset="0.36" stopColor="#fff" />
            <stop offset="0.54" stopColor="#fff" />
            <stop offset="0.54" stopColor="#e7354f" />
            <stop offset="0.72" stopColor="#e7354f" />
            <stop offset="0.72" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width="1000" height="620" fill="url(#sky)" />
        <path d="M-40 168 C180 84 356 165 520 104 C691 40 813 106 1040 46" fill="none" stroke="#39d5a7" strokeWidth="38" opacity="0.1" />
        <circle cx="887" cy="73" r="41" fill="#fff3bf" filter="url(#softGlow)" />
        <circle cx="904" cy="62" r="39" fill="#10284b" opacity="0.96" />
        {stars.map((star) => <circle key={`star-${star.x}-${star.y}`} className="svg-star" style={{ animationDelay: star.delay }} cx={star.x} cy={star.y} r={star.r} fill="#fff" />)}
        {flakes.map((flake, index) => <circle key={`flake-${index}`} className="svg-flake" style={{ animationDuration: flake.duration, animationDelay: flake.delay }} cx={flake.x} cy={flake.y} r={flake.r} fill="#fff" opacity="0.72" />)}

        <path d="M-50 535 C139 404 291 441 475 469 C666 499 779 410 1050 520 V650 H-50 Z" fill="#f7fbff" />
        <path d="M-50 552 C161 443 320 466 489 491 C685 520 803 452 1050 539" fill="none" stroke="#dcecff" strokeWidth="22" opacity="0.9" />

        {hasPart(deployed, 'foundations') && (
          <g className="scene-part foundations">
            <path d="M110 502 C286 468 606 468 884 505" fill="none" stroke="#d8e7f5" strokeWidth="22" strokeLinecap="round" />
            <path d="M105 501 C286 469 610 469 890 505" fill="none" stroke="#59371d" strokeWidth="10" strokeDasharray="26 16" strokeLinecap="round" />
            <path d="M420 520 C464 491 524 491 576 520" fill="none" stroke="#f4dca8" strokeWidth="22" strokeLinecap="round" opacity="0.9" />
            <text x="500" y="577" textAnchor="middle" fontSize="18" fontWeight="800" fill="#9db7d7">SNOWFIELD SURVEY COMPLETE</text>
          </g>
        )}

        {hasPart(deployed, 'cottages') && (
          <g className="scene-part cottages">
            <GingerbreadHouse x={126} y={324} accent="#e7354f" />
            <GingerbreadHouse x={443} y={306} scale={1.12} accent="#55d7a4" />
            <GingerbreadHouse x={760} y={329} scale={0.95} accent="#58d7ff" />
          </g>
        )}

        {hasPart(deployed, 'lights') && (
          <g className="scene-part lights">
            <FrostedTree x={292} y={365} />
            <FrostedTree x={674} y={374} scale={0.86} />
            <PeppermintSign x={358} y={419} label="COCOA" />
            <PeppermintSign x={646} y={421} label="NORTH POLE" />
            <circle cx="498" cy="348" r="7" fill="#ffbf47" filter="url(#softGlow)" />
            <path d="M311 337 C410 300 584 300 687 337" fill="none" stroke="#ffbf47" strokeWidth="4" strokeDasharray="2 18" strokeLinecap="round" filter="url(#softGlow)" />
          </g>
        )}

        {hasPart(deployed, 'express') && (
          <g className="scene-part express">
            <ExpressTrain />
          </g>
        )}

        {!deployed.length && (
          <g className="empty-state">
            <rect x="276" y="232" width="448" height="100" rx="24" fill="#071326" opacity="0.75" stroke="#ffffff44" />
            <text x="500" y="272" textAnchor="middle" fontSize="25" fontWeight="900" fill="#fff7e8">Snowfield awaiting workstreams</text>
            <text x="500" y="305" textAnchor="middle" fontSize="17" fill="#c5d7ef">Dispatch the specialist Droids to assemble the village.</text>
          </g>
        )}

        {celebrating && (
          <g className="celebration-burst">
            <text x="500" y="164" textAnchor="middle" fontSize="42" fontWeight="950" fill="#ffcf91">VILLAGE MERGED!</text>
            <text x="500" y="199" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff">The Droid Express is leaving for the North Pole.</text>
          </g>
        )}
      </svg>
    </div>
  );
}
