import { NextRequest, NextResponse } from 'next/server'
import { getPortfolioBySlug, voteCount } from '@/lib/repository'
import { hostnameOf, absoluteUrl } from '@/lib/utils'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await getPortfolioBySlug(slug)
  if (!p) {
    return new NextResponse('Portfolio not found', { status: 404, headers: { 'Content-Type': 'text/plain' } })
  }

  const overall = p.score?.overallScore ?? 0
  const color =
    overall >= 90 ? '#3DDC97' : overall >= 75 ? '#5EE6A8' : overall >= 60 ? '#FFB224' : overall >= 40 ? '#FF6B4A' : '#F2556B'
  const votes = await voteCount(p.id).catch(() => 0)
  const host = hostnameOf(p.portfolioUrl)

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:transparent;height:100vh;width:300px;display:flex;align-items:center;justify-content:center;overflow:hidden}
    .card{
      position:relative;width:300px;height:64px;display:flex;align-items:center;gap:10px;padding:0 12px;
      background:#1B1738;
      border-radius:16px;text-decoration:none;overflow:hidden;
      box-shadow:inset 0 0 0 1px #3C3570,4px 4px 0 #7B5CFF;transition:transform .12s ease,box-shadow .12s ease;
    }
    .tile{flex:0 0 auto;width:28px;height:28px;border-radius:9px;background:#C6F432;display:flex;align-items:center;justify-content:center;color:#17142E;font-family:ui-monospace,'Cascadia Code',Menlo,Consolas,monospace;font-size:12px;font-weight:800;letter-spacing:-1px}
    .mid{flex:1 1 auto;min-width:0}
    .name{font-size:13px;font-weight:650;color:#FFF3E0;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .host{font-size:10px;color:#A59DBF;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .bar{height:3px;border-radius:99px;background:#0F0D22;margin-top:5px;overflow:hidden}
    .fill{height:100%;border-radius:99px;background:#C6F432}
    .score{flex:0 0 auto;font-size:20px;font-weight:800;line-height:1;letter-spacing:-0.5px;min-width:38px;text-align:right}
    .brand{flex:0 0 auto;margin-left:2px;font-size:13px;font-weight:800;color:#C6F432;letter-spacing:-0.2px}
    .grow{transition:transform .18s ease,box-shadow .18s ease}
    a.card:hover .tile{transform:scale(1.06)}
    a.card:hover .score{transform:translateX(-1px)}
    a.card:hover{transform:translate(-1px,-1px);box-shadow:inset 0 0 0 1px #7B5CFF,5px 5px 0 #7B5CFF}
  </style>
</head>
<body>
  <a class="card" href="${esc(absoluteUrl(p.portfolioUrl))}" target="_blank" rel="noopener noreferrer" title="View ${esc(p.name)}">
    <span class="tile">&lt;/&gt;</span>
    <span class="mid">
      <span class="name">${esc(p.name)}</span>
      <span class="host">${esc(host)}${votes > 0 ? ` · ${votes} votes` : ''}</span>
      <span class="bar"><span class="fill" style="width:${Math.max(4, Math.min(100, overall))}%"></span></span>
    </span>
    <span class="score" style="color:${color}">${overall}</span>
    <span class="brand">&#8599;</span>
  </a>
</body>
</html>`

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}