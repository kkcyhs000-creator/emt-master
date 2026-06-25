"use client";

import { useState, useEffect, useCallback } from "react";

export interface Badge {
  id: string;
  icon: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt: string | null;
}

const BADGE_DEFS: Omit<Badge, "unlocked" | "unlockedAt">[] = [
  { id: "first_step",   icon: "🌱", name: "첫걸음",        description: "첫 번째 문제를 풀었어요" },
  { id: "passion",      icon: "🔥", name: "열정",           description: "3일 연속 학습 달성" },
  { id: "century",      icon: "💯", name: "백전백승",       description: "총 100문제 이상 풀었어요" },
  { id: "ecg_expert",   icon: "⚡", name: "심전도 전문가",  description: "심전도 과목 숙련도 100%" },
  { id: "emt_master",   icon: "🏆", name: "EMT 마스터",     description: "모든 과목 숙련도 80% 이상" },
  { id: "review_king",  icon: "📚", name: "복습왕",         description: "복습 문제 50개 이상 완료" },
];

const STORAGE_KEY = "emt_badges";

export function useBadges() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [newlyUnlocked, setNewlyUnlocked] = useState<Badge | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved: Record<string, { unlocked: boolean; unlockedAt: string | null }> = JSON.parse(raw);
        setBadges(
          BADGE_DEFS.map((def) => ({
            ...def,
            unlocked: saved[def.id]?.unlocked ?? false,
            unlockedAt: saved[def.id]?.unlockedAt ?? null,
          }))
        );
      } else {
        setBadges(BADGE_DEFS.map((def) => ({ ...def, unlocked: false, unlockedAt: null })));
      }
    } catch {
      setBadges(BADGE_DEFS.map((def) => ({ ...def, unlocked: false, unlockedAt: null })));
    }
    setMounted(true);
  }, []);

  const save = useCallback((list: Badge[]) => {
    const map: Record<string, { unlocked: boolean; unlockedAt: string | null }> = {};
    list.forEach((b) => { map[b.id] = { unlocked: b.unlocked, unlockedAt: b.unlockedAt }; });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch {}
  }, []);

  const tryUnlock = useCallback(
    (id: string) => {
      setBadges((prev) => {
        const badge = prev.find((b) => b.id === id);
        if (!badge || badge.unlocked) return prev;
        const now = new Date().toISOString();
        const updated = prev.map((b) =>
          b.id === id ? { ...b, unlocked: true, unlockedAt: now } : b
        );
        save(updated);
        const unlocked = updated.find((b) => b.id === id)!;
        setNewlyUnlocked(unlocked);
        return updated;
      });
    },
    [save]
  );

  const dismissPopup = useCallback(() => setNewlyUnlocked(null), []);

  const checkBadges = useCallback(
    (params: {
      totalAnswered: number;
      streak: number;
      proficiency: Record<string, number>;
      reviewCount: number;
    }) => {
      const { totalAnswered, streak, proficiency, reviewCount } = params;
      if (totalAnswered >= 1) tryUnlock("first_step");
      if (streak >= 3) tryUnlock("passion");
      if (totalAnswered >= 100) tryUnlock("century");
      if ((proficiency["심전도"] ?? 0) >= 100) tryUnlock("ecg_expert");
      const allSubjects = ["해부생리", "심전도", "응급처치", "약리학", "외상", "소아응급"];
      if (allSubjects.every((s) => (proficiency[s] ?? 0) >= 80)) tryUnlock("emt_master");
      if (reviewCount >= 50) tryUnlock("review_king");
    },
    [tryUnlock]
  );

  return { badges, newlyUnlocked, mounted, checkBadges, dismissPopup };
}
