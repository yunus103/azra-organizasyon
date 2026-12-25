import { FadeIn } from "@/components/ui/FadeIn";
import { SanityImage } from "@/components/ui/SanityImage";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Service } from "@/types";
import { placeholderServices } from "@/lib/placeholders";
import { getPlaceholderServiceImage } from "@/lib/placeholderImages";

interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
  services?: Service[];
}

export function ServicesSection({
  title,
  subtitle,
  services = [],
}: ServicesSectionProps) {
  const displayTitle = title || "Hizmetlerimiz";
  const displaySubtitle =
    subtitle ||
    "Söz ve nişandan nikaha, kasır düğünlerinden mezuniyete kadar davetinizin her aşaması.";

  const cards =
    services && services.length > 0
      ? services.slice(0, 6).map((service) => ({
          key: service.slug?.current,
          href: `/hizmetler/${service.slug?.current}`,
          title: service.title,
          image: service.mainImage,
          placeholderImage: undefined as string | undefined,
        }))
      : placeholderServices.slice(0, 6).map((service, index) => ({
          key: service.slug,
          href: `/hizmetler/${service.slug}`,
          title: service.title,
          image: undefined,
          placeholderImage: getPlaceholderServiceImage(index),
        }));

  return (
    <section className="py-20 md:py-28 bg-muted/40">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl text-foreground">{displayTitle}</h2>
            <p className="mt-2 text-muted-foreground">{displaySubtitle}</p>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="space-y-12">
          <AnimateGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card) => (
              <Link prefetch={false} key={card.key} href={card.href} className="group block">
                <article className="border overflow-hidden bg-card hover:border-primary transition-colors duration-300 h-full flex flex-col">
                  <div className="relative aspect-video overflow-hidden">
                    {card.image ? (
                      <SanityImage
                        image={card.image}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : card.placeholderImage ? (
                      <PlaceholderPhoto
                        src={card.placeholderImage}
                        alt={card.title}
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <MediaPlaceholder />
                    )}
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {card.title}
                      </h3>
                    </div>
                    <div className="mt-6">
                      <span className="text-primary font-semibold text-xs tracking-wider uppercase group-hover:underline underline-offset-4 flex items-center">
                        Detayları Gör
                        <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </AnimateGroup>

          <FadeIn delay={0.2} className="text-center pt-4">
            <Button variant="outline" size="lg" render={<Link prefetch={false} href="/hizmetler" />}>
              Tüm Hizmetleri Gör
            </Button>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
