"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "emt_dday";

function calcDaysRemaining(dateStr: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / 86_400_000);
}

export function useDDay() {
  const [examDate, setExamDate] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setExamDate(raw);
    } catch {}
    setMounted(true);
  }, []);

  const saveExamDate = (date: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, date);
    } catch {}
    setExamDate(date);
  };

  const clearExamDate = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setExamDate(null);
  };

  const daysRemaining = examDate ? calcDaysRemaining(examDate) : null;

  return { examDate, daysRemaining, saveExamDate, clearExamDate, mounted };
}
