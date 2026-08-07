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
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mediaUrl(finalImage)}
      alt={name}
      className="aspect-square w-full rounded-xl object-cover shadow-2xs"
    />
  );
}
