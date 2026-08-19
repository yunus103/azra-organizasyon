import { RiImageLine } from "react-icons/ri";

/**
 * Sanity'den henüz görsel girilmemiş kartlar için nötr, marka renkleriyle uyumlu
 * bir dolgu alanı. `mainImage` yoksa kartın boş görünmesini engeller.
 */
export function MediaPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 flex items-center justify-center bg-ivory-2 ${className}`}>
      <RiImageLine className="text-cypress/30" size={32} />
    </div>
  );
}
