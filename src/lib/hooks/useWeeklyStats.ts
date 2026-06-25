"use client";

import { useState, useEffect, useCallback } from "react";

// Stored as { [YYYY-MM-DD]: count }
type DayMap = Record<string, number>;

const STORAGE_KEY = "emt_daily_counts";
const REVIEW_KEY = "emt_review_count";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function dateStr(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export function useWeeklyStats() {
  const [dayMap, setDayMap] = useState<DayMap>({});
  const [reviewCount, setReviewCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDayMap(JSON.parse(raw));
      const rc = localStorage.getItem(REVIEW_KEY);
      if (rc) setReviewCount(parseInt(rc, 10) || 0);
    } catch {}
    setMounted(true);
  }, []);

  const recordAnswer = useCallback((isReview = false) => {
    const today = todayStr();
    setDayMap((prev) => {
      const updated = { ...prev, [today]: (prev[today] ?? 0) + 1 };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch {}
      return updated;
    });
    if (isReview) {
      setReviewCount((prev) => {
        const next = prev + 1;
        try { localStorage.setItem(REVIEW_KEY, String(next)); } catch {}
        return next;
      });
    }
  }, []);

  const getTotalAnswered = useCallback((): number => {
    return Object.values(dayMap).reduce((s, c) => s + c, 0);
  }, [dayMap]);

  const getWeekCount = useCallback((weeksAgo = 0): number => {
    let total = 0;
    for (let i = 0; i < 7; i++) {
      const d = dateStr(weeksAgo * 7 + i);
      total += dayMap[d] ?? 0;
    }
    return total;
  }, [dayMap]);

  const getThisWeekByDay = useCallback((): { date: string; count: number }[] => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = dateStr(6 - i);
      return { date: d, count: dayMap[d] ?? 0 };
    });
  }, [dayMap]);

  // Returns last 12 weeks of data for heatmap (84 days)
  const getHeatmapData = useCallback((): { date: string; count: number }[] => {
    return Array.from({ length: 84 }, (_, i) => {
      const d = dateStr(83 - i);
      return { date: d, count: dayMap[d] ?? 0 };
    });
  }, [dayMap]);

  return {
    mounted,
    dayMap,
    reviewCount,
    recordAnswer,
    getTotalAnswered,
    getWeekCount,
    getThisWeekByDay,
    getHeatmapData,
  };
}
