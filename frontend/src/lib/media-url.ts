const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";
const ORIGIN = API_URL.replace(/\/api\/?$/, "");

export function mediaUrl(path?: string | null): string {
  if (!path) return "/buzo-prueba.jpg";
  if (/^https?:\/\//.test(path)) return path;

  // Serve static seed images directly from Vercel Edge CDN / public folder
  if (path.startsWith("/uploads/")) {
    const filename = path.replace(/^\/uploads\//, "");
    return `/${filename}`;
  }

  return `${ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

