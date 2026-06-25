"use client";

import { useState } from "react";
import { useDDay } from "@/lib/hooks/useDDay";

function urgencyStyle(days: number): string {
  if (days <= 14) return "text-red-600 bg-red-50 border-red-200";
  if (days <= 60) return "text-orange-600 bg-orange-50 border-orange-200";
  return "text-blue-600 bg-blue-50 border-blue-200";
}

export function DDayCard() {
  const { examDate, daysRemaining, saveExamDate, clearExamDate, mounted } = useDDay();
  const [isEditing, setIsEditing] = useState(false);
  const [inputDate, setInputDate] = useState("");

  if (!mounted) {
    return <div className="h-8 w-28 rounded-full bg-slate-100 animate-pulse" />;
  }

  const handleSave = () => {
    if (!inputDate) return;
    saveExamDate(inputDate);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setInputDate(examDate ?? "");
    setIsEditing(true);
  };

  // ── Inline date input (no date set, or editing) ──
  if (!examDate || isEditing) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-400 shrink-0">📅 시험일</span>
        <input
          type="date"
          value={inputDate}
          onChange={(e) => setInputDate(e.target.value)}
          className="text-xs border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:border-blue-400 bg-white"
        />
        <button
          onClick={handleSave}
          disabled={!inputDate}
          className="text-xs bg-blue-500 text-white px-2.5 py-1 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-40 transition-colors"
        >
          저장
        </button>
        {isEditing && (
          <button
            onClick={() => setIsEditing(false)}
            className="text-xs text-slate-400 hover:text-slate-600"
          >
            취소
          </button>
        )}
      </div>
    );
  }

  // ── Past exam ──
  if (daysRemaining !== null && daysRemaining < 0) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-500">
          수고하셨습니다 🎉
        </span>
        <button
          onClick={() => { clearExamDate(); }}
          className="text-xs text-slate-300 hover:text-slate-500 transition-colors"
        >
          초기화
        </button>
      </div>
    );
  }

  // ── D-day today ──
  if (daysRemaining === 0) {
    return (
      <div className="flex items-center gap-2">
        <span className="font-extrabold text-red-500 text-sm">오늘이 시험일! 💪</span>
        <button onClick={handleEdit} className="text-xs text-slate-300 hover:text-slate-500">
          수정
        </button>
      </div>
    );
  }

  // ── Normal D-day ──
  const style = urgencyStyle(daysRemaining ?? 999);
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleEdit}
        className={`flex items-center gap-1.5 border px-3 py-1.5 rounded-full text-sm font-bold transition-colors hover:opacity-80 ${style}`}
      >
        <span>📅</span>
        <span>
          시험까지{" "}
          <span className="font-extrabold">D-{daysRemaining}</span>
        </span>
      </button>
    </div>
  );
}
