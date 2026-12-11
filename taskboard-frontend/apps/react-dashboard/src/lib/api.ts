import type { Task } from "@taskboard/contracts";

const demoTasks: Task[] = [
  {
    id: 1,
    title: "Review dashboard accessibility",
    description: "Check keyboard and screen-reader behavior.",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Add API retry strategy",
    description: "Retry transient failures with backoff.",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Profile task list rendering",
    description: "Record a baseline in React Profiler.",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  // Replace with fetch('/api/tasks', { signal }) when a backend is available.
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 350);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Request aborted", "AbortError"));
      },
      { once: true },
    );
  });
  return demoTasks;
}
