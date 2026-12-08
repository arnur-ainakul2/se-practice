/** Core feature rules: due dates cannot be in the past and exact duplicates are rejected. */
export function addTask(tasks, task, today) {
  if (task.dueDate < today) {
    return { ok: false, message: "The due date cannot be in the past." };
  }
  const duplicate = tasks.some(
    (existing) => existing.title === task.title && existing.dueDate === task.dueDate
  );
  if (duplicate) {
    return { ok: false, message: "That task with this due date already exists." };
  }
  return { ok: true, tasks: [...tasks, task], message: "Task added." };
}
