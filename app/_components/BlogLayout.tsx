import type { Post } from '@/lib/sanity/queries'
import ArticleCard from './ArticleCard'
import LatestPostsSidebar from './LatestPostsSidebar'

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
  const smallPosts = posts.slice(3)
  const sidebarPosts = posts.slice(0, 5)

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

      <div className="lg:col-span-2">
        <div className="grid grid-cols-2 gap-8">
          <div className="col-span-2">
            <ArticleCard post={heroPost} variant="hero" />
          </div>
          {mediumPosts.map((post) => (
            <div key={post._id} className="col-span-2 sm:col-span-1">
              <ArticleCard post={post} variant="medium" />
            </div>
          ))}
          {smallPosts.length > 0 && (
            <div className="col-span-2 grid grid-cols-1 gap-6 md:grid-cols-2">
              {smallPosts.map((post) => (
                <ArticleCard key={post._id} post={post} variant="small" />
              ))}
            </div>
          )}
        </div>
      </div>


      <div className="lg:col-span-1">
        <div className="sticky top-4">
          <LatestPostsSidebar posts={sidebarPosts} />
        </div>
      </div>
    </div>
  )
}
