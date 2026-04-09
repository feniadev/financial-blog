import Link from 'next/link'
import type { Post } from '@/lib/sanity/queries'

type ArticleCardProps = {
  post: Post
  variant: 'hero' | 'medium' | 'small' | 'sidebar'
}

export default function ArticleCard({ post, variant }: ArticleCardProps) {
  const isHero = variant === 'hero'
  const isSmall = variant === 'small'
  const isSidebar = variant === 'sidebar'

  if (isSidebar) {
    return (
      <Link
        href={`/blog/${post.slug.current}`}
        className="group flex flex-row items-center gap-4"
      >
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-zinc-900 group-hover:text-[oklch(0.45_0.18_250)] dark:text-zinc-100">
            {post.title}
          </h3>
        </div>
        {post.mainImage?.asset?.url && (
          <img
            src={post.mainImage.asset.url}
            alt={post.mainImage.alt ?? post.title}
            className="h-16 w-16 flex-shrink-0 rounded-lg object-cover"
          />
        )}
      </Link>
    )
  }

  if (isSmall) {
    return (
      <Link
        href={`/blog/${post.slug.current}`}
        className="group flex flex-row items-center overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
      >
        {post.mainImage?.asset?.url && (
          <img
            src={post.mainImage.asset.url}
            alt={post.mainImage.alt ?? post.title}
            className="h-32 w-32 flex-shrink-0 object-cover"
          />
        )}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-zinc-900 group-hover:text-[oklch(0.45_0.18_250)] dark:text-zinc-100">
            {post.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            {post.author && <span>{post.author.name}</span>}
            {post.author && post.publishedAt && <span>&bull;</span>}
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      {post.mainImage?.asset?.url && (
        <img
          src={post.mainImage.asset.url}
          alt={post.mainImage.alt ?? post.title}
          className={`w-full object-cover ${isHero ? 'h-[460px]' : 'h-48'}`}
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.categories[0] && (
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.18_250)]">
            {post.categories[0].title}
          </span>
        )}
        <h3
          className={`font-semibold leading-snug text-zinc-900 group-hover:text-[oklch(0.45_0.18_250)] dark:text-zinc-100 ${
            isHero ? 'text-3xl lg:text-4xl' : 'text-lg'
          }`}
        >
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="line-clamp-2 text-sm text-zinc-500">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between text-xs text-zinc-400">
          {post.author && <span>{post.author.name}</span>}
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          )}
        </div>
      </div>
    </Link>
  )
}
