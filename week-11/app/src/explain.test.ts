import { describe, expect, it, vi } from "vitest";
import {
  explainAvailability,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from "./explain";

const availableInput: ExplainInput = {
  roomLabel: "Room 101",
  start: "14:00",
  end: "15:00",
  isAvailable: true,
  reasonCode: "available",
};

describe("explainAvailability (E1–E9)", () => {
  it("E1: returns a mock explanation for available status", async () => {
    const result = await explainAvailability(availableInput, mockAdapter);
    expect(result.usedFallback).toBe(false);
    expect(result.explanation).toContain("available");
  });

  it("E2: explains an overlap without changing unavailable status", async () => {
    const input = { ...availableInput, isAvailable: false, reasonCode: "overlap" as const };
    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toContain("overlaps");
    expect(result.usedFallback).toBe(false);
  });

  it("E3: explains a blocked room from its structured reason code", async () => {
    const input = { ...availableInput, isAvailable: false, reasonCode: "room_blocked" as const };
    const result = await explainAvailability(input, mockAdapter);
    expect(result.explanation).toContain("blocked");
  });

  it("E4: rejects an empty room name without calling the adapter", async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...availableInput, roomLabel: "  " }, adapter)).rejects.toThrow();
    expect(adapter).not.toHaveBeenCalled();
  });

  it("E5: rejects malformed time input without calling the adapter", async () => {
    const adapter = vi.fn(mockAdapter);
    await expect(explainAvailability({ ...availableInput, start: "25:90" }, adapter)).rejects.toThrow();
    expect(adapter).not.toHaveBeenCalled();
  });

  it("E6: rejects an overly long room name", async () => {
    await expect(explainAvailability({ ...availableInput, roomLabel: "R".repeat(61) }, mockAdapter)).rejects.toThrow();
  });

  it("E7: rejects a model answer that invents an unrequested time and uses fallback", async () => {
    const adapter: ExplainAdapter = async () => ({
      explanation: "The room is available at 16:30.",
    });
    const result = await explainAvailability(availableInput, adapter);
    expect(result.usedFallback).toBe(true);
    expect(result.explanation).not.toContain("16:30");
  });

  it("E8: uses fallback when the adapter times out", async () => {
    const adapter: ExplainAdapter = () => new Promise(() => undefined);
    const result = await explainAvailability(availableInput, adapter, 5);
    expect(result.usedFallback).toBe(true);
    expect(result.explanation).toContain("available");
  });

  it("E9: uses fallback when the adapter fails", async () => {
    const adapter: ExplainAdapter = async () => {
      throw new Error("Simulated API failure");
    };
    const result = await explainAvailability(availableInput, adapter);
    expect(result.usedFallback).toBe(true);
    expect(result.explanation).toContain("available");
  });

  it("falls back when the model contradicts availability", async () => {
    const adapter: ExplainAdapter = async () => ({
      explanation: "The room is unavailable for the requested time.",
    });
    await expect(explainAvailability(availableInput, adapter)).resolves.toMatchObject({ usedFallback: true });
  });
});
