"use client";

import { Suspense } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/lib/data/questions";
import { useSRS } from "@/lib/hooks/useSRS";
import { FlashcardSession } from "@/components/flashcard/FlashcardSession";

function ReviewContent() {
  const router = useRouter();
  const { getDueCards, mounted } = useSRS();

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 animate-pulse">불러오는 중...</p>
      </div>
    );
  }

  const dueCards = getDueCards(questions);

  if (dueCards.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-gradient-to-br from-slate-50 to-blue-50 px-4">
        <span className="text-6xl">🎉</span>
        <div className="text-center">
          <p className="text-2xl font-extrabold text-slate-800 mb-2">
            오늘은 복습 완료!
          </p>
          <p className="text-slate-500">
            모든 복습 문제를 마쳤어요. 내일 또 만나요.
          </p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="px-8 py-3 bg-blue-500 text-white rounded-2xl font-bold hover:bg-blue-600 active:scale-[0.98] transition-all"
        >
          홈으로
        </button>
      </div>
    );
  }

  return (
    <FlashcardSession
      initialQuestions={dueCards}
      sessionLabel="복습 세션"
    />
  );
}

export default function ReviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-slate-400 animate-pulse">불러오는 중...</p>
        </div>
      }
    >
      <ReviewContent />
    </Suspense>
  );
}
