export default function DeliveryMap({ progress = 0, size = 240, showDriver = true }) {
  const px = 68, py = 185;
  const dx = 312, dy = 62;
  const cpx = 190, cpy = 55;
  const t = Math.min(progress, 1);
  const bx = (1 - t) * (1 - t) * px + 2 * (1 - t) * t * cpx + t * t * dx;
  const by = (1 - t) * (1 - t) * py + 2 * (1 - t) * t * cpy + t * t * dy;

  return (
    <div className="w-full rounded-card overflow-hidden border border-hairline" style={{ height: size, background: "#EFEDE9" }}>
      <svg width="100%" height={size} viewBox="0 0 380 240" preserveAspectRatio="xMidYMid slice">
        <rect width="380" height="240" fill="#EEEBE6" />
        {[38, 88, 138, 188].map((y) => <rect key={`h${y}`} x="0" y={y} width="380" height="9" fill="#E3DFD8" rx="1" />)}
        {[55, 125, 195, 265, 335].map((x) => <rect key={`v${x}`} x={x} y="0" width="9" height="240" fill="#E3DFD8" rx="1" />)}
        {[[12,47,38,36],[69,47,51,36],[134,47,56,36],[209,47,51,36],[279,47,51,36],[344,47,31,36],
          [12,97,38,36],[69,97,51,36],[134,97,56,36],[209,97,51,36],[279,97,51,36],[344,97,31,36],
          [12,147,38,36],[69,147,51,36],[134,147,56,36],[209,147,51,36],[279,147,51,36],[344,147,31,36],
          [12,197,38,38],[69,197,51,38],[134,197,56,38],[209,197,51,38],[279,197,51,38],
        ].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#D7D3CB" rx="3" />)}
        <path d={`M${px} ${py} Q${cpx} ${cpy} ${dx} ${dy}`} fill="none" stroke="#0A0A0A" strokeWidth="2.5" strokeDasharray="7 4" opacity="0.25" />
        <path d={`M${px} ${py} Q${cpx} ${cpy} ${bx} ${by}`} fill="none" stroke="#0A0A0A" strokeWidth="3" opacity="0.85" strokeLinecap="round" />
        <g transform={`translate(${px},${py})`}>
          <circle r="13" fill="white" stroke="#0A0A0A" strokeWidth="2.5" />
          <circle r="5" fill="#0A0A0A" />
          <rect x="-24" y="-40" width="48" height="20" rx="5" fill="#0A0A0A" />
          <text x="0" y="-26" textAnchor="middle" fontSize="9" fill="white" fontFamily="Cairo, sans-serif" fontWeight="700">استلام</text>
          <line x1="0" y1="-20" x2="0" y2="-13" stroke="#0A0A0A" strokeWidth="1.5" />
        </g>
        <g transform={`translate(${dx},${dy})`}>
          <circle r="13" fill="#0A0A0A" />
          <circle r="5" fill="white" />
          <rect x="-24" y="-40" width="48" height="20" rx="5" fill="#0A0A0A" />
          <text x="0" y="-26" textAnchor="middle" fontSize="9" fill="white" fontFamily="Cairo, sans-serif" fontWeight="700">تسليم</text>
          <line x1="0" y1="-20" x2="0" y2="-13" stroke="#0A0A0A" strokeWidth="1.5" />
        </g>
        {showDriver && (
          <g transform={`translate(${bx},${by})`}>
            <circle r="24" fill="#0A0A0A" opacity="0.07" />
            <circle r="16" fill="white" stroke="#0A0A0A" strokeWidth="2.5" />
            <text x="0" y="1" textAnchor="middle" dominantBaseline="central" fontSize="15" fontFamily="sans-serif">🏍</text>
          </g>
        )}
      </svg>
    </div>
  );
}
