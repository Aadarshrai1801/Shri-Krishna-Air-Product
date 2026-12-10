import Image from "next/image";
import type { CategoryId } from "@/data/categories";
import { blurProps, categoryPhoto, type Photo } from "@/data/media";

/**
 * Fills its (relative, sized) parent with a photo. Uses `src` (a real photo)
 * when given, otherwise the `stock` photo, otherwise a representative stock
 * photo for the category.
 */
export function MediaImage({
  src,
  stock,
  alt,
  category,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  preload = false,
  className = "",
}: {
  src?: string;
  stock?: Photo;
  alt: string;
  category?: CategoryId;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  const photo: Photo | undefined = src ? { src, alt } : (stock ?? (category ? categoryPhoto[category] : undefined));
  if (!photo) return <div className="absolute inset-0 bg-mist" aria-hidden="true" />;
  return <Image src={photo.src} alt={alt} {...blurProps(photo)} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
}
