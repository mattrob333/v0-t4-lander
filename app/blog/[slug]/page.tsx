import { Metadata } from "next"
import { notFound } from "next/navigation"
import { SectionWrapper } from "@/components/section-wrapper"
import { getPostBySlug, getAllPosts, blogPosts } from "@/lib/blog-data"
import { Badge } from "@/components/ui/badge"
import { BlogCard } from "@/components/blog-card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Script from "next/script"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: "Post Not Found" }
  return {
    title: `${post.title} | Tier 4 Intelligence`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
    alternates: {
      canonical: `https://tier4intelligence.com/blog/${post.slug}`,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getAllPosts()
    .filter(
      (p) =>
        p.slug !== post.slug &&
        (p.category === post.category || p.featured)
    )
    .slice(0, 2)

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    datePublished: post.date,
    publisher: {
      "@type": "Organization",
      name: "Tier 4 Intelligence",
      url: "https://tier4intelligence.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://tier4intelligence.com/blog/${post.slug}`,
    },
  }

  // Split content into paragraphs for rendering
  const paragraphs = post.content
    .split("\n\n")
    .filter((p) => p.trim().length > 0)

  return (
    <main>
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Article Header */}
      <SectionWrapper variant="navy">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-cream-200/60 transition-colors hover:text-cream-200"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>
          <div className="mt-8">
            <Badge
              variant="secondary"
              className="mb-4 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30"
            >
              {post.category}
            </Badge>
            <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-3 text-sm text-cream-200/60">
              <span>{post.author}</span>
              <span aria-hidden="true">|</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden="true">|</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Article Body */}
      <SectionWrapper variant="cream">
        <article className="mx-auto max-w-3xl">
          <div className="space-y-6">
            {paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-navy-900/80 sm:text-lg sm:leading-8"
              >
                {paragraph.trim()}
              </p>
            ))}
          </div>
        </article>
      </SectionWrapper>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <SectionWrapper variant="white">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-2xl font-semibold text-navy-900 mb-8">
              Related Insights
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </SectionWrapper>
      )}
    </main>
  )
}
