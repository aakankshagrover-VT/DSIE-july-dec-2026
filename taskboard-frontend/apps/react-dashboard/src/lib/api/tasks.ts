import { apiGet } from "./client";

export interface Task {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TaskFilters {
  completed?: boolean;
  search?: string;
}

export interface CreateTaskInput {
  title: string;
  userId: number;
}

export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  const tasks = await apiGet<Task[]>("/todos", signal);

  return tasks;
}

export async function fetchTask(
  id: number,
  signal?: AbortSignal,
): Promise<Task> {
  return apiGet<Task>(`/todos/${id}`, signal);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL ?? "https://jsonplaceholder.typicode.com"}/todos`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...input,
        completed: false,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Unable to create task.");
  }

  return response.json() as Promise<Task>;
}
