import { describe, expect, it } from "vitest";
import { checkContractAvailability } from "./booking";
import type { ContractBooking } from "./types";
import { validateAvailabilityInput } from "./validation";

const now = "09:00";
const bookings: ContractBooking[] = [
  { id: "B1", start: 600, end: 660 },
  { id: "B2", start: 840, end: 900 },
];

function runCheck(
  start: string,
  durationMinutes: string,
  roomBlocked = false
) {
  const validation = validateAvailabilityInput({
    start,
    durationMinutes,
    roomBlocked,
    now,
  });
  if (!validation.valid) return validation.result;
  return checkContractAvailability({ ...validation.value, bookings });
}

describe("Week 12 Smart Campus contract T1-T8", () => {
  it("T1: returns available for a free interval", () => {
    expect(runCheck("11:30", "60")).toMatchObject({
      isAvailable: true,
      reasonCode: "available",
    });
  });

  it("T2: rejects overlap with B1", () => {
    expect(runCheck("10:30", "60")).toMatchObject({
      isAvailable: false,
      reasonCode: "overlap",
    });
  });

  it("T3: rejects a blocked room", () => {
    expect(runCheck("11:30", "60", true)).toMatchObject({
      isAvailable: false,
      reasonCode: "room_blocked",
    });
  });

  it("T4: rejects zero duration as invalid_time", () => {
    expect(runCheck("11:30", "0")).toMatchObject({
      isAvailable: false,
      reasonCode: "invalid_time",
    });
  });

  it("T5: rejects 121 minutes as too_long", () => {
    expect(runCheck("11:30", "121")).toMatchObject({
      isAvailable: false,
      reasonCode: "too_long",
    });
  });

  it("T6: rejects a past start as past_time", () => {
    expect(runCheck("08:00", "30")).toMatchObject({
      isAvailable: false,
      reasonCode: "past_time",
    });
  });

  it("T7: allows an interval that touches B2 without overlapping", () => {
    expect(runCheck("13:00", "60")).toMatchObject({
      isAvailable: true,
      reasonCode: "available",
    });
  });

  it("T8: leaves the fixed booking data unchanged after checks", () => {
    const before = structuredClone(bookings);
    ["11:30", "10:30", "11:30", "11:30", "11:30", "08:00", "13:00"].forEach(
      (start, index) => {
        runCheck(start, ["60", "60", "60", "0", "121", "30", "60"][index], index === 2);
      }
    );
    expect(bookings).toEqual(before);
  });
});

describe("input validation", () => {
  it("rejects non-numeric and negative durations as invalid_time", () => {
    expect(runCheck("11:30", "abc").reasonCode).toBe("invalid_time");
    expect(runCheck("11:30", "-5").reasonCode).toBe("invalid_time");
  });

  it("rejects an interval that ends after 24:00", () => {
    expect(runCheck("23:30", "60").reasonCode).toBe("invalid_time");
  });
});
