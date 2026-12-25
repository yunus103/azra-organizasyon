import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SanityImage as SanityImageType, CtaLink } from "@/types";
import { HeroSlider } from "./HeroSlider";

interface HeroSectionProps {
  data: {
    heroImages?: SanityImageType[];
    heroTitle?: string;
    heroSubtitle?: string;
    heroCtaLabel?: string;
    heroCtaLink?: CtaLink;
  };
}

export function resolveLink(linkData?: CtaLink) {
  if (!linkData) return "/";
  if (linkData.linkType === "manual") return linkData.manual || "/";
  
  const ref = linkData.internal;
  if (!ref || !ref._type) return "/";
  
  switch (ref._type) {
    case "service": return `/hizmetler/${ref.slug}`;
    case "project": return `/projeler/${ref.slug}`;
    case "blogPost": return `/${ref.slug}`;
    case "aboutPage": return `/hakkimizda`;
    case "contactPage": return `/iletisim`;
    default: return "/";
  }
}

export function HeroSection({ data }: HeroSectionProps) {
  const images = (data?.heroImages || []).filter((image) => image?.asset);

  return (
    <section className="relative -mt-24 min-h-screen flex items-end bg-ink">
      {images.length > 0 && <HeroSlider images={images} />}

      <div className="relative z-10 container mx-auto px-4 pb-20 pt-24 md:pb-28">
        <FadeIn direction="up" duration={0.7} className="max-w-2xl">
          {data?.heroTitle && (
            <h1 className="text-4xl md:text-6xl font-display font-medium leading-[1.08] text-ivory">
              {data.heroTitle}
            </h1>
          )}
          {data?.heroSubtitle && (
            <p className="mt-4 text-base md:text-lg leading-relaxed text-ivory/80 max-w-xl">
              {data.heroSubtitle}
            </p>
          )}
          {data?.heroCtaLabel && data?.heroCtaLink && (
            <div className="mt-8">
              <Button size="lg" render={<Link prefetch={false} href={resolveLink(data.heroCtaLink)} />}>
                {data.heroCtaLabel}
              </Button>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
