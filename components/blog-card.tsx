import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { BlogPost } from "@/lib/blog-data"

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="group overflow-hidden border-cream-200/60 bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-6">
        <Badge
          variant="secondary"
          className="mb-4 bg-teal-500/10 text-teal-700 hover:bg-teal-500/20"
        >
          {post.category}
        </Badge>
        <Link href={`/blog/${post.slug}`} className="block">
          <h3 className="font-heading text-xl font-semibold text-navy-900 transition-colors group-hover:text-teal-600 sm:text-2xl">
            {post.title}
          </h3>
        </Link>
        <p className="mt-3 text-sm leading-relaxed text-navy-900/70">
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center gap-3 text-xs text-navy-900/50">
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
      </CardContent>
    </Card>
  )
}
