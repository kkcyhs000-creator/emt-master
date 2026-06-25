"use client";

import { Question, Subject } from "@/types";
import { subjectColors } from "@/lib/utils";

type KnowStatus = "known" | "unknown" | null;

interface Props {
  questions: Question[];
  results: KnowStatus[];
  onRetryUnknown: () => void;
  onHome: () => void;
}

const SUBJECT_ICONS: Record<Subject, string> = {
  [Subject.ANATOMY]: "🫀",
  [Subject.ECG]: "📈",
  [Subject.FIRST_AID]: "🚑",
  [Subject.PHARMACOLOGY]: "💊",
  [Subject.TRAUMA]: "🩹",
  [Subject.PEDIATRIC]: "👶",
};

export function ResultScreen({ questions, results, onRetryUnknown, onHome }: Props) {
  const knownCount = results.filter((r) => r === "known").length;
  const unknownCount = results.filter((r) => r === "unknown").length;
  const skippedCount = results.filter((r) => r === null).length;
  const total = questions.length;
  const percentage = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  // Per-subject breakdown
  const subjectBreakdown = Object.values(Subject).map((subj) => {
    const indices = questions
      .map((q, i) => (q.subject === subj ? i : -1))
      .filter((i) => i !== -1);
    if (indices.length === 0) return null;
    const known = indices.filter((i) => results[i] === "known").length;
    const unknown = indices.filter((i) => results[i] === "unknown").length;
    return { subject: subj, total: indices.length, known, unknown };
  }).filter(Boolean) as { subject: Subject; total: number; known: number; unknown: number }[];

  const grade =
    percentage >= 90
      ? { label: "완벽해요! 🏆", color: "text-yellow-500" }
      : percentage >= 70
      ? { label: "잘 하고 있어요! 👍", color: "text-emerald-500" }
      : percentage >= 50
      ? { label: "조금 더 힘내세요! 💪", color: "text-blue-500" }
      : { label: "다시 한번 도전해봐요! 🔥", color: "text-red-500" };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto px-4 py-8">
      {/* Score circle */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-36 h-36 rounded-full bg-white border-8 border-blue-100 shadow-lg flex flex-col items-center justify-center mb-4">
          <span className="text-4xl font-extrabold text-blue-600">{percentage}%</span>
          <span className="text-xs text-slate-400 font-medium">정답률</span>
        </div>
        <p className={`text-xl font-bold ${grade.color}`}>{grade.label}</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 w-full mb-6">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
          <div className="text-2xl font-extrabold text-emerald-600">{knownCount}</div>
          <div className="text-xs text-emerald-500 font-semibold mt-0.5">알았어요</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
          <div className="text-2xl font-extrabold text-red-500">{unknownCount}</div>
          <div className="text-xs text-red-400 font-semibold mt-0.5">몰랐어요</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
          <div className="text-2xl font-extrabold text-slate-400">{skippedCount}</div>
          <div className="text-xs text-slate-400 font-semibold mt-0.5">건너뜀</div>
        </div>
      </div>

      {/* Subject breakdown */}
      {subjectBreakdown.length > 1 && (
        <div className="w-full bg-white border border-slate-100 rounded-2xl p-4 mb-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            과목별 결과
          </h3>
          <div className="space-y-2">
            {subjectBreakdown.map(({ subject, total: t, known, unknown }) => {
              const pct = t > 0 ? Math.round((known / t) * 100) : 0;
              return (
                <div key={subject} className="flex items-center gap-3">
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${subjectColors[subject]}`}
                  >
                    {SUBJECT_ICONS[subject]} {subject}
                  </span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 shrink-0 w-12 text-right">
                    {known}/{t}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="w-full space-y-3">
        {unknownCount > 0 && (
          <button
            onClick={onRetryUnknown}
            className="w-full py-4 rounded-2xl bg-blue-500 text-white font-bold text-base hover:bg-blue-600 active:scale-[0.98] transition-all shadow-md shadow-blue-200"
          >
            🔄 틀린 {unknownCount}개 다시 풀기
          </button>
        )}
        <button
          onClick={onHome}
          className="w-full py-4 rounded-2xl bg-white border-2 border-slate-200 text-slate-700 font-bold text-base hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all"
        >
          🏠 처음으로
        </button>
      </div>
    </div>
  );
}
