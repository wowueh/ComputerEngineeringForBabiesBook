import React from 'react';
import type { PageDefinition } from './logicEngine';

interface PagePatternProps {
  pattern: PageDefinition['pattern'];
  idPrefix: string;
}

export const PageBackgroundPattern: React.FC<PagePatternProps> = ({
  pattern,
  idPrefix,
}) => {
  if (pattern === 'none') return null;

  if (pattern === 'blueprint-ic') {
    const patId = `${idPrefix}-blueprint-ic`;
    return (
      <svg
        className="page-pattern-svg"
        viewBox="0 0 1000 950"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patId}
            width="250"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            {/* Subtle engineering schematic lines, resistors, transistors & IC nodes */}
            <g
              fill="none"
              stroke="#0e8ea8"
              strokeWidth="2.2"
              opacity="0.34"
              strokeLinecap="round"
            >
              {/* Vertical rail columns with resistor boxes */}
              <line x1="48" y1="0" x2="48" y2="90" />
              <rect x="41" y="90" width="14" height="34" rx="2" />
              <line x1="48" y1="124" x2="48" y2="240" />

              <line x1="158" y1="0" x2="158" y2="48" />
              <rect x="151" y="48" width="14" height="34" rx="2" />
              <line x1="158" y1="82" x2="158" y2="165" />
              <circle cx="158" cy="186" r="21" />
              <line x1="150" y1="176" x2="150" y2="196" />
              <line x1="150" y1="182" x2="166" y2="173" />
              <line x1="150" y1="190" x2="166" y2="199" />
              <line x1="158" y1="207" x2="158" y2="240" />

              {/* Horizontal interconnects & small resistor banks */}
              <line x1="0" y1="195" x2="72" y2="195" />
              <rect x="72" y="188" width="28" height="14" rx="2" />
              <line x1="100" y1="195" x2="137" y2="195" />

              <circle cx="48" cy="24" r="14" />
              <circle cx="48" cy="195" r="3.5" fill="#0e8ea8" />
              <circle cx="215" cy="120" r="3.5" fill="#0e8ea8" />
              <line x1="158" y1="120" x2="250" y2="120" />
              <rect x="206" y="64" width="18" height="36" rx="2" />
              <line x1="215" y1="0" x2="215" y2="64" />
              <line x1="215" y1="100" x2="215" y2="240" />
            </g>
          </pattern>
        </defs>
        <rect width="1000" height="950" fill={`url(#${patId})`} />
      </svg>
    );
  }

  if (pattern === 'amber-pcb') {
    const patId = `${idPrefix}-amber-pcb`;
    return (
      <svg
        className="page-pattern-svg"
        viewBox="0 0 1000 950"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patId}
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#DFB400" strokeWidth="4" opacity="0.38">
              <polyline points="20,0 20,75 55,110 55,220" />
              <polyline points="90,0 90,50 130,90 130,180 170,220" />
              <polyline points="185,0 185,120 155,150 155,220" />
              <rect x="76" y="132" width="28" height="44" rx="4" />
              <circle cx="20" cy="75" r="6" fill="#FFDD00" />
              <circle cx="130" cy="90" r="6" fill="#FFDD00" />
              <circle cx="185" cy="52" r="6" fill="#FFDD00" />
            </g>
          </pattern>
        </defs>
        <rect width="1000" height="950" fill={`url(#${patId})`} />
      </svg>
    );
  }

  // Classic lush Green Solder-Mask PCB with copper bus traces & through-hole vias (for XOR)
  const patId = `${idPrefix}-green-pcb`;
  return (
    <svg
      className="page-pattern-svg"
      viewBox="0 0 1000 950"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patId}
          width="500"
          height="475"
          patternUnits="userSpaceOnUse"
        >
          {/* Wide copper ground pour zones */}
          <path
            d="M0 0 H140 L185 45 V210 L140 255 H0 Z"
            fill="#28B433"
            opacity="0.35"
          />
          <path
            d="M320 0 H500 V190 L445 245 H320 Z"
            fill="#28B433"
            opacity="0.28"
          />

          {/* Parallel high-density PCB bus traces (matching Image 7 XOR right/left columns) */}
          <g
            fill="none"
            stroke="#6BEE65"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.52"
          >
            {[355, 372, 389, 406, 423, 440, 457, 474].map((x, idx) => (
              <polyline
                key={x}
                points={`${x - idx * 4},0 ${x},38 ${x},475`}
              />
            ))}
            {[26, 44, 62, 80, 98].map((y, idx) => (
              <polyline
                key={y}
                points={`0,${y + 250} ${110 + idx * 14},${y + 250} ${155 + idx * 14},${y + 205} ${265},${y + 205}`}
              />
            ))}
            <polyline points="195,0 195,145 235,185 235,475" />
            <polyline points="215,0 215,135 255,175 255,475" />
            <polyline points="235,0 235,125 275,165 275,475" />
          </g>

          {/* Dual-row IC through-hole via columns (matching Image 7 XOR center-right vias!) */}
          {[55, 110, 165, 220, 275, 330, 385, 440].map((y) => (
            <g key={y} opacity="0.62">
              <circle
                cx="302"
                cy={y}
                r="11"
                fill="#8CF586"
                stroke="#167B20"
                strokeWidth="3"
              />
              <circle cx="302" cy={y} r="4.2" fill="#188322" />
              <circle
                cx="336"
                cy={y}
                r="11"
                stroke="#167B20"
                strokeWidth="3"
                fill="#8CF586"
              />
              <circle cx="336" cy={y} r="4.2" fill="#188322" />
            </g>
          ))}

          {/* Left-side SMD pads & diagonal traces */}
          {[70, 105, 140, 175].map((y) => (
            <g key={`pad-${y}`} opacity="0.48">
              <rect x="44" y={y} width="22" height="12" rx="3" fill="#8CF586" />
              <polyline
                points={`66,${y + 6} 118,${y + 6} 148,${y + 36}`}
                fill="none"
                stroke="#6BEE65"
                strokeWidth="3.5"
              />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="1000" height="950" fill={`url(#${patId})`} />
    </svg>
  );
};
