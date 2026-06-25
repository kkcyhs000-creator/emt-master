/**
 * localStorage → Supabase 마이그레이션
 * 로그인 성공 직후 한 번만 실행합니다.
 * 완료 후 localStorage에 "emt_migrated" 플래그를 남겨 중복 실행을 방지합니다.
 */

import { createClient } from "@supabase/supabase-js";

// any-typed client for migration (avoids strict generic inference issues)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db: any = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const MIGRATED_KEY = "emt_migrated";

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function migrateSRS(userId: string) {
  type SRSCard = {
    stage: 0 | 1 | 2 | 3 | 4;
    nextReview: string | null;
    lastStudied: string | null;
    totalCorrect: number;
    totalWrong: number;
  };
  const srsMap = readJSON<Record<string, SRSCard>>("emt_srs");
  if (!srsMap) return;

  const rows = Object.entries(srsMap).map(([question_id, card]) => ({
    user_id: userId,
    question_id,
    srs_stage: card.stage,
    next_review_date: card.nextReview ?? null,
    last_answered: card.lastStudied ?? null,
    total_correct: card.totalCorrect ?? 0,
    total_wrong: card.totalWrong ?? 0,
  }));

  if (rows.length > 0) {
    const { error } = await db
      .from("question_progress")
      .upsert(rows, { onConflict: "user_id,question_id" });
    if (error) console.warn("[migrate] SRS 오류:", error.message);
  }
}

async function migrateStreak(userId: string) {
  type StreakData = { current: number; best: number; lastStudyDate: string | null };
  const streak = readJSON<StreakData>("emt_streak");
  if (!streak) return;

  const { error } = await db.from("streaks").upsert(
    {
      user_id: userId,
      current_streak: streak.current,
      max_streak: streak.best,
      last_study_date: streak.lastStudyDate,
    },
    { onConflict: "user_id" }
  );
  if (error) console.warn("[migrate] 스트릭 오류:", error.message);
}

async function migrateBadges(userId: string) {
  type BadgeSaved = { unlocked: boolean; unlockedAt: string | null };
  const badgeMap = readJSON<Record<string, BadgeSaved>>("emt_badges");
  if (!badgeMap) return;

  const rows = Object.entries(badgeMap)
    .filter(([, v]) => v.unlocked)
    .map(([badge_type, v]) => ({
      user_id: userId,
      badge_type,
      earned_at: v.unlockedAt ?? new Date().toISOString(),
    }));

  if (rows.length > 0) {
    const { error } = await db
      .from("badges")
      .upsert(rows, { onConflict: "user_id,badge_type" });
    if (error) console.warn("[migrate] 뱃지 오류:", error.message);
  }
}

async function migrateStudyLogs(userId: string) {
  const dayMap = readJSON<Record<string, number>>("emt_daily_counts");
  if (!dayMap) return;

  for (const [date, questions_solved] of Object.entries(dayMap)) {
    if (questions_solved <= 0) continue;
    const { error } = await db.from("study_logs").upsert(
      { user_id: userId, date, questions_solved, correct_count: 0 },
      { onConflict: "user_id,date" }
    );
    if (error) console.warn("[migrate] study_logs 오류:", error.message);
  }
}

async function migrateExamDate(userId: string) {
  const examDate = localStorage.getItem("emt_dday");
  if (!examDate) return;

  const { error } = await db.from("users").update({ exam_date: examDate }).eq("id", userId);
  if (error) console.warn("[migrate] exam_date 오류:", error.message);
}

// ── 메인 마이그레이션 함수 ────────────────────────────────

export async function migrateLocalStorageToSupabase(userId: string): Promise<void> {
  if (localStorage.getItem(MIGRATED_KEY) === userId) return;

  console.log("[migrate] localStorage → Supabase 마이그레이션 시작");

  await Promise.allSettled([
    migrateSRS(userId),
    migrateStreak(userId),
    migrateBadges(userId),
    migrateStudyLogs(userId),
    migrateExamDate(userId),
  ]);

  localStorage.setItem(MIGRATED_KEY, userId);
  console.log("[migrate] 완료");
}

export function isMigrated(userId: string): boolean {
  return localStorage.getItem(MIGRATED_KEY) === userId;
}
