import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;

/**
 * `public/placeholders/hizmetler`, `public/placeholders/blog` ve
 * `public/placeholders/galeri` klasörlerine atılan görseller, dosya adına göre
 * sıralanıp placeholder hizmet/blog kartlarıyla index sırasına göre otomatik
 * eşleşir (bkz. `src/lib/placeholders.ts`). Galeri için sabit bir placeholder
 * listesi yok — Sanity'de `project` kaydı yokken bu klasördeki tüm görseller
 * sırayla ana sayfa galeri bölümünde gösterilir (bkz. `ProjectsSection`).
 * Klasör boşsa veya görsel sayısı placeholder sayısından azsa baştan tekrar eder.
 */
function listPlaceholderImages(subdir: string): string[] {
  const dir = path.join(process.cwd(), "public", "placeholders", subdir);
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE_EXTENSION.test(file))
      .sort((a, b) => a.localeCompare(b, "tr"))
      .map((file) => `/placeholders/${subdir}/${file}`);
  } catch {
    return [];
  }
}

export function getPlaceholderServiceImage(index: number): string | undefined {
  const images = listPlaceholderImages("hizmetler");
  return images.length > 0 ? images[index % images.length] : undefined;
}

export function getPlaceholderBlogImage(index: number): string | undefined {
  const images = listPlaceholderImages("blog");
  return images.length > 0 ? images[index % images.length] : undefined;
}

export function getPlaceholderGalleryImages(): string[] {
  return listPlaceholderImages("galeri");
}
