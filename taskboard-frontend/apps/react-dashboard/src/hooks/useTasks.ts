import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createTask, type CreateTaskInput } from "../lib/api/tasks";

import { taskKeys } from "../lib/queries/queryKeys";
import { taskQueries } from "../lib/queries/taskQueries";
import { TaskInput, validateTask } from "../lib/validation/taskSchema";

export function useTasks() {
  return useQuery(taskQueries.list());
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) => {
      const result: CreateTaskInput = validateTask({
        title: input.title,
        userId: input.userId,
      });
      return createTask(result);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
}
