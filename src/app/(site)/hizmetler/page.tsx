import { Metadata } from "next";
import { cache } from "react";
import { client, cachedFetch } from "@/sanity/lib/client";
import { servicesPageQuery, serviceListQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SanityImage } from "@/components/ui/SanityImage";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { FadeIn } from "@/components/ui/FadeIn";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ServicesPage as ServicesPageType, Service } from "@/types";
import { placeholderServices } from "@/lib/placeholders";
import { getPlaceholderServiceImage } from "@/lib/placeholderImages";

const getServicesPageData = cache(
  (): Promise<ServicesPageType> =>
    client.fetch<ServicesPageType>(servicesPageQuery, {}, { next: { tags: ["servicesPage"] } })
);

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getServicesPageData();
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle || "Hizmetlerimiz",
    canonicalPath: "/hizmetler",
    pageSeo: pageData?.seo,
  });
}

export default async function ServicesHubPage() {
  const [services, pageData] = await Promise.all([
    cachedFetch<Service[]>(serviceListQuery, {}, { next: { tags: ["service:list"] } }),
    getServicesPageData(),
  ]);

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-16">
      {/* Page Hero */}
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Hizmetlerimiz"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Size özel sunduğumuz profesyonel çözümler."}
        backgroundImage={pageData?.heroImage}
      />

      <div className="container mx-auto px-4">
        {(() => {
          const cards =
            services && services.length > 0
              ? services.map((service: Service) => ({
                  key: service.slug?.current,
                  href: `/hizmetler/${service.slug?.current}`,
                  title: service.title,
                  image: service.mainImage,
                  placeholderImage: undefined as string | undefined,
                }))
              : placeholderServices.map((service, index) => ({
                  key: service.slug,
                  href: `/hizmetler/${service.slug}`,
                  title: service.title,
                  image: undefined,
                  placeholderImage: getPlaceholderServiceImage(index),
                }));

          return (
            <AnimateGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cards.map((card) => (
                <Link prefetch={false} key={card.key} href={card.href} className="group block">
                  <article className="border overflow-hidden bg-card hover:border-primary transition-colors duration-300 h-full flex flex-col">
                    <div className="relative aspect-video overflow-hidden">
                      {card.image ? (
                        <SanityImage
                          image={card.image}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                        <h2 className="text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {card.title}
                        </h2>
                      </div>
                      <div className="mt-6">
                        <span className="text-primary font-semibold text-sm tracking-wider uppercase group-hover:underline underline-offset-4 flex items-center">
                          Detayları İncele
                          <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </AnimateGroup>
          );
        })()}

        {/* CTA Section */}
        {pageData?.ctaLabel && pageData?.ctaLink && (
          <FadeIn className="mt-16 md:mt-24 p-8 md:p-12 bg-ink text-center max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl text-ivory mb-4">Size Özel Bir Teklif Hazırlayalım</h3>
            <p className="text-ivory/70 mb-8 max-w-xl mx-auto">
              Mekan seçiminden davet gününe kadar yanınızdayız — hemen iletişime geçin.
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
