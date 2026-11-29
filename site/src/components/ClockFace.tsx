const C = 160;
const R = 140;

function polar(angleDeg: number, r: number) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: C + r * Math.sin(a), y: C - r * Math.cos(a) };
}

function minutesPastNoon(minutesToMidnight: number) {
  return 720 - Math.min(Math.max(minutesToMidnight, 0), 720);
}

export function clockTime(minutesToMidnight: number) {
  const total = minutesPastNoon(minutesToMidnight);
  const h = Math.floor(total / 60) % 12 || 12;
  return `${h}:${String(total % 60).padStart(2, "0")}`;
}

export function ClockFace({ minutesToMidnight }: { minutesToMidnight: number }) {
  const total = minutesPastNoon(minutesToMidnight);
  const minuteAngle = (total % 60) * 6;
  const hourAngle = ((total / 60) % 12) * 30;
  const dangerStart = minutesToMidnight >= 60 ? 0 : minuteAngle;
  const arcFrom = polar(dangerStart, R);
  const arcTo = polar(359.99, R);
  const largeArc = 360 - dangerStart > 180 ? 1 : 0;
  const minuteTip = polar(minuteAngle, 112);
  const hourTip = polar(hourAngle, 72);
  const label = polar(0, 100);

  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={`SI Clock at ${clockTime(minutesToMidnight)} PM`} className="w-full">
      <defs>
        <linearGradient id="siclock-hand" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffb547" />
          <stop offset="100%" stopColor="#ff6fa3" />
        </linearGradient>
        <linearGradient id="siclock-arc" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff7a45" />
          <stop offset="100%" stopColor="#ff6fa3" />
        </linearGradient>
        <radialGradient id="siclock-face" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#11141f" />
          <stop offset="100%" stopColor="#07080d" />
        </radialGradient>
        <filter id="siclock-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={C} cy={C} r={R + 8} fill="url(#siclock-face)" stroke="rgb(255 255 255 / 0.1)" />

      {Array.from({ length: 60 }, (_, i) => {
        const angle = i * 6;
        const major = i % 5 === 0;
        const hot = minutesToMidnight < 60 && angle >= dangerStart;
        const a = polar(angle, major ? R - 16 : R - 8);
        const b = polar(angle, R - 2);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={hot ? "#ff7a45" : major ? "rgb(255 255 255 / 0.55)" : "rgb(255 255 255 / 0.18)"}
            strokeWidth={major ? 2 : 1}
            strokeLinecap="round"
          />
        );
      })}

      <path
        d={`M ${arcFrom.x} ${arcFrom.y} A ${R} ${R} 0 ${largeArc} 1 ${arcTo.x} ${arcTo.y}`}
        fill="none"
        stroke="url(#siclock-arc)"
        strokeWidth={4}
        strokeLinecap="round"
        filter="url(#siclock-glow)"
      />

      <text
        x={label.x}
        y={label.y}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-snow font-mono text-[18px] font-medium tracking-[0.2em]"
      >
        SI
      </text>

      <line x1={C} y1={C} x2={hourTip.x} y2={hourTip.y} stroke="#eef0f6" strokeWidth={6} strokeLinecap="round" />
      <line
        x1={C}
        y1={C}
        x2={minuteTip.x}
        y2={minuteTip.y}
        stroke="url(#siclock-hand)"
        strokeWidth={3.5}
        strokeLinecap="round"
        filter="url(#siclock-glow)"
      />
      <g className="motion-safe:animate-sweep" style={{ transformOrigin: `${C}px ${C}px` }}>
        <line x1={C} y1={C + 18} x2={C} y2={C - 122} stroke="#5ee7ff" strokeWidth={1.2} strokeLinecap="round" />
      </g>
      <circle cx={C} cy={C} r={5} fill="#05060a" stroke="#5ee7ff" strokeWidth={2} />
    </svg>
  );
}
