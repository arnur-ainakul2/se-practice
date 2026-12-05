export interface Booking {
  id: string;
  room_id: string;
  start: number; // minutes since midnight
  end: number; // minutes since midnight
  bookedBy: string;
  purpose: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
  blockedReason?: string;
}

export type Decision = "available" | "unavailable" | "pending";

export interface CheckResult {
  decision: Exclude<Decision, "pending">;
  reasons: string[];
  roomName: string;
  start: number;
  end: number;
}

export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface ContractBooking {
  id: "B1" | "B2";
  start: number;
  end: number;
}

export interface ContractAvailabilityResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}
