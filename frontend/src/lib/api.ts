import { API_BASE_URL } from "@/lib/config";

const REQUEST_TIMEOUT_MS = 6000;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** GET a JSON endpoint on the CampaignPilot backend. */
export async function apiGet<T>(path: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    // Network error, CORS block, or timeout: the server could not be reached.
    throw new ApiError("Could not reach the backend");
  }

  if (!response.ok) {
    throw new ApiError(`Backend answered with an error`, response.status);
  }
  return (await response.json()) as T;
}
