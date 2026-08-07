import Image from "next/image";
import { mediaUrl } from "../lib/media-url";

interface ProductThumbnailProps {
  name: string;
  color: string;
  type: "apparel" | "tech";
  imageUrl?: string;
}

export function ProductThumbnail({ name, type, imageUrl }: ProductThumbnailProps) {
  const finalImage = imageUrl || (type === "tech" ? "/uploads/iphone-prueba.jpg" : "/uploads/buzo-prueba.jpg");

  return (
    <Image
      src={mediaUrl(finalImage)}
      alt={name}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      className="rounded-xl object-cover shadow-2xs"
    />
  );
}
