import { queryOptions } from "@tanstack/react-query";
import { fetchTasks, fetchTask } from "../api/tasks";
import { taskKeys } from "./queryKeys";

export const taskQueries = {
  list: () =>
    queryOptions({
      queryKey: taskKeys.list(),
      queryFn: ({ signal }) => fetchTasks(signal),
      staleTime: 60 * 1000,
    }),

  detail: (id: number) =>
    queryOptions({
      queryKey: taskKeys.detail(id),
      queryFn: ({ signal }) => fetchTask(id, signal),
      staleTime: 2 * 60 * 1000,
    }),
};
