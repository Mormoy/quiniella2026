import type { PrizeSplit } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export const DEFAULT_PRIZE_SPLIT: PrizeSplit = {
  first: 55,
  second: 30,
  third: 15,
};

/**
 * Calcula el pozo total de una liga.
 * Solo se reparte el 90% (10% va a costos tecnológicos).
 */
export function calcPot(paidMembers: number, entryFeeCents: number) {
  const totalCents = paidMembers * entryFeeCents;
  const distributableCents = Math.floor(totalCents * 0.9);
  const costsCents = totalCents - distributableCents;
  return { totalCents, distributableCents, costsCents };
}

/**
 * Reparte el pozo distribuible (90%) según los porcentajes del split.
 */
export function calcPrizes(
  distributableCents: number,
  split: PrizeSplit
): { first: number; second: number; third: number } {
  return {
    first: Math.floor((distributableCents * split.first) / 100),
    second: Math.floor((distributableCents * split.second) / 100),
    third: Math.floor((distributableCents * split.third) / 100),
  };
}

export function formatPrizeBreakdown(
  paidMembers: number,
  entryFeeCents: number,
  split: PrizeSplit,
  currency = "USD"
) {
  const { totalCents, distributableCents } = calcPot(paidMembers, entryFeeCents);
  const prizes = calcPrizes(distributableCents, split);
  return {
    total: formatCurrency(totalCents, currency),
    first: formatCurrency(prizes.first, currency),
    second: formatCurrency(prizes.second, currency),
    third: formatCurrency(prizes.third, currency),
  };
}

export function validatePrizeSplit(split: PrizeSplit): boolean {
  return split.first + split.second + split.third === 90;
}
