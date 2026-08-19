import { FadeIn } from "@/components/ui/FadeIn";
import { SanityImage } from "@/components/ui/SanityImage";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Project } from "@/types";
import { getPlaceholderGalleryImages } from "@/lib/placeholderImages";

interface ProjectsSectionProps {
  title?: string;
  subtitle?: string;
  projects?: Project[];
}

export function ProjectsSection({
  title,
  subtitle,
  projects = [],
}: ProjectsSectionProps) {
  const displayTitle = title || "Galeri";
  const displaySubtitle = subtitle || "Gerçekleştirdiğimiz organizasyonlardan kareler.";

  const hasRealProjects = projects && projects.length > 0;
  const cards = hasRealProjects
    ? projects.slice(0, 6).map((project) => ({
        key: project.slug?.current,
        href: `/projeler/${project.slug?.current}`,
        title: project.title as string | undefined,
        image: project.mainImage,
        placeholderImage: undefined as string | undefined,
      }))
    : getPlaceholderGalleryImages()
        .slice(0, 6)
        .map((src) => ({
          key: src,
          href: "/projeler",
          title: undefined as string | undefined,
          image: undefined,
          placeholderImage: src,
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
        {cards.length > 0 ? (
          <div className="space-y-12">
            <AnimateGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cards.map((card) => (
                <Link key={card.key} href={card.href} className="group block relative overflow-hidden border aspect-[4/3]">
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
                        alt="Azra Organizasyon galeri fotoğrafı"
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background flex items-center justify-center p-6 text-center">
                      <h3 className="font-display text-xl text-foreground line-clamp-2">{card.title}</h3>
                    </div>
                  )}

                  {/* Dynamic absolute text over the image */}
                  {card.title && (
                    <div className="absolute bottom-0 inset-x-0 p-6 z-10 flex flex-col justify-end h-full">
                      <h3 className="font-display text-lg md:text-xl text-ivory line-clamp-2">
                        {card.title}
                      </h3>
                      <div className="mt-2 overflow-hidden max-h-0 group-hover:max-h-12 transition-all duration-500 ease-in-out">
                        <span className="text-gold-soft font-medium text-xs tracking-wider uppercase flex items-center">
                          Fotoğrafları Gör <span className="ml-1">→</span>
                        </span>
                      </div>
                    </div>
                  )}
                </Link>
              ))}
            </AnimateGroup>

            <FadeIn delay={0.2} className="text-center pt-4">
              <Button variant="outline" size="lg" render={<Link href="/projeler" />}>
                Tüm Fotoğrafları Gör
              </Button>
            </FadeIn>
          </div>
        ) : (
          <FadeIn>
            <p className="text-muted-foreground text-center py-12">Henüz eklenmiş bir galeri kaydı bulunmuyor.</p>
          </FadeIn>
        )}

      </div>
    </section>
  );
}
