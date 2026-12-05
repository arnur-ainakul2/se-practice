import type { ContractAvailabilityResult } from "./types";

export interface RawAvailabilityInput {
  start: string;
  durationMinutes: string;
  roomBlocked: boolean;
  now: string;
}

export interface ValidAvailabilityInput {
  start: number;
  durationMinutes: number;
  end: number;
  roomBlocked: boolean;
  now: number;
}

export type ValidationResult =
  | { valid: true; value: ValidAvailabilityInput }
  | { valid: false; result: ContractAvailabilityResult };

export function timeToMinutes(value: string): number | null {
  const match = /^(?:[01]\d|2[0-3]):[0-5]\d$/.exec(value);
  if (!match) return null;
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export function validateAvailabilityInput(
  input: RawAvailabilityInput
): ValidationResult {
  const start = timeToMinutes(input.start);
  const now = timeToMinutes(input.now);
  const durationText = input.durationMinutes.trim();
  const durationIsWholeNumber = /^\d+$/.test(durationText);
  const durationMinutes = durationIsWholeNumber ? Number(durationText) : NaN;

  if (
    start === null ||
    now === null ||
    !durationIsWholeNumber ||
    !Number.isSafeInteger(durationMinutes) ||
    durationMinutes <= 0
  ) {
    return {
      valid: false,
      result: {
        isAvailable: false,
        reasonCode: "invalid_time",
        message: "Enter valid HH:MM times and a whole duration from 1 minute.",
      },
    };
  }

  const end = start + durationMinutes;
  if (end > 24 * 60) {
    return {
      valid: false,
      result: {
        isAvailable: false,
        reasonCode: "invalid_time",
        message: "The requested interval must end by 24:00.",
      },
    };
  }

  return {
    valid: true,
    value: {
      start,
      durationMinutes,
      end,
      roomBlocked: input.roomBlocked,
      now,
    },
  };
}
