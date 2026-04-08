import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { getPostBySlug, getAllPostSlugs } from '@/lib/sanity/queries'

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata(
  props: PageProps<'/blog/[slug]'>
): Promise<Metadata> {
  const { slug } = await props.params
  const post = await getPostBySlug(slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author.name] : undefined,
      images: post.mainImage?.asset?.url
        ? [{ url: post.mainImage.asset.url, alt: post.mainImage.alt ?? post.title }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      {/* Categories */}
      {post.categories.length > 0 && (
        <div className="mb-4 flex gap-2">
          {post.categories.map((cat) => (
            <span
              key={cat.slug.current}
              className="rounded-full bg-[oklch(0.92_0.06_250)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[oklch(0.45_0.18_250)]"
            >
              {cat.title}
            </span>
          ))}
        </div>
      )}

      {/* Title */}
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {post.title}
      </h1>

      {/* Meta */}
      <div className="mb-8 flex items-center gap-4 text-sm text-zinc-500">
        {post.author && <span>By {post.author.name}</span>}
        {post.publishedAt && (
          <>
            <span>·</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          </>
        )}
      </div>

      {/* Main Image */}
      {post.mainImage?.asset?.url && (
        <img
          src={post.mainImage.asset.url}
          alt={post.mainImage.alt ?? post.title}
          className="mb-10 h-72 w-full rounded-xl object-cover sm:h-96"
        />
      )}

      {/* Body */}
      {post.body && (
        <div className="prose prose-zinc max-w-none dark:prose-invert">
          <PortableText value={post.body as Parameters<typeof PortableText>[0]['value']} />
        </div>
      )}
    </article>
  )
}
