import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { blogListQuery, blogCategoriesQuery, blogPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { PageHero } from "@/components/layout/PageHero";
import { BlogPage as BlogPageType, BlogPost, BlogCategory } from "@/types";
import { placeholderBlogPosts } from "@/lib/placeholders";
import { getPlaceholderBlogImage } from "@/lib/placeholderImages";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await cachedFetch<BlogPageType>(blogPageQuery, {}, { next: { tags: ["blogPage"] } });
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle || "Blog",
    canonicalPath: "/blog",
    pageSeo: pageData?.seo,
  });
}

export default async function BlogListPage() {
  const [posts, categories, pageData] = await Promise.all([
    cachedFetch<BlogPost[]>(blogListQuery, {}, { next: { tags: ["blog:list", "blog:categories"] } }),
    cachedFetch<BlogCategory[]>(blogCategoriesQuery, {}, { next: { tags: ["blog:categories"] } }),
    cachedFetch<BlogPageType>(blogPageQuery, {}, { next: { tags: ["blogPage"] } })
  ]);

  const hasRealPosts = posts && posts.length > 0;
  const displayPosts: BlogPost[] = hasRealPosts
    ? posts
    : placeholderBlogPosts.map((p) => ({
        _id: p.slug,
        title: p.title,
        slug: { current: p.slug },
        excerpt: p.excerpt,
        publishedAt: p.publishedAt,
        category: { _id: p.category, title: p.category, slug: { current: p.category } },
      }));
  const localImages = hasRealPosts
    ? undefined
    : placeholderBlogPosts.map((_, index) => getPlaceholderBlogImage(index));

  return (
    <div className="flex flex-col gap-12 md:gap-16 pb-16">
      {/* Page Hero */}
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Blog"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Yazılar, güncellemeler ve haberler."}
        backgroundImage={pageData?.heroImage}
      />

      <div className="container mx-auto px-4">
        <BlogFilter posts={displayPosts} categories={hasRealPosts ? categories : []} localImages={localImages} />
      </div>
    </div>
  );
}
