import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cachedFetch } from "@/sanity/lib/client";
import { serviceBySlugQuery, serviceSlugsQuery } from "@/sanity/lib/queries";
import { buildMetadata, portableTextToPlainText } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { SanityImage } from "@/components/ui/SanityImage";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { Service } from "@/types";
import { JsonLd, serviceJsonLd } from "@/components/seo/JsonLd";
import { placeholderServices } from "@/lib/placeholders";
import { getPlaceholderServiceImage } from "@/lib/placeholderImages";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await cachedFetch<Array<{ slug: string }>>(serviceSlugsQuery, {}, { next: { tags: ["service:list"] } });
  return (services || []).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await cachedFetch<Service | null>(serviceBySlugQuery, { slug }, { next: { tags: [`service:detail:${slug}`] } });
  if (service) {
    return buildMetadata({
      title: service.title,
      description: portableTextToPlainText(service.body),
      canonicalPath: `/hizmetler/${slug}`,
      pageSeo: service.seo,
    });
  }

  const placeholder = placeholderServices.find((s) => s.slug === slug);
  if (!placeholder) return {};
  return buildMetadata({
    title: placeholder.title,
    description: placeholder.excerpt,
    canonicalPath: `/hizmetler/${slug}`,
    noIndex: true,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await cachedFetch<Service | null>(
    serviceBySlugQuery,
    { slug },
    { next: { tags: [`service:detail:${slug}`] } }
  );

  if (service) {
    return (
      <>
        <JsonLd data={serviceJsonLd(service)} />
        <article className="container mx-auto px-4 py-16 max-w-3xl break-words overflow-x-hidden">
          <FadeIn direction="up">
            <Button variant="ghost" className="mb-8 -ml-2" render={<Link prefetch={false} href="/hizmetler" />}>
              ← Hizmetlere Dön
            </Button>
            <h1 className="text-4xl mb-8">{service.title}</h1>
          </FadeIn>

          {service.mainImage && (
            <FadeIn delay={0.15}>
              <div className="relative h-64 md:h-96 overflow-hidden mb-12 border">
                <SanityImage
                  image={service.mainImage}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            </FadeIn>
          )}

          <FadeIn delay={0.25}>
            <RichText value={service.body} />
          </FadeIn>
        </article>
      </>
    );
  }

  // Sanity'de kayıt yoksa: örnek placeholder içerikle göster (arama motorlarına kapalı)
  const placeholderIndex = placeholderServices.findIndex((s) => s.slug === slug);
  const placeholder = placeholderServices[placeholderIndex];
  if (!placeholder) notFound();
  const placeholderImage = getPlaceholderServiceImage(placeholderIndex);

  return (
    <article className="container mx-auto px-4 py-16 max-w-3xl break-words overflow-x-hidden">
      <FadeIn direction="up">
        <Button variant="ghost" className="mb-8 -ml-2" render={<Link prefetch={false} href="/hizmetler" />}>
          ← Hizmetlere Dön
        </Button>
        <h1 className="text-4xl mb-8">{placeholder.title}</h1>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div className="relative h-64 md:h-96 overflow-hidden mb-12 border">
          {placeholderImage ? (
            <PlaceholderPhoto src={placeholderImage} alt={placeholder.title} sizes="(max-width: 768px) 100vw, 800px" priority />
          ) : (
            <MediaPlaceholder />
          )}
        </div>
      </FadeIn>

      <FadeIn delay={0.25} className="prose prose-lg max-w-none">
        <p>{placeholder.intro}</p>
        <p className="mt-6 font-medium">Neler Sunuyoruz:</p>
        <ul>
          {placeholder.listItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{placeholder.outro}</p>
      </FadeIn>
    </article>
  );
}
