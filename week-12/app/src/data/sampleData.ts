import type { Room, Booking } from "@/types";

// This project intentionally models one fictional room.
export const rooms: Room[] = [
  {
    id: "r1",
    name: "Room A-101",
    building: "Fictional Campus",
    capacity: 0,
    blocked: false,
  },
];

export const bookings: Booking[] = [
  { id: "B1", room_id: "r1", start: 600, end: 660, bookedBy: "N/A", purpose: "Fixed booking B1" },
  { id: "B2", room_id: "r1", start: 840, end: 900, bookedBy: "N/A", purpose: "Fixed booking B2" },
];
