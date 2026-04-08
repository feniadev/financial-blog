import { ImageResponse } from 'next/og'
import { getPostBySlug } from '@/lib/sanity/queries'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '60px',
          background: 'linear-gradient(135deg, #1e3a5f 0%, #0f1f3d 100%)',
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#93c5fd',
            marginBottom: 16,
          }}
        >
          FinancialBlog
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#f8fafc',
            maxWidth: 900,
          }}
        >
          {post?.title ?? 'FinancialBlog'}
        </div>
        {post?.author && (
          <div style={{ fontSize: 22, color: '#94a3b8', marginTop: 24 }}>
            By {post.author.name}
          </div>
        )}
      </div>
    ),
    size
  )
}
