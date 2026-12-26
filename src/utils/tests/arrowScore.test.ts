import { expect, test } from "vitest";
import { formatArrowScore } from "../arrowScore";

const cp = (value: number) => ({ type: "cp" as const, value });
const mate = (value: number) => ({ type: "mate" as const, value });

test("shows the score of the move", () => {
    expect(formatArrowScore(cp(45), cp(60), "score")).toBe("+0.45");
    expect(formatArrowScore(mate(-3), mate(-3), "score")).toBe("-M3");
});

test("shows the loss against the best move for either side", () => {
    expect(formatArrowScore(cp(60), cp(60), "loss")).toBe("0.00");
    expect(formatArrowScore(cp(-20), cp(60), "loss")).toBe("-0.80");
    // Black to move: a higher score is worse for Black
    expect(formatArrowScore(cp(10), cp(-30), "loss")).toBe("-0.40");
});

test("keeps mate scores in loss mode", () => {
    expect(formatArrowScore(cp(900), mate(2), "loss")).toBe("+9.00");
    expect(formatArrowScore(mate(4), mate(2), "loss")).toBe("+M4");
});
