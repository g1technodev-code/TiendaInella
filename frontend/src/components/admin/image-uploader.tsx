"use client";

import { ChangeEvent, useState } from "react";
import { uploadImage } from "../../lib/api/uploads";
import { ApiError } from "../../lib/api/client";
import { mediaUrl } from "../../lib/media-url";

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  token: string;
}

export function ImageUploader({ images, onChange, token }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const result = await uploadImage(file, token);
        uploaded.push(result.url);
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No pudimos subir la imagen.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function removeImage(url: string) {
    onChange(images.filter((image) => image !== url));
  }

  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">Imágenes del Producto</span>
      <div className="mt-2 flex flex-wrap gap-3">
        {images.map((url) => (
          <div key={url} className="relative h-20 w-20 overflow-hidden rounded-lg border border-[#333333] bg-[#181818]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mediaUrl(url)} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => removeImage(url)}
              className="absolute right-0 top-0 rounded-bl bg-black/80 px-2 py-0.5 text-xs text-rose-400 hover:text-white"
            >
              ×
            </button>
          </div>
        ))}
        <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#333333] bg-[#181818] text-center text-xs font-semibold text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors">
          {uploading ? "Subiendo..." : "+ Subir"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFiles}
            disabled={uploading}
          />
        </label>
      </div>
      {error && <p className="mt-1 text-xs text-rose-400 font-semibold">{error}</p>}
    </div>
  );
}
