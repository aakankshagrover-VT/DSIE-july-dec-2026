import { ApiError } from "./errors";
import { env } from "../env";

const API_BASE_URL =
  env.VITE_API_BASE_URL ?? "https://jsonplaceholder.typicode.com";

export async function apiGet<T>(
  endpoint: string,
  signal?: AbortSignal,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }

    throw new ApiError(
      "Unable to connect to the server.",
      "NETWORK_ERROR",
      undefined,
      true,
    );
  }

  if (!response.ok) {
    const retryable =
      response.status === 429 || [500, 502, 503, 504].includes(response.status);

    throw new ApiError(
      `Request failed with status ${response.status}`,
      "HTTP_ERROR",
      response.status,
      retryable,
    );
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError(
      "The server returned an invalid response.",
      "INVALID_RESPONSE",
      response.status,
      false,
    );
  }
}
