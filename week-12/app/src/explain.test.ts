import { afterEach, describe, expect, it, vi } from "vitest";
import { availabilityReason, canBook } from "./booking";
import {
  explainAvailability,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from "./explain";

const existingBooking = [{ start: 600, end: 660 }]; // 10:00–11:00
const now = 540; // 09:00

function makeCase(start: number, end: number, blocked = false) {
  const checkerInput = { start, end, now, blocked, bookings: existingBooking };
  const reasonCode = availabilityReason(checkerInput);
  const isAvailable = canBook(checkerInput);
  const asTime = (minutes: number) =>
    `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

  return {
    reasonCode,
    isAvailable,
    input: {
      roomLabel: "Room 101",
      start: asTime(start),
      end: asTime(end),
      isAvailable,
      reasonCode,
    } satisfies ExplainInput,
  };
}

const neverResolves: ExplainAdapter = () => new Promise(() => undefined);
const throwsAdapter: ExplainAdapter = async () => {
  throw new Error("Simulated API failure.");
};

afterEach(() => {
  vi.useRealTimers();
});

describe("explainAvailability acceptance cases", () => {
  it("E1 F1/F2: an available 11:00–12:00 request returns available and explains it", async () => {
    const { input, reasonCode, isAvailable } = makeCase(660, 720);
    expect({ reasonCode, isAvailable }).toEqual({ reasonCode: "available", isAvailable: true });

    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toContain("available");
    expect(result.usedFallback).toBe(false);
  });

  it("E2 F1/F2: a 10:30–11:30 request reports overlap and explains unavailability", async () => {
    const { input, reasonCode, isAvailable } = makeCase(630, 690);
    expect({ reasonCode, isAvailable }).toEqual({ reasonCode: "overlap", isAvailable: false });

    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });

  it("E3 F2: a blocked room returns room_blocked", async () => {
    const { input, reasonCode, isAvailable } = makeCase(660, 720, true);
    expect({ reasonCode, isAvailable }).toEqual({ reasonCode: "room_blocked", isAvailable: false });

    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toMatch(/blocked/i);
  });

  it("E4 F1/F2: a reversed 12:30–12:00 interval returns invalid_time", async () => {
    const { input, reasonCode, isAvailable } = makeCase(750, 720);
    expect({ reasonCode, isAvailable }).toEqual({ reasonCode: "invalid_time", isAvailable: false });

    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toMatch(/invalid/i);
  });

  it("E5 F1/F2: an 08:00–08:30 request at 09:00 returns past_time", async () => {
    const { input, reasonCode, isAvailable } = makeCase(480, 510);
    expect({ reasonCode, isAvailable }).toEqual({ reasonCode: "past_time", isAvailable: false });

    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toMatch(/past|passed/i);
  });

  it("E6 F3: a blank room label is rejected before the adapter is called", async () => {
    const adapter = vi.fn(mockAdapter);
    const input = { ...makeCase(660, 720).input, roomLabel: "   " };

    await expect(explainAvailability(input, adapter)).rejects.toThrow();
    expect(adapter).not.toHaveBeenCalled();
  });

  it("E7 F3: a 500-character room label is rejected", async () => {
    const input = { ...makeCase(660, 720).input, roomLabel: "R".repeat(500) };

    await expect(explainAvailability(input, mockAdapter)).rejects.toThrow();
  });

  it("E8 F4: an adapter that never answers times out into the fallback", async () => {
    vi.useFakeTimers();
    const input = makeCase(660, 720).input;
    const pending = explainAvailability(input, neverResolves, 100);

    await vi.advanceTimersByTimeAsync(100);
    await expect(pending).resolves.toMatchObject({
      explanation: expect.stringContaining("available"),
      usedFallback: true,
    });
  });

  it("E9 F4: a simulated API failure uses the fallback", async () => {
    const result = await explainAvailability(makeCase(660, 720).input, throwsAdapter);

    expect(result).toMatchObject({
      explanation: expect.stringContaining("available"),
      usedFallback: true,
    });
  });

  it("V1 F2: rejects an explanation whose reason contradicts overlap", async () => {
    const input = makeCase(630, 690).input;
    const contradictoryAdapter: ExplainAdapter = async () => ({
      explanation: "Room 101 is unavailable because the room is blocked.",
    });

    const result = await explainAvailability(input, contradictoryAdapter);
    expect(result.usedFallback).toBe(true);
  });
});
