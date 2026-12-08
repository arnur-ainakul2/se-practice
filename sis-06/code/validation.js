/** Input validation: normalize the title and validate the date's shape. */
export function validateTaskInput(title, dueDate) {
  const normalizedTitle = typeof title === "string" ? title.trim() : "";
  if (!normalizedTitle) return { ok: false, message: "Enter a task name." };
  if (normalizedTitle.length > 120) return { ok: false, message: "Task names must be 120 characters or fewer." };
  if (typeof dueDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    return { ok: false, message: "Choose a valid due date." };
  }
  const [year, month, day] = dueDate.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) {
    return { ok: false, message: "Choose a valid due date." };
  }
  return { ok: true, value: { title: normalizedTitle, dueDate } };
}

export function localToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
