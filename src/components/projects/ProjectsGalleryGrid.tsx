"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SanityImage } from "@/components/ui/SanityImage";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Expand } from "lucide-react";
import { SanityImage as SanityImageType } from "@/types";
import { LightboxItem, prefetchLightboxMedia } from "@/components/ui/Lightbox";

const LightboxModal = dynamic(
  () => import("@/components/ui/Lightbox").then((mod) => mod.LightboxModal),
  { ssr: false }
);

export interface GalleryGridCard {
  key: string;
  title?: string;
  image?: SanityImageType;
  placeholderImage?: string;
}

interface ProjectsGalleryGridProps {
  cards: GalleryGridCard[];
  columnsClassName?: string;
  aspectRatioClassName?: string;
}

export function ProjectsGalleryGrid({
  cards,
  columnsClassName = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
  aspectRatioClassName = "aspect-[4/3]",
}: ProjectsGalleryGridProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = cards.map((card) => ({
    image: card.image,
    src: card.placeholderImage,
    title: card.title,
    alt: card.title || "Azra Organizasyon galeri fotoğrafı",
  }));

  if (cards.length === 0) return null;

  return (
    <>
      <AnimateGroup className={columnsClassName}>
        {cards.map((card, index) => {
          const lightboxItem: LightboxItem = {
            image: card.image,
            src: card.placeholderImage,
            title: card.title,
          };

          return (
            <div
              key={card.key}
              onClick={() => setSelectedImageIndex(index)}
              onMouseEnter={() => prefetchLightboxMedia(lightboxItem)}
              className={`group relative cursor-pointer overflow-hidden border bg-card ${aspectRatioClassName}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImageIndex(index);
                }
              }}
              aria-label={card.title ? `${card.title} fotoğrafını büyüt` : "Fotoğrafı büyüt"}
            >
              {card.image ? (
                <div className="absolute inset-0">
                  <SanityImage
                    image={card.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                </div>
              ) : card.placeholderImage ? (
                <div className="absolute inset-0">
                  <PlaceholderPhoto
                    src={card.placeholderImage}
                    alt={card.title || "Azra Organizasyon galeri fotoğrafı"}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background flex items-center justify-center p-6 text-center">
                  <h3 className="font-display text-xl text-foreground line-clamp-2">{card.title}</h3>
                </div>
              )}

              {/* Hover overlay with zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
                  <Expand size={22} />
                </div>
              </div>

              {/* Dynamic bottom text / label */}
              {card.title && (
                <div className="absolute bottom-0 inset-x-0 p-6 z-10 flex flex-col justify-end pointer-events-none">
                  <h3 className="font-display text-lg md:text-xl text-ivory line-clamp-2">
                    {card.title}
                  </h3>
                  <div className="mt-2 overflow-hidden max-h-0 group-hover:max-h-12 transition-all duration-500 ease-in-out">
                    <span className="text-gold-soft font-medium text-xs tracking-wider uppercase flex items-center">
                      Fotoğrafı Büyüt <span className="ml-1">🔍</span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </AnimateGroup>

      <LightboxModal
        items={lightboxItems}
        selectedIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
      />
    </>
  );
}
