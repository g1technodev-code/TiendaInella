import { mediaUrl } from "../lib/media-url";

interface ProductThumbnailProps {
  name: string;
  color: string;
  type: "apparel" | "tech";
  imageUrl?: string;
}

export function ProductThumbnail({ name, color, type, imageUrl }: ProductThumbnailProps) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={mediaUrl(imageUrl)}
        alt={name}
        className="aspect-square w-full rounded-lg object-cover"
      />
    );
  }

  return (
    <div
      className="flex aspect-square w-full items-center justify-center rounded-lg text-2xl font-semibold text-white/90"
      style={{
        background: `linear-gradient(135deg, ${color} 0%, rgba(0,0,0,0.55) 100%)`,
      }}
    >
      <span>{type === "tech" ? "📱" : initials}</span>
    </div>
  );
}
