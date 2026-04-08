import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 py-10 text-sm text-zinc-500 sm:flex-row sm:justify-between">
        <p>&copy; 2026 FinancialBlog. All rights reserved.</p>
        <ul className="flex gap-6">
          <li><Link href="/blog" className="hover:text-zinc-900 dark:hover:text-zinc-100">Blog</Link></li>
        </ul>
      </div>
    </footer>
  )
}
