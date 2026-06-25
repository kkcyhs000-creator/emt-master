"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "emt_today";
export const DAILY_GOAL = 20;

interface TodayData {
  date: string; // YYYY-MM-DD
  count: number;
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

export function useTodayGoal() {
  const [data, setData] = useState<TodayData>({ date: "", count: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const today = todayStr();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: TodayData = JSON.parse(raw);
        if (parsed.date === today) {
          setData(parsed);
        } else {
          // New day — reset
          const fresh = { date: today, count: 0 };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
          setData(fresh);
        }
      } else {
        const fresh = { date: today, count: 0 };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        setData(fresh);
      }
    } catch {}
    setMounted(true);
  }, []);

  const addCount = useCallback((n = 1) => {
    const today = todayStr();
    setData((prev) => {
      const newCount = prev.date === today ? prev.count + n : n;
      const next: TodayData = { date: today, count: newCount };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const isGoalReached = data.count >= DAILY_GOAL;
  const percentage = Math.min(Math.round((data.count / DAILY_GOAL) * 100), 100);

  return { todayCount: data.count, DAILY_GOAL, addCount, isGoalReached, percentage, mounted };
}
