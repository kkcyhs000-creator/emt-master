"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Level, Subject } from "@/types";
import {
  getQuestionsByLevel,
  getQuestionsByLevelAndSubject,
} from "@/lib/data/questions";
import { FlashcardSession } from "@/components/flashcard/FlashcardSession";

function FlashcardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const levelParam = searchParams.get("level") as Level | null;
  const subjectParam = searchParams.get("subject") as Subject | null;

  const validLevel = levelParam && Object.values(Level).includes(levelParam);
  const validSubject =
    subjectParam && Object.values(Subject).includes(subjectParam);

  if (!validLevel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
        <p className="text-slate-500 text-lg">잘못된 접근입니다.</p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 bg-blue-500 text-white rounded-2xl font-bold hover:bg-blue-600 transition-colors"
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  }

  const questions = validSubject
    ? getQuestionsByLevelAndSubject(levelParam as Level, subjectParam as Subject)
    : getQuestionsByLevel(levelParam as Level);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
        <p className="text-slate-500 text-lg">해당 조건의 문제가 없습니다.</p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 bg-blue-500 text-white rounded-2xl font-bold hover:bg-blue-600 transition-colors"
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  }

  return <FlashcardSession initialQuestions={questions} />;
}

export default function FlashcardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-slate-400 animate-pulse">불러오는 중...</p>
        </div>
      }
    >
      <FlashcardContent />
    </Suspense>
  );
}
