import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 252 252" fill="none" aria-hidden="true" className={className}>
      <rect x="10" y="12" width="240" height="240" rx="56" fill="#7B5CFF" />
      <rect width="240" height="240" rx="56" fill="#0F0D22" />
      <rect x="28" y="28" width="88" height="88" rx="20" fill="#FFF3E0" />
      <circle cx="72" cy="66" r="30" fill="#7B5CFF" />
      <circle cx="72" cy="56" r="10" fill="#FFF3E0" />
      <path d="M52 88Q52 72 72 72Q92 72 92 88A30 30 0 0 1 52 88Z" fill="#FFF3E0" />
      <rect x="124" y="28" width="88" height="88" rx="20" fill="#7B5CFF" />
      <circle cx="168" cy="66" r="30" fill="#C6F432" />
      <circle cx="168" cy="56" r="10" fill="#7B5CFF" />
      <path d="M148 88Q148 72 168 72Q188 72 188 88A30 30 0 0 1 148 88Z" fill="#7B5CFF" />
      <rect x="28" y="124" width="88" height="88" rx="20" fill="#FF6B4A" />
      <circle cx="72" cy="162" r="30" fill="#FFF3E0" />
      <circle cx="72" cy="152" r="10" fill="#FF6B4A" />
      <path d="M52 184Q52 168 72 168Q92 168 92 184A30 30 0 0 1 52 184Z" fill="#FF6B4A" />
      <rect x="124" y="124" width="88" height="88" rx="20" fill="#C6F432" />
      <circle cx="168" cy="162" r="30" fill="#17142E" />
      <circle cx="168" cy="152" r="10" fill="#C6F432" />
      <path d="M148 184Q148 168 168 168Q188 168 188 184A30 30 0 0 1 148 184Z" fill="#C6F432" />
      <circle cx="120" cy="120" r="21" fill="#FFF3E0" stroke="#0F0D22" strokeWidth="6" />
      <g stroke="#17142E" strokeWidth="3">
        <rect x="108" y="120" width="16" height="8" rx="4" transform="rotate(-45 116 124)" />
        <rect x="116" y="112" width="16" height="8" rx="4" transform="rotate(-45 124 116)" />
      </g>
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="DevFolio — curated developer portfolios, rated with transparency"
    >
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105" />
      <span className="font-display text-xl font-extrabold tracking-tight text-[#FFF3E0]">
        Dev<span className="text-[#C6F432]">Folio</span>
      </span>
    </Link>
  )
}
