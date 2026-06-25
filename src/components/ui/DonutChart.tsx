"use client";

interface Segment {
  label: string;
  value: number;
  color: string;
}

interface Props {
  segments: Segment[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSubLabel?: string;
}

export function DonutChart({
  segments,
  size = 120,
  strokeWidth = 18,
  centerLabel,
  centerSubLabel,
}: Props) {
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const C = 2 * Math.PI * r;
  const total = segments.reduce((s, seg) => s + seg.value, 0);

  const center = (
    <>
      {centerLabel !== undefined && (
        <text
          x={cx}
          y={centerSubLabel ? cy - 4 : cy + 6}
          textAnchor="middle"
          fontSize={size * 0.14}
          fontWeight="bold"
          fill="#1e293b"
        >
          {centerLabel}
        </text>
      )}
      {centerSubLabel && (
        <text
          x={cx}
          y={cy + size * 0.1}
          textAnchor="middle"
          fontSize={size * 0.09}
          fill="#94a3b8"
        >
          {centerSubLabel}
        </text>
      )}
    </>
  );

  // Empty state – full gray ring
  if (total === 0) {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
        {center}
      </svg>
    );
  }

  let accum = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Track ring */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />

      {segments.map((seg, i) => {
        if (seg.value === 0) return null;
        const fraction = seg.value / total;
        const dashLen = fraction * C;
        const rotateAngle = accum * 360;
        accum += fraction;

        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashLen} ${C}`}
            strokeDashoffset={C / 4}
            transform={`rotate(${rotateAngle}, ${cx}, ${cy})`}
            strokeLinecap="butt"
          />
        );
      })}

      {center}
    </svg>
  );
}
