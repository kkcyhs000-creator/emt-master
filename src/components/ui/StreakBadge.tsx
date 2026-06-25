"use client";

import { useStreak } from "@/lib/hooks/useStreak";

export function StreakBadge() {
  const { streak, mounted } = useStreak();

  if (!mounted) {
    return (
      <div className="h-8 w-32 rounded-full bg-slate-100 animate-pulse" />
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
        <span className="text-lg leading-none">🔥</span>
        <span className="font-extrabold text-orange-600 text-base leading-none">
          {streak.current}일
        </span>
        <span className="text-orange-400 text-xs font-medium">연속</span>
      </div>
      {streak.best > 0 && (
        <span className="text-xs text-slate-400">
          최고&nbsp;
          <span className="font-semibold text-slate-500">{streak.best}일</span>
        </span>
      )}
    </div>
  );
}
