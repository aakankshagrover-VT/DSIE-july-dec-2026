import { createDebugStore } from "./debugStore";

export interface WidgetTask {
  id: number;
  title: string;
  completed: boolean;
}

export const taskStore = createDebugStore<WidgetTask[]>("TaskBoard Tasks", [
  {
    id: 1,
    title: "Review dashboard accessibility",
    completed: false,
  },
  {
    id: 2,
    title: "Implement reusable widgets",
    completed: false,
  },
]);

export function toggleTask(id: number) {
  taskStore.update((tasks) =>
    tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ),
  );
}
