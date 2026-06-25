"use client";

import { useState, useEffect, useCallback } from "react";
import { Question, SRSCard } from "@/types";

const STORAGE_KEY = "emt_srs";

// Intervals per stage (days until next review)
const INTERVALS: Record<1 | 2 | 3, number> = {
  1: 1,   // stage 1 → review in 1 day
  2: 7,   // stage 2 → review in 7 days
  3: 30,  // stage 3 → review in 30 days
};
const WRONG_INTERVAL = 3; // any wrong during review → 3 days, regress to stage 1

type SRSStore = Record<string, SRSCard>;

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function addDays(date: string, days: number): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function makeCard(questionId: string): SRSCard {
  return { questionId, stage: 0, lastStudied: null, nextReview: null, totalCorrect: 0, totalWrong: 0 };
}

function advance(card: SRSCard, correct: boolean): SRSCard {
  const today = todayStr();

  // Already mastered → no-op
  if (card.stage === 4) return card;

  // ── First encounter (stage 0) ──
  if (card.stage === 0) {
    if (correct) {
      // First-time correct → jump to stage 2 (skip the 1-day review)
      return { ...card, stage: 2, lastStudied: today, nextReview: addDays(today, INTERVALS[2]), totalCorrect: card.totalCorrect + 1 };
    }
    return { ...card, stage: 1, lastStudied: today, nextReview: addDays(today, INTERVALS[1]), totalWrong: card.totalWrong + 1 };
  }

  // ── Review stages (1, 2, 3) ──
  if (correct) {
    const next = (card.stage + 1) as 0 | 1 | 2 | 3 | 4;
    if (next === 4) {
      // Mastered!
      return { ...card, stage: 4, lastStudied: today, nextReview: null, totalCorrect: card.totalCorrect + 1 };
    }
    return {
      ...card,
      stage: next,
      lastStudied: today,
      nextReview: addDays(today, INTERVALS[next as 1 | 2 | 3]),
      totalCorrect: card.totalCorrect + 1,
    };
  }

  // Wrong during review → regress to stage 1, 3-day interval
  return { ...card, stage: 1, lastStudied: today, nextReview: addDays(today, WRONG_INTERVAL), totalWrong: card.totalWrong + 1 };
}

export function useSRS() {
  const [store, setStore] = useState<SRSStore>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setStore(JSON.parse(raw));
    } catch {}
    setMounted(true);
  }, []);

  const recordAnswer = useCallback((questionId: string, correct: boolean) => {
    setStore((prev) => {
      const card = prev[questionId] ?? makeCard(questionId);
      const updated = advance(card, correct);
      const next = { ...prev, [questionId]: updated };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const getDueCards = useCallback(
    (allQuestions: Question[]): Question[] => {
      const today = todayStr();
      return allQuestions.filter((q) => {
        const c = store[q.id];
        if (!c || c.stage === 0 || c.stage === 4) return false;
        return c.nextReview !== null && c.nextReview <= today;
      });
    },
    [store]
  );

  const getStats = useCallback(
    (allQuestions: Question[]) => {
      const counts = { unstudied: 0, learning: 0, reviewing: 0, mastered: 0 };
      for (const q of allQuestions) {
        const stage = store[q.id]?.stage ?? 0;
        if (stage === 0) counts.unstudied++;
        else if (stage === 1) counts.learning++;
        else if (stage === 2 || stage === 3) counts.reviewing++;
        else counts.mastered++;
      }
      return counts;
    },
    [store]
  );

  const getCard = useCallback(
    (questionId: string): SRSCard => store[questionId] ?? makeCard(questionId),
    [store]
  );

  return { recordAnswer, getDueCards, getStats, getCard, mounted };
}
