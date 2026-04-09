import type { Post } from '@/lib/sanity/queries'
import ArticleCard from './ArticleCard'

type BlogLayoutProps = {
  posts: Post[]
}

export default function BlogLayout({ posts }: BlogLayoutProps) {
  if (posts.length === 0) {
    return (
      <p className="text-center text-zinc-500">No posts yet. Check back soon.</p>
    )
  }

  const heroPost = posts[0]
  const mediumPosts = posts.slice(1, 3)

  return (
    <div className="grid grid-cols-2 gap-8">
      <div className="col-span-2">
        <ArticleCard post={heroPost} variant="hero" />
      </div>
      {mediumPosts.map((post) => (
        <div key={post._id} className="col-span-2 sm:col-span-1">
          <ArticleCard post={post} variant="medium" />
        </div>
      ))}
    </div>
  )
}
