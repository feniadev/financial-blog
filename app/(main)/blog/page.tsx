import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { getAllPosts, type Post } from '@/lib/sanity/queries'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Expert insights on personal finance, investing, and wealth management.',
}

async function PostGrid() {
  'use cache'
  cacheLife('hours')

  const posts = await getAllPosts()

  if (!posts.length) {
    return (
      <p className="py-20 text-center text-zinc-500">No posts yet. Check back soon.</p>
    )
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post: Post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  )
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug.current}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      {post.mainImage?.asset?.url && (
        <img
          src={post.mainImage.asset.url}
          alt={post.mainImage.alt ?? post.title}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.categories[0] && (
          <span className="text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.18_250)]">
            {post.categories[0].title}
          </span>
        )}
        <h2 className="text-lg font-semibold leading-snug text-zinc-900 group-hover:text-[oklch(0.45_0.18_250)] dark:text-zinc-100">
          {post.title}
        </h2>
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

function PostGridSkeleton() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <div className="h-48 w-full animate-pulse bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex flex-col gap-3 p-5">
            <div className="h-3 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          All Articles
        </h1>
        <p className="mt-2 text-zinc-500">
          Expert analysis on investing, personal finance, and wealth building.
        </p>
      </div>
      <Suspense fallback={<PostGridSkeleton />}>
        <PostGrid />
      </Suspense>
    </section>
  )
}
