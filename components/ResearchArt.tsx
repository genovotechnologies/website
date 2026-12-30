import React from 'react';

// Illustrations are conceptual, independent of study data.
export function Waves() {
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      {Array.from({ length: 56 }, (_, i) => (
        <path
          key={i}
          stroke={`hsl(${191 + i * 0.72} 84% 49%)`}
          opacity={0.45 + i / 110}
          d={`M-10 ${178 + i} C102 ${103 - i * 4}, 127 ${430 - i * 6}, 240 ${155 + i}
            S391 ${-53 + i * 7}, 490 ${107 + i}`}
        />
      ))}
    </svg>
  );
}

export function Framework() {
  // A repeating, open lattice, viewed along one of its channels.
  const points = Array.from({ length: 9 }, (_, layer) => {
    const scale = 1 - layer * 0.082;
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i * Math.PI) / 6 + Math.PI / 12;
      const radius = i % 2 === 0 ? 151 : 185;
      return {
        x: 178 + layer * 12 + Math.cos(angle) * scale * radius,
        y: 135 + layer * 3 + Math.sin(angle) * scale * radius,
      };
    });
  });

  return (
    <svg viewBox="0 0 480 300" aria-hidden="true">
      <defs>
        <radialGradient id="atom" cx="32%" cy="22%" r="75%">
          <stop stopColor="#f2ffff" />
          <stop offset=".38" stopColor="#78dcd7" />
          <stop offset="1" stopColor="#197174" />
        </radialGradient>
      </defs>
      <g transform="translate(55 0)">
        {points
          .map((ring, depth) => (
            <g key={depth} opacity={1 - depth * 0.086}>
              <polygon
                points={ring.map((p) => p.x + ',' + p.y).join(' ')}
                fill="none"
                stroke="#328f9b"
                strokeWidth={2.5 - depth * 0.2}
              />
              {ring.map((p, i) => {
                const next = points[depth + 1]?.[i];
                return (
                  <g key={i}>
                    {next && (
                      <line x1={p.x} y1={p.y} x2={next.x} y2={next.y} stroke="#297e8d" strokeWidth="1.8" />
                    )}
                    {i % 2 === 1 && (
                      <line
                        x1={p.x}
                        y1={p.y}
                        x2={p.x + (p.x - 240) * 0.75}
                        y2={p.y + (p.y - 150) * 0.75}
                        stroke="#459ba6"
                        strokeWidth="1.7"
                      />
                    )}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={(i % 2 === 0 ? 10 : 6) * (1 - depth * 0.073)}
                      fill="url(#atom)"
                    />
                  </g>
                );
              })}
            </g>
          ))
          .reverse()}
      </g>
    </svg>
  );
}

export function Signals() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" fill="none">
      {Array.from({ length: 22 }, (_, i) => {
        const path = Array.from({ length: 241 }, (_, k) => {
          const x = k * 2;
          const phase = x * 0.05 + i * 0.24;
          const pulse = Math.exp(-(((x - 226 - i * 1.7) / 92) ** 2));
          const y =
            58 +
            i * 9 +
            Math.sin(phase) * 7 +
            Math.sin(phase * 2.2) * 3 +
            pulse * (Math.sin(phase * 0.8) * 42 + Math.sin(phase * 2.6) * 13);
          return (k ? 'L' : 'M') + x + ' ' + y.toFixed(1);
        }).join(' ');
        return (
          <path key={i} d={path} stroke={`hsl(${235 + i * 1.75} 69% 55%)`} strokeWidth="1.2" opacity=".72" />
        );
      })}
    </svg>
  );
}
