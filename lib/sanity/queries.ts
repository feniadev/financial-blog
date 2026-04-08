import { cache } from 'react'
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

export const getAllPosts = cache(async (): Promise<Post[]> => {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`,
    {},
    { next: { tags: ['posts'] } }
  )
})

export const getFeaturedPosts = cache(async (limit = 3): Promise<Post[]> => {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) [0...$limit] { ${postFields} }`,
    { limit },
    { next: { tags: ['posts'] } }
  )
})

export const getPostBySlug = cache(async (slug: string): Promise<PostDetail | null> => {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields}, body }`,
    { slug },
    { next: { tags: [`post:${slug}`] } }
  )
})

export const getAllPostSlugs = cache(async (): Promise<string[]> => {
  const posts = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "post"]{ slug }`,
    {},
    { next: { tags: ['posts'] } }
  )
  return posts.map((p) => p.slug.current)
})
