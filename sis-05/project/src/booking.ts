import { evaluateAvailabilityRules } from "@/utils/availabilityRules";
import type { ReasonCode } from "./explain";

export interface CanBookInput {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}

function evaluateRules({
  start,
  end,
  now,
  blocked,
  bookings,
}: CanBookInput) {
  return evaluateAvailabilityRules({
    start,
    end,
    currentTime: now,
    blocked,
    bookings,
  });
}

/** Returns the first deterministic reason using the same precedence as canBook. */
export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: CanBookInput): ReasonCode {
  const rules = evaluateRules({ start, end, now, blocked, bookings });

  if (rules.invalidInterval || rules.invalidCurrentTime) return "invalid_time";
  if (rules.startsInPast) return "past_time";
  if (rules.durationExceeded) return "too_long";
  if (rules.roomBlocked) return "room_blocked";
  if (rules.overlapIndexes.length > 0) return "overlap";
  return "available";
}

export function canBook({
  start,
  end,
  now,
  blocked,
  bookings,
}: CanBookInput): boolean {
  const rules = evaluateRules({ start, end, now, blocked, bookings });

  return (
    !rules.invalidInterval &&
    !rules.invalidCurrentTime &&
    !rules.startsInPast &&
    !rules.durationExceeded &&
    !rules.roomBlocked &&
    rules.overlapIndexes.length === 0
  );
}
