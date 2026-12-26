import type { ScoreValue } from "@/bindings";
import { formatScore } from "./score";

/**
 * Text shown on an engine arrow. "score" is the evaluation after the move, from
 * White's side. "loss" is how much worse the move is than the engine's best one.
 * Mate and tablebase scores have no meaningful difference, so they show as is.
 */
export function formatArrowScore(
    score: ScoreValue,
    best: ScoreValue,
    mode: "score" | "loss",
): string {
    if (mode === "score" || score.type !== "cp" || best.type !== "cp") {
        return formatScore(score);
    }
    const loss = Math.abs(best.value - score.value) / 100;
    return loss === 0 ? "0.00" : `-${loss.toFixed(2)}`;
}

/** Pill-shaped label, drawn in a 100x100 box the size of one board square. */
export function arrowScoreSvg(text: string): string {
    const width = Math.min(98, 14 + text.length * 14);
    return (
        `<rect x="${50 - width / 2}" y="34" width="${width}" height="32" rx="8" ` +
        `fill="#1a1b1e" fill-opacity="0.88" stroke="#fff" stroke-width="2"/>` +
        `<text x="50" y="58.5" text-anchor="middle" font-size="24" font-weight="700" ` +
        `font-family="Arial, sans-serif" fill="#fff">${text}</text>`
    );
}
