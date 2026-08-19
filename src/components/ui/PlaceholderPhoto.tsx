import Image from "next/image";

interface PlaceholderPhotoProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * `public/placeholders/...` altındaki yerel dosyalar için — Sanity görseli
 * olmadığından `SanityImage` yerine doğrudan `next/image` kullanılır.
 */
export function PlaceholderPhoto({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  className = "",
}: PlaceholderPhotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
