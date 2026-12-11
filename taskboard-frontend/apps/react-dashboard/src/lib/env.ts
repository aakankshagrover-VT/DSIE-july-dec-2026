import { z } from "zod";

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url(),
});

const result = envSchema.safeParse(import.meta.env);

if (!result.success) {
  console.error(
    "Invalid frontend environment configuration:",
    result.error.flatten(),
  );

  throw new Error(
    "Application configuration is invalid. Check your environment variables.",
  );
}

export const env = result.data;
