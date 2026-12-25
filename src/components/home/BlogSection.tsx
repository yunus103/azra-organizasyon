import { FadeIn } from "@/components/ui/FadeIn";
import { SanityImage } from "@/components/ui/SanityImage";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { AnimateGroup } from "@/components/ui/AnimateGroup";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { BlogPost } from "@/types";
import { placeholderBlogPosts } from "@/lib/placeholders";
import { getPlaceholderBlogImage } from "@/lib/placeholderImages";

interface BlogSectionProps {
  title?: string;
  subtitle?: string;
  posts?: BlogPost[];
}

export function BlogSection({
  title,
  subtitle,
  posts = [],
}: BlogSectionProps) {
  const displayTitle = title || "Blog";
  const displaySubtitle =
    subtitle || "Organizasyon fikirleri, mekan önerileri ve düğün hazırlık rehberi.";

  const cards =
    posts && posts.length > 0
      ? posts.slice(0, 3).map((post) => ({
          key: post.slug?.current,
          href: `/blog/${post.slug?.current}`,
          title: post.title,
          image: post.mainImage,
          placeholderImage: undefined as string | undefined,
          category: post.category?.title,
          date: post.publishedAt ? formatDate(post.publishedAt) : undefined,
          excerpt: post.excerpt,
        }))
      : placeholderBlogPosts.map((post, index) => ({
          key: post.slug,
          href: `/blog/${post.slug}`,
          title: post.title,
          image: undefined,
          placeholderImage: getPlaceholderBlogImage(index),
          category: post.category,
          date: formatDate(post.publishedAt),
          excerpt: post.excerpt,
        }));

  return (
    <section className="py-20 md:py-28 bg-background">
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
                      <div className="flex items-center gap-2 mb-3">
                        {card.category && (
                          <span className="text-xs font-semibold px-2.5 py-0.5 bg-secondary text-secondary-foreground rounded-full">
                            {card.category}
                          </span>
                        )}
                        {card.date && (
                          <time className="text-xs text-muted-foreground">{card.date}</time>
                        )}
                      </div>
                      <h3 className="text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {card.title}
                      </h3>
                      {card.excerpt && (
                        <p className="text-sm text-muted-foreground line-clamp-3 mt-2">
                          {card.excerpt}
                        </p>
                      )}
                    </div>
                    <div className="mt-6">
                      <span className="text-primary font-semibold text-xs tracking-wider uppercase group-hover:underline underline-offset-4 flex items-center">
                        Devamını Oku
                        <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </AnimateGroup>

          <FadeIn delay={0.2} className="text-center pt-4">
            <Button variant="outline" size="lg" render={<Link prefetch={false} href="/blog" />}>
              Tüm Yazıları Gör
            </Button>
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
