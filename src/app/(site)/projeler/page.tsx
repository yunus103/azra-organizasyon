import { Metadata } from "next";
import { cache } from "react";
import { client, cachedFetch } from "@/sanity/lib/client";
import { projectsPageQuery, projectListQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SanityImage } from "@/components/ui/SanityImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ProjectsPage as ProjectsPageType, Project } from "@/types";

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

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-16">
      {/* Page Hero */}
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Fotoğraf Galerisi"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Gerçekleştirdiğimiz organizasyonlardan kareler."}
        backgroundImage={pageData?.heroImage}
      />

      <div className="container mx-auto px-4">
        {projects && projects.length > 0 ? (
          <AnimateGroup className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {projects.map((project: Project) => (
              <Link key={project.slug?.current} href={`/projeler/${project.slug?.current}`} className="group block relative aspect-square overflow-hidden border">
                {project.mainImage && (
                  <SanityImage
                    image={project.mainImage}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <h2 className="text-ivory text-sm line-clamp-2">{project.title}</h2>
                </div>
              </Link>
            ))}
          </AnimateGroup>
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
            <Button size="lg" render={<Link href={pageData.ctaLink} />}>
              {pageData.ctaLabel}
            </Button>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
