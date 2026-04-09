import { Suspense } from 'react'
import Link from 'next/link'
import { getFeaturedPosts, type Post } from '@/lib/sanity/queries'
import SubscribeForm from '@/app/_components/SubscribeForm'

async function FeaturedPosts() {
  const posts = await getFeaturedPosts(3)

  if (!posts.length) {
    return (
      <p className="text-center text-zinc-500">No posts yet. Check back soon.</p>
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
        <h3 className="text-lg font-semibold leading-snug text-zinc-900 group-hover:text-[oklch(0.45_0.18_250)] dark:text-zinc-100">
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

function PostCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <div className="h-48 w-full animate-pulse bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-3 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[oklch(0.92_0.06_250)] to-white py-20 dark:from-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[oklch(0.45_0.18_250)]">
            Financial Insights
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            Smart money decisions <br className="hidden sm:block" />
            start here
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Expert analysis on investing, personal finance, and wealth building — written for people who take their money seriously.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center rounded-lg bg-[oklch(0.45_0.18_250)] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Read the Blog
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Latest Articles
        </h2>
        <Suspense
          fallback={
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => <PostCardSkeleton key={i} />)}
            </div>
          }
        >
          <FeaturedPosts />
        </Suspense>
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            View all articles →
          </Link>
        </div>
      </section>

      {/* Subscribe Section */}
      <section id="subscribe" className="bg-[oklch(0.45_0.18_250)] py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
            Stay ahead of the market
          </h2>
          <p className="mb-8 text-[oklch(0.85_0.06_250)]">
            Get expert financial insights delivered to your inbox. No spam, ever.
          </p>
          <SubscribeForm />
        </div>
      </section>
    </>
  )
}
