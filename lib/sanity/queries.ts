import { cacheLife, cacheTag } from 'next/cache'
import { client } from './client'

export type Post = {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt: string
  mainImage: { asset: { url: string }; alt: string } | null
  author: { name: string; image: { asset: { url: string } } | null } | null
  categories: { title: string; slug: { current: string } }[]
}

export type PostDetail = Post & {
  body: unknown[]
}

const postFields = `
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage { asset->{ url }, alt },
  author->{ name, image { asset->{ url } } },
  categories[]->{ title, slug }
`

export async function getAllPosts(): Promise<Post[]> {
  'use cache'
  cacheTag('posts')
  cacheLife('hours')
  return client.fetch(`*[_type == "post"] | order(publishedAt desc) { ${postFields} }`)
}

export async function getFeaturedPosts(limit = 3): Promise<Post[]> {
  'use cache'
  cacheTag('posts')
  cacheLife('hours')
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) [0...$limit] { ${postFields} }`,
    { limit }
  )
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  'use cache'
  cacheTag(`post:${slug}`, 'posts')
  cacheLife('hours')
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields}, body }`,
    { slug }
  )
}

export async function getAllPostSlugs(): Promise<string[]> {
  'use cache'
  cacheTag('posts')
  cacheLife('hours')
  const posts = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "post"]{ slug }`
  )
  return posts.map((p) => p.slug.current)
}
