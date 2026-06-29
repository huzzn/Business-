import { Obligation, ObligationStatus } from "./types";

export function daysUntil(date: string): number {
  const target = new Date(date + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function computeStatus(obligation: Pick<Obligation, "status_override" | "expiration_date">): ObligationStatus {
  if (obligation.status_override === "Renewed") return "Renewed";
  const days = daysUntil(obligation.expiration_date);
  if (days < 0) return "Overdue";
  if (days <= 60) return "Due Soon";
  return "Active";
}
