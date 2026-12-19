/**
 * Frontend configuration.
 *
 * Only NEXT_PUBLIC_* variables are visible in the browser, so NEVER put
 * secrets here. The backend URL is not a secret; database credentials
 * live only in backend/.env.
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000"
).replace(/\/+$/, "");
