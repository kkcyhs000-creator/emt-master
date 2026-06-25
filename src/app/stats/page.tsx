"use client";

import Link from "next/link";
import { useWeeklyStats } from "@/lib/hooks/useWeeklyStats";
import { useProficiency } from "@/lib/hooks/useProficiency";
import { useBadges } from "@/lib/hooks/useBadges";
import { useSRS } from "@/lib/hooks/useSRS";
import { useStreak } from "@/lib/hooks/useStreak";
import { ActivityHeatmap } from "@/components/ui/ActivityHeatmap";
import { questions } from "@/lib/data/questions";
import { Subject } from "@/types";

const SUBJECTS = Object.values(Subject);

const SUBJECT_ICONS: Record<string, string> = {
  해부생리: "🫀",
  심전도: "📈",
  응급처치: "🚑",
  약리학: "💊",
  외상: "🩹",
  소아응급: "👶",
};

export default function StatsPage() {
  const { mounted: wMounted, getTotalAnswered, getHeatmapData } = useWeeklyStats();
  const { proficiency, mounted: pMounted } = useProficiency();
  const { badges, mounted: bMounted } = useBadges();
  const { getStats, mounted: sMounted } = useSRS();
  const { streak, mounted: stMounted } = useStreak();

  const isMounted = wMounted && pMounted && bMounted && sMounted && stMounted;

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 animate-pulse">불러오는 중...</p>
      </div>
    );
  }

  const totalAnswered = getTotalAnswered();
  const heatmapData = getHeatmapData();
  const srsStats = getStats(questions);
  const accuracy =
    totalAnswered === 0 ? 0 : Math.round((srsStats.mastered / questions.length) * 100);
  const studyDays = heatmapData.filter((d) => d.count > 0).length;
  const unlockedBadges = badges.filter((b) => b.unlocked);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10">
      <div className="max-w-md mx-auto space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-slate-400 hover:text-slate-600 text-sm">
            ← 홈
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-800">전체 통계</h1>
        </div>

        {/* Top numbers */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "학습 일수", value: `${studyDays}일`, icon: "📅" },
            { label: "총 문제", value: `${totalAnswered}개`, icon: "📝" },
            { label: "스트릭", value: `${streak.current}일`, icon: "🔥" },
          ].map(({ label, value, icon }) => (
            <div key={label} className="bg-white rounded-2xl border border-slate-100 p-3 text-center shadow-sm">
              <div className="text-2xl mb-1">{icon}</div>
              <div className="font-extrabold text-slate-800 text-lg">{value}</div>
              <div className="text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>

        {/* Subject proficiency bars */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            과목별 숙련도
          </h2>
          <div className="space-y-2.5">
            {SUBJECTS.map((s) => {
              const pct = proficiency[s] ?? 0;
              const isMaster = pct >= 100;
              const isGood = pct >= 80;
              return (
                <div key={s}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                      <span>{SUBJECT_ICONS[s]}</span>
                      <span>{s}</span>
                      {isMaster && <span className="text-xs bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full font-bold">마스터</span>}
                      {!isMaster && isGood && <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-bold">숙련</span>}
                    </div>
                    <span className="text-xs font-bold text-slate-500">{pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        isMaster ? "bg-emerald-400" : isGood ? "bg-blue-400" : "bg-amber-400"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              성취 뱃지
            </h2>
            <span className="text-xs text-slate-400">{unlockedBadges.length}/{badges.length} 획득</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`rounded-xl p-3 text-center border transition-all ${
                  b.unlocked
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-slate-100 bg-slate-50 opacity-40"
                }`}
              >
                <div className="text-3xl mb-1">{b.icon}</div>
                <div className="text-xs font-bold text-slate-700 leading-tight">{b.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity heatmap */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            학습 히트맵 (최근 12주)
          </h2>
          <ActivityHeatmap data={heatmapData} />
        </div>

        {/* SRS distribution */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            문제 학습 현황
          </h2>
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: "미학습", count: srsStats.unstudied, color: "text-slate-400" },
              { label: "학습중", count: srsStats.learning, color: "text-amber-500" },
              { label: "복습중", count: srsStats.reviewing, color: "text-blue-500" },
              { label: "마스터", count: srsStats.mastered, color: "text-emerald-500" },
            ].map(({ label, count, color }) => (
              <div key={label} className="bg-slate-50 rounded-xl py-3">
                <div className={`text-xl font-extrabold ${color}`}>{count}</div>
                <div className="text-xs text-slate-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
