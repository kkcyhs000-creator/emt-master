"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Level, Subject, QuizMode } from "@/types";
import { questions } from "@/lib/data/questions";
import { subjectColors } from "@/lib/utils";
import { StreakBadge } from "@/components/ui/StreakBadge";
import { DDayCard } from "@/components/ui/DDayCard";
import { DailyGoal } from "@/components/ui/DailyGoal";
import { ReviewSection } from "@/components/ui/ReviewSection";
import { WeeklyReport } from "@/components/ui/WeeklyReport";
import { useProficiency } from "@/lib/hooks/useProficiency";

const SUBJECT_LIST = [
  { value: Subject.ANATOMY, icon: "🫀" },
  { value: Subject.ECG, icon: "📈" },
  { value: Subject.FIRST_AID, icon: "🚑" },
  { value: Subject.PHARMACOLOGY, icon: "💊" },
  { value: Subject.TRAUMA, icon: "🩹" },
  { value: Subject.PEDIATRIC, icon: "👶" },
];

export default function HomePage() {
  const router = useRouter();
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const { getProficiency, mounted: profMounted } = useProficiency();

  const filteredCount = selectedLevel
    ? questions.filter(
        (q) =>
          q.level.includes(selectedLevel) &&
          (selectedSubject === null || q.subject === selectedSubject)
      ).length
    : 0;

  const handleStart = (mode: QuizMode) => {
    if (!selectedLevel) return;
    const params = new URLSearchParams({ level: selectedLevel });
    if (selectedSubject) params.set("subject", selectedSubject);

    if (mode === QuizMode.FLASHCARD) {
      router.push(`/flashcard?${params.toString()}`);
    }
  };

  return (
    <main className="flex flex-col items-center min-h-screen px-4 py-12 bg-gradient-to-br from-slate-50 to-blue-50">
      {/* ── Header ── */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-red-500 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          <span>🚨</span>
          <span>응급구조사 국가시험 대비</span>
        </div>
        <h1 className="text-5xl font-extrabold text-slate-800 tracking-tight mb-3">
          EMT 마스터
        </h1>
        <p className="text-slate-500 text-lg">
          플래시카드로 빠르게 핵심 개념을 익히세요
        </p>
      </div>

      {/* ── Stats bar: streak + D-day ── */}
      <div className="w-full max-w-md mb-3">
        <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-3">
          <StreakBadge />
          <DDayCard />
        </div>
      </div>

      {/* ── Review section (due cards + donut chart) ── */}
      <div className="w-full max-w-md mb-3">
        <ReviewSection />
      </div>

      {/* ── Daily goal ── */}
      <div className="w-full max-w-md mb-3">
        <DailyGoal />
      </div>

      {/* ── Weekly report ── */}
      <div className="w-full max-w-md mb-8">
        <WeeklyReport />
      </div>

      {/* ── Step 1: Level ── */}
      <div className="w-full max-w-md mb-8">
        <SectionLabel step={1} text="응시 등급 선택" />
        <div className="grid grid-cols-2 gap-3">
          {[Level.LEVEL_1, Level.LEVEL_2].map((level) => (
            <button
              key={level}
              onClick={() => {
                setSelectedLevel(level);
                setSelectedSubject(null);
              }}
              className={`
                py-5 rounded-2xl border-2 font-bold text-lg transition-all duration-200
                ${
                  selectedLevel === level
                    ? "border-blue-500 bg-blue-500 text-white shadow-lg shadow-blue-200 scale-105"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:shadow-md"
                }
              `}
            >
              <div className="text-3xl mb-1">
                {level === Level.LEVEL_1 ? "🥇" : "🥈"}
              </div>
              응급구조사 {level}
            </button>
          ))}
        </div>
      </div>

      {/* ── Step 2: Subject ── */}
      {selectedLevel && (
        <div className="w-full max-w-md mb-8">
          <SectionLabel step={2} text="과목 선택" />

          {/* 전체 버튼 */}
          <button
            onClick={() => setSelectedSubject(null)}
            className={`w-full py-3 rounded-2xl border-2 font-bold text-sm mb-3 transition-all duration-150 ${
              selectedSubject === null
                ? "border-blue-500 bg-blue-500 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
            }`}
          >
            📚 전체 과목 ({filteredCount}문제)
          </button>

          {/* Subject grid */}
          <div className="grid grid-cols-3 gap-2">
            {SUBJECT_LIST.map(({ value, icon }) => {
              const count = questions.filter(
                (q) =>
                  q.subject === value &&
                  q.level.includes(selectedLevel as Level)
              ).length;
              const isSelected = selectedSubject === value;
              return (
                <button
                  key={value}
                  onClick={() => setSelectedSubject(value)}
                  className={`
                    border-2 rounded-xl p-3 text-center transition-all duration-150
                    ${
                      isSelected
                        ? "border-blue-500 bg-blue-500 text-white shadow-md scale-105"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:shadow-sm"
                    }
                  `}
                >
                  <div className="text-2xl mb-1">{icon}</div>
                  <div className="text-xs font-semibold">{value}</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      isSelected ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {count}문제
                  </div>
                  {profMounted && (
                    <div className="w-full mt-1.5">
                      <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${getProficiency(value)}%` }}
                          className={`h-full rounded-full transition-all ${
                            isSelected ? "bg-white/60" : "bg-blue-400"
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected badge */}
          {selectedSubject && (
            <div className="mt-2 text-center">
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${subjectColors[selectedSubject]}`}
              >
                선택됨: {selectedSubject} ({filteredCount}문제)
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── Step 3: Mode ── */}
      {selectedLevel && (
        <div className="w-full max-w-md">
          <SectionLabel step={3} text="학습 모드 선택" />
          <div className="space-y-3">
            {[
              {
                mode: QuizMode.FLASHCARD,
                icon: "🃏",
                label: "플래시카드",
                desc: "카드를 뒤집어 개념 확인",
                ready: true,
              },
              {
                mode: QuizMode.OX_QUIZ,
                icon: "❓",
                label: "OX 퀴즈",
                desc: "빠른 O/X 판단 연습",
                ready: false,
              },
              {
                mode: QuizMode.MOCK_EXAM,
                icon: "📝",
                label: "모의고사",
                desc: "실전처럼 풀어보기",
                ready: false,
              },
            ].map(({ mode, icon, label, desc, ready }) => (
              <button
                key={label}
                onClick={() => ready && handleStart(mode)}
                disabled={!ready}
                className={`
                  w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-200
                  ${
                    ready
                      ? "bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md"
                      : "bg-slate-50 border border-slate-100 opacity-50 cursor-not-allowed"
                  }
                `}
              >
                <span className="text-3xl">{icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{label}</span>
                    {!ready && (
                      <span className="text-xs bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full">
                        준비 중
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-slate-400">{desc}</div>
                </div>
                {ready && (
                  <span className="text-slate-300 text-xl font-bold">›</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {!selectedLevel && (
        <p className="mt-4 text-slate-400 text-sm animate-pulse">
          위에서 등급을 선택하면 학습을 시작할 수 있습니다
        </p>
      )}

      <footer className="mt-16 text-center text-xs text-slate-300">
        EMT 마스터 · 응급구조사 시험 대비 학습 앱
      </footer>
    </main>
  );
}

function SectionLabel({ step, text }: { step: number; text: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
        {step}
      </span>
      <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
        {text}
      </span>
    </div>
  );
}
