import { NextRequest, NextResponse } from 'next/server'
import { getPortfolioBySlug } from '@/lib/repository'
import { getScoreColor, hostnameOf } from '@/lib/utils'
import { scoreLabel } from '@/lib/scoring'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function scoreHex(score: number): string {
  if (score >= 90) return '#5EE6A8'
  if (score >= 75) return '#3DDC97'
  if (score >= 60) return '#FFB224'
  if (score >= 40) return '#FF6B4A'
  return '#F2556B'
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await getPortfolioBySlug(slug)
  if (!p) {
    return new NextResponse('Portfolio not found', { status: 404 })
  }

  const overall = p.score?.overallScore ?? 0
  const color = scoreHex(overall)
  const label = scoreLabel(overall).label
  const name = esc(p.name)
  const host = esc(hostnameOf(p.portfolioUrl))
  const tech = (p.technologies ?? []).slice(0, 5).map(esc)

  const techChips = tech
    .map(
      (t, i) =>
        `<rect x="${44 + i * 166}" y="448" width="154" height="36" rx="18" fill="#221D45"/>
         <text x="${131 + i * 166}" y="472" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="19" fill="#FFF3E0">#${t}</text>`,
    )
    .join('')

  const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0F0D22"/>
  <circle cx="1040" cy="120" r="260" fill="#7B5CFF" opacity="0.16"/>
  <circle cx="120" cy="560" r="220" fill="#FF6B4A" opacity="0.10"/>

  <text x="48" y="60" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="26" fill="#C6F432" letter-spacing="1">DEVFOLIO</text>

  <text x="48" y="250" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="64" fill="#FFF3E0">${name}</text>
  <text x="48" y="306" font-family="Inter,system-ui,sans-serif" font-size="34" fill="#A59DBF">${host}</text>

  <circle cx="980" cy="285" r="118" fill="none" stroke="rgba(190,160,194,0.16)" stroke-width="18"/>
  <circle cx="980" cy="285" r="118" fill="none" stroke="${color}" stroke-width="18" stroke-linecap="round"
    stroke-dasharray="${2 * Math.PI * 118}" stroke-dashoffset="${2 * Math.PI * 118 * (1 - overall / 100)}" transform="rotate(-90 980 285)"/>
  <text x="980" y="300" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="76" fill="${color}">${overall}</text>
  <text x="980" y="356" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="26" fill="${color}">${esc(label)}</text>

  ${techChips}

  <text x="48" y="540" font-family="Inter,system-ui,sans-serif" font-size="26" fill="#A59DBF">${p.health === 'healthy' ? '● Healthy' : p.health === 'needs_attention' ? '● Needs attention' : '● Status unknown'}</text>
  <text x="48" y="596" font-family="Inter,system-ui,sans-serif" font-size="22" fill="#A59DBF">Scored across Performance · Accessibility · SEO · Design · Content</text>

  <rect x="850" y="540" width="302" height="62" rx="31" fill="#C6F432"/>
  <text x="1001" y="579" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="26" fill="#17142E">Check my score</text>
  <text x="1001" y="612" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="19" fill="#C6F432">gitdevfolio.vercel.app</text>
</svg>`

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
