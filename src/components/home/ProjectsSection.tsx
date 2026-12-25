import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Project } from "@/types";
import { getPlaceholderGalleryImages } from "@/lib/placeholderImages";
import { ProjectsGalleryGrid, GalleryGridCard } from "@/components/projects/ProjectsGalleryGrid";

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
  const cards: GalleryGridCard[] = hasRealProjects
    ? projects.slice(0, 6).map((project) => ({
        key: project.slug?.current || project.title || Math.random().toString(),
        title: project.title as string | undefined,
        image: project.mainImage,
      }))
    : getPlaceholderGalleryImages()
        .slice(0, 6)
        .map((src) => ({
          key: src,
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
            <ProjectsGalleryGrid cards={cards} />

            <FadeIn delay={0.2} className="text-center pt-4">
              <Button variant="outline" size="lg" render={<Link prefetch={false} href="/projeler" />}>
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
