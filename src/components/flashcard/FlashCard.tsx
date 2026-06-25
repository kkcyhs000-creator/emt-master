"use client";

import { Question, Subject } from "@/types";
import { subjectColors } from "@/lib/utils";

interface Props {
  question: Question;
  isFlipped: boolean;
  onFlip: () => void;
}

const SUBJECT_ICONS: Record<Subject, string> = {
  [Subject.ANATOMY]: "🫀",
  [Subject.ECG]: "📈",
  [Subject.FIRST_AID]: "🚑",
  [Subject.PHARMACOLOGY]: "💊",
  [Subject.TRAUMA]: "🩹",
  [Subject.PEDIATRIC]: "👶",
};

const OPTION_LABELS = ["①", "②", "③", "④"];

export function FlashCard({ question, isFlipped, onFlip }: Props) {
  return (
    <div className="flashcard-wrapper w-full" style={{ height: "460px" }}>
      <div
        className={`flashcard-inner${isFlipped ? " flipped" : ""}`}
        onClick={onFlip}
      >
        {/* ── Front ── */}
        <div className="flashcard-face front bg-white border border-slate-200 shadow-xl">
          <div className="h-full flex flex-col p-6 overflow-y-auto">
            {/* Tag row */}
            <div className="flex items-center gap-2 mb-4 shrink-0">
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  subjectColors[question.subject]
                }`}
              >
                {SUBJECT_ICONS[question.subject]} {question.subject}
              </span>
            </div>

            {/* Question */}
            <p className="text-slate-800 font-semibold text-base leading-relaxed mb-4 shrink-0">
              {question.question}
            </p>

            {/* Options */}
            <div className="space-y-2 flex-1">
              {question.options.map((opt, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <span className="text-slate-400 font-medium text-sm shrink-0 pt-px">
                    {OPTION_LABELS[i]}
                  </span>
                  <span className="text-slate-700 text-sm leading-relaxed">
                    {opt}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-center text-slate-300 text-xs mt-4 shrink-0">
              탭하여 정답 확인 →
            </p>
          </div>
        </div>

        {/* ── Back ── */}
        <div className="flashcard-face back bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 shadow-xl">
          <div className="h-full flex flex-col p-6 overflow-y-auto">
            {/* Answer header */}
            <div className="flex items-center gap-2 mb-4 shrink-0">
              <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                ✓ 정답
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  subjectColors[question.subject]
                }`}
              >
                {SUBJECT_ICONS[question.subject]} {question.subject}
              </span>
            </div>

            {/* Correct option highlight */}
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4 mb-4 shrink-0">
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold text-sm shrink-0 pt-px">
                  {OPTION_LABELS[question.answer]}
                </span>
                <span className="text-emerald-800 font-semibold text-base leading-relaxed">
                  {question.options[question.answer]}
                </span>
              </div>
            </div>

            {/* Explanation */}
            <div className="flex-1">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                해설
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {question.explanation}
              </p>
            </div>

            <p className="text-center text-slate-300 text-xs mt-4 shrink-0">
              ↑ 탭하여 문제로 돌아가기
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
