export const API_BASE_URL = "http://localhost:3000/api";

/**
 * Error thrown for any non-2xx API response. Carries the HTTP status and a
 * human-readable message extracted from the backend's error payload so the UI
 * can surface meaningful feedback.
 */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ErrorBody {
  message?: string | string[];
}

async function extractErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  try {
    const body = (await response.json()) as ErrorBody;
    if (Array.isArray(body.message)) return body.message.join(", ");
    if (body.message) return body.message;
  } catch {
    // Body was empty or not JSON; fall back to the generic message.
  }
  return fallback;
}

/**
 * Thin wrapper around fetch that JSON-encodes requests, throws {@link ApiError}
 * on failure, and returns the parsed body (or `undefined` for 204 responses).
 */
export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new ApiError(
      0,
      "Unable to reach the server. Is the backend running?",
    );
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      await extractErrorMessage(response, response.statusText),
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
