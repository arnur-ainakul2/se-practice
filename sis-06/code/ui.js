import { addTask } from "./logic.js";
import { localToday, validateTaskInput } from "./validation.js";

const STORAGE_KEY = "sis06-task-due-date-checker-v1";
const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#title");
const dateInput = document.querySelector("#due-date");
const feedback = document.querySelector("#feedback");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");

dateInput.min = localToday();

function readTasks() {
  const value = localStorage.getItem(STORAGE_KEY);
  if (!value) return [];
  const parsed = JSON.parse(value);
  if (!Array.isArray(parsed)) throw new Error("Saved task data has an unexpected format.");
  const hasInvalidTask = parsed.some((task) => {
    if (!task || typeof task !== "object" || Array.isArray(task)) return true;
    const validated = validateTaskInput(task.title, task.dueDate);
    return !validated.ok || validated.value.title !== task.title;
  });
  if (hasInvalidTask) throw new Error("Saved task data has an unexpected format.");
  return parsed;
}

function render(tasks) {
  taskList.replaceChildren();
  for (const task of tasks) {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const date = document.createElement("time");
    name.textContent = task.title;
    date.dateTime = task.dueDate;
    date.textContent = task.dueDate;
    item.append(name, date);
    taskList.append(item);
  }
  taskCount.textContent = String(tasks.length);
  emptyState.hidden = tasks.length > 0;
}

try {
  render(readTasks());
} catch {
  feedback.textContent = "Could not load saved tasks. Browser storage may be unavailable.";
  feedback.classList.add("error");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = "";
  feedback.classList.remove("error", "success");

  const validated = validateTaskInput(titleInput.value, dateInput.value);
  if (!validated.ok) {
    showFeedback(validated.message, "error");
    return;
  }

  let tasks;
  try {
    tasks = readTasks();
  } catch {
    showFeedback("Could not load saved tasks. Browser storage may be unavailable.", "error");
    return;
  }

  const result = addTask(tasks, validated.value, localToday());
  if (!result.ok) {
    showFeedback(result.message, "error");
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result.tasks));
  } catch {
    showFeedback("Could not save the task. Browser storage may be unavailable.", "error");
    return;
  }

  render(result.tasks);
  form.reset();
  dateInput.min = localToday();
  showFeedback(result.message, "success");
});

function showFeedback(message, kind) {
  feedback.textContent = message;
  feedback.classList.add(kind);
}
