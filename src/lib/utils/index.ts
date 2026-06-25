import { Question } from "@/types";

export const shuffleArray = <T>(arr: T[]): T[] => {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export const calculateScore = (
  questions: Question[],
  answers: (number | null)[]
): { correct: number; total: number; percentage: number } => {
  const total = questions.length;
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  return { correct, total, percentage: Math.round((correct / total) * 100) };
};

export const subjectColors: Record<string, string> = {
  해부생리: "bg-blue-100 text-blue-800",
  심전도: "bg-red-100 text-red-800",
  응급처치: "bg-green-100 text-green-800",
  약리학: "bg-purple-100 text-purple-800",
  외상: "bg-orange-100 text-orange-800",
  소아응급: "bg-pink-100 text-pink-800",
};
