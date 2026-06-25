"use client";

interface DayData {
  date: string;
  count: number;
}

interface Props {
  data: DayData[]; // 84 days, oldest first
}

function countToColor(count: number): string {
  if (count === 0) return "#f1f5f9";
  if (count < 5) return "#bfdbfe";
  if (count < 10) return "#60a5fa";
  if (count < 20) return "#3b82f6";
  return "#1d4ed8";
}

export function ActivityHeatmap({ data }: Props) {
  // Group into 12 columns of 7 rows (week columns, oldest left)
  const weeks: DayData[][] = [];
  for (let w = 0; w < 12; w++) {
    weeks.push(data.slice(w * 7, w * 7 + 7));
  }

  const cellSize = 12;
  const gap = 3;
  const cols = 12;
  const rows = 7;
  const width = cols * (cellSize + gap) - gap;
  const height = rows * (cellSize + gap) - gap;
  const dayLabels = ["일", "", "화", "", "목", "", "토"];

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-2 items-start">
        {/* Day labels */}
        <div className="flex flex-col gap-0.5 pt-0.5">
          {dayLabels.map((l, i) => (
            <div
              key={i}
              style={{ height: `${cellSize}px`, lineHeight: `${cellSize}px`, marginBottom: `${gap}px` }}
              className="text-[9px] text-slate-300 w-3 text-right"
            >
              {l}
            </div>
          ))}
        </div>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {weeks.map((week, wi) =>
            week.map((day, di) => {
              const x = wi * (cellSize + gap);
              const y = di * (cellSize + gap);
              return (
                <rect
                  key={day.date}
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  rx={2}
                  fill={countToColor(day.count)}
                >
                  <title>{day.date}: {day.count}문제</title>
                </rect>
              );
            })
          )}
        </svg>
      </div>
      {/* Legend */}
      <div className="flex items-center gap-1 mt-2 text-[9px] text-slate-300">
        <span>적음</span>
        {[0, 3, 7, 15, 25].map((c) => (
          <div
            key={c}
            style={{ width: 10, height: 10, backgroundColor: countToColor(c), borderRadius: 2 }}
          />
        ))}
        <span>많음</span>
      </div>
    </div>
  );
}
