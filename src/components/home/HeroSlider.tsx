"use client";

import { useEffect, useState } from "react";
import { SanityImage } from "@/components/ui/SanityImage";
import { SanityImage as SanityImageType } from "@/types";

const SLIDE_DURATION = 6000;

export function HeroSlider({ images }: { images: SanityImageType[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, SLIDE_DURATION);

    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="absolute inset-0 z-0">
      {images.map((image, i) => (
        <div
          key={i}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <SanityImage
            image={image}
            fill
            sizes="100vw"
            quality={90}
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/40 to-ink/90" />

      {images.length > 1 && (
        <div className="absolute bottom-6 right-6 z-10 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}. görsele geç`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-ivory/50 hover:bg-ivory/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
