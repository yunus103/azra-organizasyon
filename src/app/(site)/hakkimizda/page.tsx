import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { aboutPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { FadeIn } from "@/components/ui/FadeIn";
import { SanityImage } from "@/components/ui/SanityImage";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { RichText } from "@/components/ui/RichText";
import { PageHero } from "@/components/layout/PageHero";
import { AboutPage as AboutPageType } from "@/types";
import { placeholderAbout } from "@/lib/placeholders";

export async function generateMetadata(): Promise<Metadata> {
  const data = await cachedFetch<AboutPageType>(aboutPageQuery, {}, { next: { tags: ["about"] } });
  return buildMetadata({
    title: data?.heroTitle || data?.pageTitle || placeholderAbout.title,
    description: data?.heroSubtitle || data?.pageSubtitle || placeholderAbout.subtitle,
    canonicalPath: "/hakkimizda",
    pageSeo: data?.seo,
  });
}

export default async function AboutPage() {
  const data = await cachedFetch<AboutPageType>(aboutPageQuery, {}, { next: { tags: ["about"] } });

  const title = data?.pageTitle || placeholderAbout.title;
  const heroTitle = data?.heroTitle || title;
  const heroSubtitle = data?.heroSubtitle || data?.pageSubtitle || placeholderAbout.subtitle;
  const hasCustomBody = data?.body && data.body.length > 0;
  const hasCustomImage = !!data?.mainImage;

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-16">
      {/* Page Hero */}
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage={data?.heroImage}
      />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sol Kolon: Metin İçeriği */}
          <div className="lg:col-span-7">
            <FadeIn direction="up">
              <h2 className="text-3xl mb-6">
                {title}
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              {hasCustomBody ? (
                <RichText value={data.body} />
              ) : (
                <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
                  {placeholderAbout.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </FadeIn>
          </div>

          {/* Sağ Kolon: Görsel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <FadeIn direction="left" delay={0.3}>
              <div className="relative aspect-[4/3] sm:aspect-[3/2] lg:aspect-[3/4] overflow-hidden border">
                {hasCustomImage ? (
                  <SanityImage
                    image={data!.mainImage!}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <PlaceholderPhoto
                    src={placeholderAbout.mainImage}
                    alt={placeholderAbout.title}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
