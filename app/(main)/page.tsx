import { Suspense } from 'react'
import Link from 'next/link'
import { getFeaturedPosts } from '@/lib/sanity/queries'
import SubscribeForm from '@/app/_components/SubscribeForm'
import BlogLayout from '@/app/_components/BlogLayout'

async function FeaturedPosts() {
  const posts = await getFeaturedPosts(3)
  return <BlogLayout posts={posts} />
}

function FeaturedPostsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-8">
      <div className="col-span-2">
        <div className="h-[460px] w-full animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-6 flex flex-col gap-3">
          <div className="h-3 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-8 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="col-span-2 sm:col-span-1">
          <div className="h-64 w-full animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="mt-4 flex flex-col gap-3">
            <div className="h-3 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      ))}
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
        <Suspense fallback={<FeaturedPostsSkeleton />}>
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
