/**
 * The loop, drawn. Companies' focal visual: an interview loop as
 * concentric turns around one centre — the candidate. Pure SVG/CSS,
 * slow rotation on the outer ring only, still under reduced motion.
 * Not a logo, not a diagram of any one company: the shape every
 * reported loop shares.
 */
const TURNS = [
  { label: "Screen", angle: -90 },
  { label: "ML coding", angle: -18 },
  { label: "System design", angle: 54 },
  { label: "Case", angle: 126 },
  { label: "Bar raiser", angle: 198 },
];

export function LoopVisual() {
  return (
    <figure className="loop-visual" aria-label="An interview loop drawn as five turns around one candidate: screen, ML coding, system design, case, bar raiser">
      <svg viewBox="-120 -40 800 640" role="img" aria-hidden="true" className="loop-visual-svg">
        <defs>
          <linearGradient id="loop-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0a35e" />
            <stop offset="52%" stopColor="#e58bb1" />
            <stop offset="100%" stopColor="#67cfe3" />
          </linearGradient>
          <radialGradient id="loop-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(243 241 236 / 0.10)" />
            <stop offset="70%" stopColor="rgb(243 241 236 / 0.02)" />
            <stop offset="100%" stopColor="rgb(243 241 236 / 0)" />
          </radialGradient>
        </defs>
        <circle cx="280" cy="280" r="270" fill="url(#loop-glow)" />
        {/* concentric turns */}
        {[248, 196, 144, 92].map((r, i) => (
          <circle key={r} cx="280" cy="280" r={r} fill="none"
            stroke={i === 0 ? "url(#loop-gradient)" : "rgb(243 241 236 / 0.20)"}
            strokeWidth={i === 0 ? 2.2 : 1.2}
            strokeDasharray={i === 2 ? "2 7" : undefined} />
        ))}
        {/* rotating node ring */}
        <g className="loop-orbit">
          {TURNS.map((t) => {
            const rad = (t.angle * Math.PI) / 180;
            const x = 280 + 248 * Math.cos(rad);
            const y = 280 + 248 * Math.sin(rad);
            return (
              <g key={t.label}>
                <circle cx={x} cy={y} r="5" fill="#0a0b0e" stroke="#f3f1ec" strokeWidth="1.6" />
                <circle cx={x} cy={y} r="2.2" fill="#f0a35e" />
                <text x={280 + 292 * Math.cos(rad)} y={280 + 292 * Math.sin(rad) + 5}
                  textAnchor={Math.cos(rad) > 0.35 ? "start" : Math.cos(rad) < -0.35 ? "end" : "middle"}
                  className="loop-node-label">{t.label}</text>
              </g>
            );
          })}
        </g>
        {/* centre: the candidate */}
        <circle cx="280" cy="280" r="46" fill="rgb(243 241 236 / 0.04)" stroke="rgb(243 241 236 / 0.22)" />
        <text x="280" y="296" textAnchor="middle" className="loop-centre">ιι</text>
      </svg>
    </figure>
  );
}
