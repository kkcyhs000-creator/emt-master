"use client";

import { useState, useEffect, useCallback } from "react";
import { Subject } from "@/types";

type ProficiencyMap = Record<string, number>;

const STORAGE_KEY = "emt_proficiency";
const CORRECT_DELTA = 5;
const WRONG_DELTA = 2;

export function useProficiency() {
  const [proficiency, setProficiency] = useState<ProficiencyMap>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProficiency(JSON.parse(raw));
    } catch {}
    setMounted(true);
  }, []);

  const save = useCallback((map: ProficiencyMap) => {
    setProficiency(map);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch {}
  }, []);

  const updateProficiency = useCallback(
    (subject: string, correct: boolean) => {
      setProficiency((prev) => {
        const cur = prev[subject] ?? 0;
        const next = correct
          ? Math.min(100, cur + CORRECT_DELTA)
          : Math.max(0, cur - WRONG_DELTA);
        const updated = { ...prev, [subject]: next };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)); } catch {}
        return updated;
      });
    },
    []
  );

  const getProficiency = useCallback(
    (subject: string): number => proficiency[subject] ?? 0,
    [proficiency]
  );

  const getAllProficiency = useCallback((): ProficiencyMap => proficiency, [proficiency]);

  return { proficiency, mounted, updateProficiency, getProficiency, getAllProficiency };
}
