import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("es-MX").format(n);
}

export function formatCurrency(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

export function formatMatchDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function timeUntilLock(matchDate: string | Date): {
  locked: boolean;
  text: string;
} {
  const d = typeof matchDate === "string" ? new Date(matchDate) : matchDate;
  const lockTime = d.getTime() - 5 * 60 * 1000;
  const now = Date.now();
  const diff = lockTime - now;

  if (diff <= 0) return { locked: true, text: "Cerrado" };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  if (days > 0) return { locked: false, text: `${days}d ${hours}h` };
  if (hours > 0) return { locked: false, text: `${hours}h ${minutes}m` };
  return { locked: false, text: `${minutes} min` };
}

export const STAGE_LABELS: Record<string, string> = {
  group: "Fase de Grupos",
  round_of_32: "Dieciseisavos",
  round_of_16: "Octavos",
  quarter_final: "Cuartos de Final",
  semi_final: "Semifinal",
  third_place: "Tercer Lugar",
  final: "Final",
};
