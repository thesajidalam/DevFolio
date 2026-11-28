import Link from 'next/link'
import { Logo } from '@/components/Logo'

const cols: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { href: '/', label: 'Gallery' },
      { href: '/rankings', label: 'Rankings' },
      { href: '/compare', label: 'Compare' },
      { href: '/submit', label: 'Submit' },
    ],
  },
  {
    title: 'Service',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/api/v1/stats', label: 'Public API' },
      { href: '/api/v1/portfolios', label: 'Portfolios API' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0918]">
      <div className="flex h-1.5" aria-hidden>
        <span className="flex-1 bg-[#FFF3E0]" />
        <span className="flex-1 bg-[#7B5CFF]" />
        <span className="flex-1 bg-[#FF6B4A]" />
        <span className="flex-1 bg-[#C6F432]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              A curated directory of developer portfolios — transparently rated so the best work is never hard to find.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {l.label}
                      <span className="inline-block -translate-x-1 text-[#C6F432] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2D2856] pt-6 text-sm text-slate-500 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p>© {new Date().getFullYear()} DevFolio. Built with care, rated with transparency.</p>
            <p className="text-xs text-slate-600">
              Your data stays private and is never shared. Ratings are open and visible to everyone.
            </p>
            <Link
              href="/privacy"
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#C6F432] transition-colors hover:text-[#E2FC80]"
            >
              Privacy policy
              <span aria-hidden>→</span>
            </Link>
          </div>
          <a
            href="https://github.com/thesajidalam"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[#3C3570] bg-[#1B1738] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-[#C6F432] hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C6F432] transition-transform group-hover:scale-110" />
            <span className="text-slate-400">Made by</span>
            <span className="font-semibold text-[#FFF3E0]">@thesajidalam</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
