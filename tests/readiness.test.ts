import { describe, expect, it } from "vitest";
import { scoreReadiness } from "@/lib/readiness";

const all = (v: number, goal = 0) => [...Array(8).fill(v), goal];

describe("readiness scoring", () => {
  it("maps totals to levels", () => {
    expect(scoreReadiness(all(0)).levelIndex).toBe(0); // 0
    expect(scoreReadiness([1, 1, 1, 1, 1, 1, 1, 0, 0]).levelIndex).toBe(1); // 7
    expect(scoreReadiness(all(2)).levelIndex).toBe(2); // 16
    expect(scoreReadiness(all(3)).levelIndex).toBe(3); // 24
  });

  it("keeps 20+ at Embedding when any area is below 4", () => {
    // People 6, Workflows 6, Data 6, Ownership 3 → 21
    const r = scoreReadiness([3, 3, 3, 3, 3, 3, 3, 0, 1]);
    expect(r.total).toBe(21);
    expect(r.levelIndex).toBe(2);
    expect(r.weakest).toBe("Ownership");
  });

  it("breaks ties in the agreed order and picks roles", () => {
    const r = scoreReadiness([1, 1, 1, 1, 1, 1, 1, 1, 0]);
    expect(r.weakest).toBe("Ownership");
    expect(r.roles.map((x) => x.name)).toEqual(["AI operations specialist", "GTM engineer"]);
  });

  it("shows only the goal role when every area is full", () => {
    const r = scoreReadiness(all(3, 3));
    expect(r.weakest).toBeNull();
    expect(r.roles.map((x) => x.name)).toEqual(["Forward deployed engineer"]);
  });
});
