const STORAGE_KEY = "tienda-inella-guest-id";

export function getGuestId(): string {
  if (typeof window === "undefined") return "guest";

  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return existing;

  const id = `guest-${crypto.randomUUID()}`;
  window.localStorage.setItem(STORAGE_KEY, id);
  return id;
}
