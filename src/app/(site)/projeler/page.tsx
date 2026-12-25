import { Metadata } from "next";
import { cache } from "react";
import { client, cachedFetch } from "@/sanity/lib/client";
import { projectsPageQuery, projectListQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ProjectsPage as ProjectsPageType, Project } from "@/types";
import { getPlaceholderGalleryImages } from "@/lib/placeholderImages";
import { ProjectsGalleryGrid, GalleryGridCard } from "@/components/projects/ProjectsGalleryGrid";

const getProjectsPageData = cache(
  (): Promise<ProjectsPageType> =>
    client.fetch<ProjectsPageType>(projectsPageQuery, {}, { next: { tags: ["projectsPage"] } })
);

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getProjectsPageData();
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle || "Fotoğraf Galerisi",
    canonicalPath: "/projeler",
    pageSeo: pageData?.seo,
  });
}

export default async function ProjectsHubPage() {
  const [projects, pageData] = await Promise.all([
    cachedFetch<Project[]>(projectListQuery, {}, { next: { tags: ["project:list"] } }),
    getProjectsPageData(),
  ]);

  const hasRealProjects = projects && projects.length > 0;
  const cards: GalleryGridCard[] = hasRealProjects
    ? projects.map((project: Project) => ({
        key: project.slug?.current || project.title || Math.random().toString(),
        title: project.title,
        image: project.mainImage,
      }))
    : getPlaceholderGalleryImages().map((src) => ({
        key: src,
        placeholderImage: src,
      }));

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-16">
      {/* Page Hero */}
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Fotoğraf Galerisi"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Gerçekleştirdiğimiz organizasyonlardan kareler."}
        backgroundImage={pageData?.heroImage}
      />

      <div className="container mx-auto px-4">
        {cards.length > 0 ? (
          <ProjectsGalleryGrid
            cards={cards}
            columnsClassName="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            aspectRatioClassName="aspect-square"
          />
        ) : (
          <FadeIn>
            <p className="text-muted-foreground text-center py-16">Henüz eklenmiş bir galeri kaydı bulunmuyor.</p>
          </FadeIn>
        )}

        {/* CTA Section */}
        {pageData?.ctaLabel && pageData?.ctaLink && (
          <FadeIn className="mt-16 md:mt-24 p-8 md:p-12 bg-ink text-center max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl text-ivory mb-4">Sıradaki Organizasyon Sizinki Olsun</h3>
            <p className="text-ivory/70 mb-8 max-w-xl mx-auto">
              Hayalinizdeki organizasyonu birlikte planlayalım — hemen iletişime geçin.
            </p>
            <Button size="lg" render={<Link prefetch={false} href={pageData.ctaLink} />}>
              {pageData.ctaLabel}
            </Button>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
