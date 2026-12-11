import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Task title must contain at least 3 characters")
    .max(120, "Task title cannot exceed 120 characters")
    .refine(
      (value) => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value),
      "Task title contains invalid control characters",
    ),

  userId: z.number().int().positive(),
});

export type TaskInput = z.infer<typeof taskSchema>;

export function validateTask(input: unknown) {
  return taskSchema.safeParse(input);
}
