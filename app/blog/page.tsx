import { Metadata } from "next"
import { SectionWrapper } from "@/components/section-wrapper"
import { BlogCard } from "@/components/blog-card"
import { getAllPosts } from "@/lib/blog-data"

export const metadata: Metadata = {
  title: "Blog | Tier 4 Intelligence",
  description:
    "Insights on AI automation, home services technology, and private equity portfolio optimization from the Tier 4 team.",
  openGraph: {
    title: "Blog | Tier 4 Intelligence",
    url: "https://tier4intelligence.com/blog",
  },
  alternates: {
    canonical: "https://tier4intelligence.com/blog",
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <main>
      {/* Hero */}
      <SectionWrapper variant="navy">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Insights
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-200/80">
            Perspectives on AI, home services, and private equity from the Tier
            4 team.
          </p>
        </div>
      </SectionWrapper>

      {/* Blog Grid */}
      <SectionWrapper variant="cream">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </SectionWrapper>
    </main>
  )
}
