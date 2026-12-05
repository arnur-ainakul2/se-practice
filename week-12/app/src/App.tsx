import { useState, type FormEvent } from "react";
import { Building2, CalendarClock, CheckCircle2, XCircle } from "lucide-react";
import { bookings } from "@/data/sampleData";
import { checkContractAvailability } from "./booking";
import type { ContractAvailabilityResult } from "./types";
import { validateAvailabilityInput } from "./validation";

const contractBookings = bookings.map(({ id, start, end }) => ({
  id: id as "B1" | "B2",
  start,
  end,
}));

function App() {
  const [start, setStart] = useState("11:30");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState("09:00");
  const [result, setResult] = useState<ContractAvailabilityResult | null>(null);

  const clearResult = () => setResult(null);

  const onCheck = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateAvailabilityInput({
      start,
      durationMinutes,
      roomBlocked,
      now,
    });

    if (!validation.valid) {
      setResult(validation.result);
      return;
    }

    const decision = checkContractAvailability({
      ...validation.value,
      bookings: contractBookings,
    });
    setResult(decision);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:py-12">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sky-700">
            <Building2 size={22} aria-hidden="true" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Smart Campus
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Room Availability Checker
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Check a time slot for fictional Room A-101. This read-only checker
            never creates or changes bookings.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <form onSubmit={onCheck} className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Start time
                </span>
                <input
                  aria-label="Start time"
                  type="text"
                  inputMode="numeric"
                  placeholder="HH:MM"
                  value={start}
                  onChange={(event) => {
                    setStart(event.target.value);
                    clearResult();
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Duration (minutes)
                </span>
                <input
                  aria-label="Duration in minutes"
                  type="text"
                  inputMode="numeric"
                  placeholder="Whole minutes"
                  value={durationMinutes}
                  onChange={(event) => {
                    setDurationMinutes(event.target.value);
                    clearResult();
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Current time (test input)
                </span>
                <input
                  aria-label="Current time"
                  type="text"
                  inputMode="numeric"
                  placeholder="HH:MM"
                  value={now}
                  onChange={(event) => {
                    setNow(event.target.value);
                    clearResult();
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
                />
                <span className="text-xs text-slate-500">
                  Set to 09:00 when running T1–T8.
                </span>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Room A-101 status
                </span>
                <select
                  aria-label="Room A-101 blocked status"
                  value={roomBlocked ? "yes" : "no"}
                  onChange={(event) => {
                    setRoomBlocked(event.target.value === "yes");
                    clearResult();
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
                >
                  <option value="no">Not blocked</option>
                  <option value="yes">Blocked</option>
                </select>
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-slate-700">
                <CalendarClock size={17} aria-hidden="true" />
                <h2 className="text-sm font-semibold">Existing bookings</h2>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {contractBookings.map((booking) => (
                  <li
                    key={booking.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    <span className="font-medium text-slate-700">
                      {booking.id}
                    </span>
                    <span className="text-slate-600">
                      {formatTime(booking.start)}–{formatTime(booking.end)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-500">
                Fixed fictional data. Availability checks do not modify it.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-700 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              Check availability
            </button>
          </form>
        </section>

        <section
          aria-live="polite"
          aria-label="Availability result"
          className="min-h-20"
        >
          {result ? (
            <div
              className={[
                "flex gap-3 rounded-2xl border p-5",
                result.isAvailable
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-rose-300 bg-rose-50",
              ].join(" ")}
              role="status"
            >
              {result.isAvailable ? (
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-emerald-700"
                  size={21}
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="mt-0.5 shrink-0 text-rose-700"
                  size={21}
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <p className="font-semibold">
                  {result.isAvailable ? "Available" : "Unavailable"}
                </p>
                <p className="mt-1 break-words text-sm text-slate-700">
                  {result.message}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-600">
                  isAvailable: {String(result.isAvailable)} · reasonCode: {result.reasonCode}
                </p>
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              Enter a start time and duration, then check availability.
            </p>
          )}
        </section>

        <footer className="text-center text-xs text-slate-400">
          Fictional data only · No bookings are created or changed
        </footer>
      </div>
    </main>
  );
}

function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export default App;
