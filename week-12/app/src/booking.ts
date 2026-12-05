import { evaluateAvailabilityRules } from "@/utils/availabilityRules";
import type {
  ContractAvailabilityResult,
  ContractBooking,
  ReasonCode,
} from "./types";

export interface ContractCheckInput {
  start: number;
  durationMinutes: number;
  now: number;
  roomBlocked: boolean;
  bookings: readonly ContractBooking[];
}

/** Applies the Week 12 contract rules in their required precedence order. */
export function checkContractAvailability({
  start,
  durationMinutes,
  now,
  roomBlocked,
  bookings,
}: ContractCheckInput): ContractAvailabilityResult {
  const end = start + durationMinutes;
  let reasonCode: ReasonCode = "available";
  let message = `Room A-101 is available ${formatMinutes(start)}-${formatMinutes(end)}.`;

  if (start <= now) {
    reasonCode = "past_time";
    message = "Choose a start time later than now.";
  } else if (durationMinutes > 120) {
    reasonCode = "too_long";
    message = "A booking can last at most 120 minutes.";
  } else if (roomBlocked) {
    reasonCode = "room_blocked";
    message = "Room A-101 is blocked.";
  } else {
    const overlap = bookings.find(
      (booking) => start < booking.end && end > booking.start
    );
    if (overlap) {
      reasonCode = "overlap";
      message = `Overlaps the booking ${formatMinutes(overlap.start)}-${formatMinutes(overlap.end)}.`;
    }
  }

  return {
    isAvailable: reasonCode === "available",
    reasonCode,
    message,
  };
}

function formatMinutes(value: number): string {
  const hours = Math.floor(value / 60);
  const minutes = value % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export interface CanBookInput {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}

/** Returns the first deterministic reason using the same precedence as canBook. */
export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: CanBookInput): ReasonCode {
  const rules = evaluateAvailabilityRules({
    start,
    end,
    currentTime: now,
    blocked,
    bookings,
  });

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
  const rules = evaluateAvailabilityRules({
    start,
    end,
    currentTime: now,
    blocked,
    bookings,
  });

  return (
    !rules.invalidInterval &&
    !rules.invalidCurrentTime &&
    !rules.startsInPast &&
    !rules.durationExceeded &&
    !rules.roomBlocked &&
    rules.overlapIndexes.length === 0
  );
}
