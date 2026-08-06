import { ApiError } from "./client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

export interface UploadImageResult {
  url: string;
}

export async function uploadImage(file: File, token: string): Promise<UploadImageResult> {
  const formData = new FormData();
  formData.append("image", file);

  let response: Response;
  try {
    response = await fetch(`${API_URL}/uploads/images`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
  } catch {
    throw new ApiError(0, "No se pudo conectar con el servidor para subir la imagen.");
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      (payload && typeof payload === "object" && "error" in payload && String(payload.error)) ||
      `Error ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return payload as UploadImageResult;
}
