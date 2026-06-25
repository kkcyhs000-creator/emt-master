"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Question } from "@/types";
import { FlashCard } from "./FlashCard";
import { ResultScreen } from "./ResultScreen";
import { useTodayGoal } from "@/lib/hooks/useTodayGoal";
import { useStreak } from "@/lib/hooks/useStreak";
import { useSRS } from "@/lib/hooks/useSRS";
import { useProficiency } from "@/lib/hooks/useProficiency";
import { useBadges } from "@/lib/hooks/useBadges";
import { useWeeklyStats } from "@/lib/hooks/useWeeklyStats";
import { BadgePopup } from "@/components/ui/BadgePopup";

type KnowStatus = "known" | "unknown" | null;

interface Props {
  initialQuestions: Question[];
  sessionLabel?: string; // e.g. "복습 세션"
}

export function FlashcardSession({ initialQuestions, sessionLabel }: Props) {
  const router = useRouter();
  const { addCount } = useTodayGoal();
  const { recordStudy, streak } = useStreak();
  const { recordAnswer } = useSRS();
  const { updateProficiency, getAllProficiency } = useProficiency();
  const { checkBadges, newlyUnlocked, dismissPopup } = useBadges();
  const { recordAnswer: recordWeeklyAnswer, getTotalAnswered, reviewCount } = useWeeklyStats();

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(initialQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [results, setResults] = useState<KnowStatus[]>(
    new Array(initialQuestions.length).fill(null)
  );
  const [isDone, setIsDone] = useState(false);

  const total = sessionQuestions.length;
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;
  const judgedCount = results.filter((r) => r !== null).length;

  const goToCard = useCallback(
    (index: number) => {
      setCurrentIndex(index);
      setIsFlipped(false);
    },
    []
  );

  const handlePrev = () => {
    if (currentIndex > 0) goToCard(currentIndex - 1);
  };

  const handleNext = () => {
    if (currentIndex < total - 1) goToCard(currentIndex + 1);
  };

  const handleJudge = (status: "known" | "unknown") => {
    const correct = status === "known";
    addCount(1);
    recordStudy();
    recordAnswer(currentQuestion.id, correct);
    updateProficiency(currentQuestion.subject, correct);
    recordWeeklyAnswer(sessionLabel === "복습 세션");

    const proficiency = getAllProficiency();
    const totalAnswered = getTotalAnswered() + 1;
    checkBadges({ totalAnswered, streak: streak.current + 1, proficiency, reviewCount });

    const newResults = [...results];
    newResults[currentIndex] = status;
    setResults(newResults);

    const isLast = currentIndex === total - 1;
    if (isLast) {
      setIsDone(true);
    } else {
      goToCard(currentIndex + 1);
    }
  };

  const handleRetryUnknown = () => {
    const unknownQuestions = sessionQuestions.filter((_, i) => results[i] === "unknown");
    if (unknownQuestions.length === 0) return;
    setSessionQuestions(unknownQuestions);
    setCurrentIndex(0);
    setIsFlipped(false);
    setResults(new Array(unknownQuestions.length).fill(null));
    setIsDone(false);
  };

  if (isDone) {
    return (
      <>
      <BadgePopup badge={newlyUnlocked} onDismiss={dismissPopup} />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col items-center pt-8 pb-16">
        <div className="w-full max-w-md px-4 mb-6 text-center">
          <h1 className="text-2xl font-extrabold text-slate-800">
            {sessionLabel ? `${sessionLabel} 결과` : "학습 결과"}
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {sessionQuestions.length}문제 완료
          </p>
        </div>
        <ResultScreen
          questions={sessionQuestions}
          results={results}
          onRetryUnknown={handleRetryUnknown}
          onHome={() => router.push("/")}
        />
      </div>
      </>
    );
  }

  const currentQuestion = sessionQuestions[currentIndex];

  return (
    <>
    <BadgePopup badge={newlyUnlocked} onDismiss={dismissPopup} />
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* ── Top bar ── */}
      <div className="w-full max-w-md mx-auto px-4 pt-6 pb-3">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => router.push("/")}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-white transition-colors"
          >
            ← 나가기
          </button>
          <span className="text-sm font-bold text-slate-600">
            {sessionLabel && (
              <span className="text-red-400 mr-1.5 text-xs font-semibold bg-red-50 px-1.5 py-0.5 rounded-full">
                {sessionLabel}
              </span>
            )}
            {currentIndex + 1}
            <span className="text-slate-300 font-normal"> / {total}</span>
          </span>
          <span className="text-xs font-semibold text-slate-400">
            ✓ {judgedCount}개 답변
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dot indicators (show up to 18) */}
        {total <= 18 && (
          <div className="flex gap-1 mt-2 justify-center flex-wrap">
            {sessionQuestions.map((_, i) => (
              <button
                key={i}
                onClick={() => goToCard(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentIndex
                    ? "bg-blue-500 w-4"
                    : results[i] === "known"
                    ? "bg-emerald-400"
                    : results[i] === "unknown"
                    ? "bg-red-400"
                    : "bg-slate-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Card ── */}
      <div className="flex-1 flex flex-col items-center px-4">
        <div className="w-full max-w-md">
          <FlashCard
            question={currentQuestion}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped((f) => !f)}
          />
        </div>

        {/* ── Judge buttons (appear after flip) ── */}
        <div className="w-full max-w-md mt-4 min-h-[80px]">
          {isFlipped ? (
            <div className="flex gap-3 animate-in fade-in duration-200">
              <button
                onClick={() => handleJudge("unknown")}
                className="flex-1 py-4 rounded-2xl bg-red-50 border-2 border-red-200 text-red-500 font-bold text-base hover:bg-red-100 active:scale-[0.97] transition-all"
              >
                😅 몰랐어요
              </button>
              <button
                onClick={() => handleJudge("known")}
                className="flex-1 py-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-600 font-bold text-base hover:bg-emerald-100 active:scale-[0.97] transition-all"
              >
                😊 알았어요
              </button>
            </div>
          ) : (
            <p className="text-center text-slate-300 text-sm pt-6">
              카드를 탭하면 정답을 확인할 수 있어요
            </p>
          )}
        </div>

        {/* ── Prev / Next navigation ── */}
        <div className="w-full max-w-md flex items-center justify-between mt-4 mb-8">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ← 이전
          </button>

          <span className="text-xs text-slate-300">
            {currentIndex === total - 1 ? "마지막 카드" : ""}
          </span>

          <button
            onClick={handleNext}
            disabled={currentIndex === total - 1}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            다음 →
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
