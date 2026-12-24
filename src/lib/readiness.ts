import { readiness } from "@/content/copy";

export type Area = (typeof readiness.areas)[number];
export type QuizResult = {
  total: number;
  areaScores: Record<Area, number>;
  levelIndex: number;
  weakest: Area | null; // null when every area scores 6
  roles: { name: string; slug: string }[];
};

/** Scores the readiness check. answers: 8 scored answers (0-3) then the goal answer index. */
export function scoreReadiness(answers: number[]): QuizResult {
  const areaScores = Object.fromEntries(readiness.areas.map((a) => [a, 0])) as Record<Area, number>;
  readiness.questions.forEach((q, i) => { areaScores[q.area as Area] += answers[i] ?? 0; });
  const total = Object.values(areaScores).reduce((a, b) => a + b, 0);
  const allFourPlus = readiness.areas.every((a) => areaScores[a] >= 4);
  const levelIndex = total <= 6 ? 0 : total <= 13 ? 1 : total <= 19 || !allFourPlus ? 2 : 3;

  const min = Math.min(...Object.values(areaScores));
  const weakest = min === 6 ? null : readiness.tieOrder.find((a) => areaScores[a] === min) ?? null;

  const goal = readiness.goal.options[answers[readiness.questions.length]];
  const roles: { name: string; slug: string }[] = [];
  if (weakest) roles.push({ name: readiness.fixes[weakest].role, slug: readiness.fixes[weakest].slug });
  if (goal && !roles.some((r) => r.slug === goal.slug)) roles.push({ name: goal.role, slug: goal.slug });
  return { total, areaScores, levelIndex, weakest, roles };
}

/** What the quiz hands to the enquiry form, and only when the visitor submits it. */
export type QuizCarry = { level: string; weakest_area: string; next_role: string };
export const QUIZ_CARRY_KEY = "c6-quiz-result";
export const QUIZ_CARRY_EVENT = "c6:quiz-result";
