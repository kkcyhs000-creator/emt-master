"use client";

import Link from "next/link";
import { useWeeklyStats } from "@/lib/hooks/useWeeklyStats";
import { useProficiency } from "@/lib/hooks/useProficiency";
import { Subject } from "@/types";

const SUBJECTS = Object.values(Subject);

export function WeeklyReport() {
  const { mounted, getThisWeekByDay, getWeekCount } = useWeeklyStats();
  const { proficiency } = useProficiency();

  if (!mounted) {
    return (
      <div className="h-28 bg-white border border-slate-100 rounded-2xl animate-pulse" />
    );
  }

  const thisWeek = getWeekCount(0);
  const lastWeek = getWeekCount(1);
  const growth = lastWeek === 0 ? null : Math.round(((thisWeek - lastWeek) / lastWeek) * 100);
  const weekDays = getThisWeekByDay();

  // Most-missed subject: lowest proficiency among studied subjects
  const studied = SUBJECTS.filter((s) => proficiency[s] !== undefined);
  const weakest =
    studied.length > 0
      ? studied.reduce((a, b) => (proficiency[a] ?? 0) <= (proficiency[b] ?? 0) ? a : b)
      : null;

  const maxCount = Math.max(...weekDays.map((d) => d.count), 1);
  const dayLabels = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          주간 리포트
        </h3>
        <Link href="/stats" className="text-xs text-blue-400 font-semibold hover:underline">
          전체 통계 →
        </Link>
      </div>

      {/* Mini bar chart */}
      <div className="flex items-end gap-1 h-10 mb-1">
        {weekDays.map((d, i) => {
          const h = d.count === 0 ? 4 : Math.max(8, (d.count / maxCount) * 40);
          const isToday = i === 6;
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-0.5">
              <div
                style={{ height: `${h}px` }}
                className={`w-full rounded-t-sm transition-all ${
                  isToday ? "bg-blue-500" : "bg-blue-200"
                }`}
              />
            </div>
          );
        })}
      </div>
      <div className="flex gap-1 mb-3">
        {weekDays.map((d, i) => {
          const jsDay = new Date(d.date + "T00:00:00").getDay();
          return (
            <div key={d.date} className="flex-1 text-center text-[9px] text-slate-300">
              {dayLabels[jsDay]}
            </div>
          );
        })}
      </div>

      {/* Summary row */}
      <div className="flex items-center gap-3 text-xs flex-wrap">
        <div className="flex items-center gap-1">
          <span className="text-slate-400">이번 주</span>
          <span className="font-bold text-slate-700">{thisWeek}문제</span>
        </div>
        {growth !== null && (
          <div className="flex items-center gap-1">
            <span className={growth >= 0 ? "text-emerald-500 font-bold" : "text-red-400 font-bold"}>
              {growth >= 0 ? `+${growth}%` : `${growth}%`}
            </span>
            <span className="text-slate-300">vs 지난주</span>
          </div>
        )}
        {weakest && (
          <div className="flex items-center gap-1 ml-auto">
            <span className="text-slate-300">취약 과목</span>
            <span className="font-bold text-red-400">{weakest}</span>
          </div>
        )}
      </div>
    </div>
  );
}
