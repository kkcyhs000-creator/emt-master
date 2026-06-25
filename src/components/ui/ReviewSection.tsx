"use client";

import Link from "next/link";
import { useSRS } from "@/lib/hooks/useSRS";
import { questions } from "@/lib/data/questions";
import { DonutChart } from "./DonutChart";

const STAGE_INFO = [
  { label: "미학습",  key: "unstudied",  color: "#cbd5e1", dot: "bg-slate-300" },
  { label: "학습중",  key: "learning",   color: "#fbbf24", dot: "bg-amber-400" },
  { label: "복습중",  key: "reviewing",  color: "#60a5fa", dot: "bg-blue-400"  },
  { label: "마스터",  key: "mastered",   color: "#34d399", dot: "bg-emerald-400" },
] as const;

export function ReviewSection() {
  const { getDueCards, getStats, mounted } = useSRS();

  if (!mounted) {
    return (
      <div className="w-full max-w-md space-y-3">
        <div className="h-20 bg-white border border-slate-100 rounded-2xl animate-pulse" />
        <div className="h-32 bg-white border border-slate-100 rounded-2xl animate-pulse" />
      </div>
    );
  }

  const allQ = questions;
  const dueCards = getDueCards(allQ);
  const stats = getStats(allQ);
  const total = allQ.length;
  const masteredPct = total > 0 ? Math.round((stats.mastered / total) * 100) : 0;

  return (
    <div className="w-full max-w-md space-y-3">
      {/* ── Review due card ── */}
      <div
        className={`bg-white border rounded-2xl p-4 shadow-sm transition-colors ${
          dueCards.length > 0 ? "border-red-200" : "border-slate-100"
        }`}
      >
        {dueCards.length > 0 ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="shrink-0 bg-red-500 text-white text-xs font-extrabold px-2 py-0.5 rounded-full">
                  {dueCards.length}개
                </span>
                <span className="font-bold text-slate-700 text-sm truncate">
                  오늘 복습할 문제
                </span>
              </div>
              <p className="text-xs text-slate-400">망각하기 전에 복습해요! 🧠</p>
            </div>
            <Link
              href="/review"
              className="shrink-0 px-4 py-2 bg-red-500 text-white rounded-xl font-bold text-sm hover:bg-red-600 active:scale-95 transition-all"
            >
              복습하기 →
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎉</span>
            <div>
              <p className="font-bold text-slate-700 text-sm">오늘은 복습 없어요</p>
              <p className="text-xs text-slate-400">새로운 문제를 학습해보세요!</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Progress chart ── */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
          학습 현황 — 전체 {total}문제
        </h3>
        <div className="flex items-center gap-5">
          {/* Donut */}
          <div className="shrink-0">
            <DonutChart
              size={100}
              strokeWidth={16}
              segments={[
                { label: "미학습", value: stats.unstudied, color: "#cbd5e1" },
                { label: "학습중", value: stats.learning,  color: "#fbbf24" },
                { label: "복습중", value: stats.reviewing, color: "#60a5fa" },
                { label: "마스터", value: stats.mastered,  color: "#34d399" },
              ]}
              centerLabel={`${masteredPct}%`}
              centerSubLabel="마스터"
            />
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-2">
            {STAGE_INFO.map(({ label, key, dot }) => {
              const count = stats[key];
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={key} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${dot} shrink-0`} />
                  <span className="text-xs text-slate-500 flex-1">{label}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-700 w-4 text-right">
                      {count}
                    </span>
                    <span className="text-xs text-slate-300">({pct}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stage progress bar */}
        {total > 0 && (
          <div className="mt-3 w-full h-2 rounded-full overflow-hidden flex bg-slate-100">
            {(["unstudied", "learning", "reviewing", "mastered"] as const).map(
              (key, i) => {
                const count = stats[key];
                if (count === 0) return null;
                const w = (count / total) * 100;
                return (
                  <div
                    key={key}
                    style={{ width: `${w}%`, backgroundColor: STAGE_INFO[i].color }}
                    className="h-full transition-all duration-500"
                  />
                );
              }
            )}
          </div>
        )}
      </div>
    </div>
  );
}
