import { apiFetch } from "./client";

export function fetchStoreName(): Promise<{ name: string }> {
  return apiFetch<{ name: string }>("/store-name");
}
