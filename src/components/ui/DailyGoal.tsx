"use client";

import { useRef, useEffect, useState } from "react";
import { useTodayGoal } from "@/lib/hooks/useTodayGoal";

export function DailyGoal() {
  const { todayCount, DAILY_GOAL, isGoalReached, percentage, mounted } =
    useTodayGoal();

  // Detect the moment the goal is newly reached (not already reached on mount)
  const prevCountRef = useRef<number | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    if (
      prevCountRef.current !== null &&
      prevCountRef.current < DAILY_GOAL &&
      todayCount >= DAILY_GOAL
    ) {
      setShowCelebration(true);
      const t = setTimeout(() => setShowCelebration(false), 3000);
      return () => clearTimeout(t);
    }
    prevCountRef.current = todayCount;
  }, [todayCount, DAILY_GOAL, mounted]);

  if (!mounted) {
    return (
      <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-4 animate-pulse">
        <div className="h-4 bg-slate-100 rounded mb-3" />
        <div className="h-3 bg-slate-100 rounded" />
      </div>
    );
  }

  return (
    <div
      className={`w-full bg-white rounded-2xl border shadow-sm p-4 transition-all duration-300 ${
        isGoalReached
          ? "border-yellow-300 shadow-yellow-100"
          : "border-slate-100"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-sm font-semibold text-slate-600">
          오늘의 목표
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-extrabold text-slate-700">
            {todayCount}
          </span>
          <span className="text-slate-300 text-xs">/</span>
          <span className="text-xs text-slate-400 font-medium">
            {DAILY_GOAL}문제
          </span>
          {isGoalReached && (
            <span className="text-xs font-bold text-yellow-500 ml-1">완료!</span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isGoalReached
              ? "bg-gradient-to-r from-yellow-400 to-orange-400"
              : percentage >= 70
              ? "bg-gradient-to-r from-blue-400 to-blue-500"
              : "bg-blue-400"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Percentage label */}
      <div className="flex items-center justify-between mt-1.5">
        <span className="text-xs text-slate-300">{percentage}%</span>
        {!isGoalReached && (
          <span className="text-xs text-slate-300">
            {DAILY_GOAL - todayCount}문제 남음
          </span>
        )}
      </div>

      {/* Celebration overlay */}
      {(showCelebration || (isGoalReached && prevCountRef.current === null)) && (
        <div className="mt-2 text-center">
          <p className="text-sm font-extrabold text-orange-500 animate-bounce">
            🎉 오늘 목표 달성! 대단해요!
          </p>
        </div>
      )}
    </div>
  );
}
