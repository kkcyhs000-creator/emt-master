"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "emt_streak";

export interface StreakData {
  current: number;
  best: number;
  lastStudyDate: string | null; // YYYY-MM-DD
}

const DEFAULT: StreakData = { current: 0, best: 0, lastStudyDate: null };

function getDateStr(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

export function useStreak() {
  const [data, setData] = useState<StreakData>(DEFAULT);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setData(JSON.parse(raw));
    } catch {}
    setMounted(true);
  }, []);

  const recordStudy = useCallback(() => {
    const today = getDateStr(0);
    const yesterday = getDateStr(-1);

    setData((prev) => {
      // Already recorded today → no change
      if (prev.lastStudyDate === today) return prev;

      const newCurrent =
        prev.lastStudyDate === yesterday ? prev.current + 1 : 1;

      const next: StreakData = {
        current: newCurrent,
        best: Math.max(newCurrent, prev.best),
        lastStudyDate: today,
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return { streak: data, recordStudy, mounted };
}
