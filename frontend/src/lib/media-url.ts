const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
const ORIGIN = API_URL.replace(/\/api\/?$/, "");

export function mediaUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${ORIGIN}${path}`;
}
