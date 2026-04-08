import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-[oklch(0.45_0.18_250)]">
          FinancialBlog
        </Link>
        <ul className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <li>
            <Link href="/blog" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              Blog
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="rounded-md bg-[oklch(0.45_0.18_250)] px-4 py-2 text-white transition-opacity hover:opacity-90"
            >
              Subscribe
            </Link>
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  )
}
