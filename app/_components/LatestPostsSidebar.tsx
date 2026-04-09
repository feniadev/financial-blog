import type { Post } from '@/lib/sanity/queries'
import ArticleCard from './ArticleCard'

type LatestPostsSidebarProps = {
  posts: Post[]
}

export default function LatestPostsSidebar({ posts }: LatestPostsSidebarProps) {
  if (posts.length === 0) return null

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
        Últimos agregados
      </h3>
      <div className="mt-4 border-t border-zinc-200 dark:border-zinc-800" />
      <div className="mt-4 flex flex-col gap-6">
        {posts.map((post) => (
          <ArticleCard key={post._id} post={post} variant="sidebar" />
        ))}
      </div>
    </div>
  )
}
