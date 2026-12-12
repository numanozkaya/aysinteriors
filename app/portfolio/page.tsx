import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PortfolioGrid from '@/components/PortfolioGrid'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolyo — Ays Interiors | İç Mimarlık Projeleri',
  description: 'Ays Interiors iç mimarlık proje portfolyosu. Tamamlanan salon, mutfak, banyo, yatak odası, ofis ve ticari mekan iç tasarım projelerimizi inceleyin.',
  keywords: ['iç mimarlık proje', 'iç tasarım portfolyo', 'salon tasarımı', 'mutfak tasarımı', 'iç mimarlık örnekleri', 'interior design portfolio turkey'],
  openGraph: {
    title: 'Portfolyo — Ays Interiors | İç Mimarlık Projeleri',
    description: 'Tamamlanan iç mimarlık ve tasarım projelerimiz. Konut, ofis ve ticari mekan iç tasarım örnekleri.',
    type: 'website',
    locale: 'tr_TR',
  },
  alternates: { canonical: 'https://aysinteriors.com/portfolio' },
}

export default async function PortfolioPage() {
  const supabase = await createClient()

  const [{ data: projects }, { data: categories }] = await Promise.all([
    supabase
      .from('projects')
      .select('*, category:categories(id,name,slug), images:project_images(id,url,storage_path,is_cover,sort_order)')
      .order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('sort_order'),
  ])

  // Display order: these rooms first, doors and lighting last, everything else keeps its admin sort_order.
  const FIRST = ['banyo', 'mutfak', 'yatak-odasi', 'salon']
  const LAST = ['kapi-tasarimi', 'aydinlatma']
  const rank = (slug?: string | null) => {
    if (!slug) return 500
    if (FIRST.includes(slug)) return FIRST.indexOf(slug)
    if (LAST.includes(slug)) return 1000 + LAST.indexOf(slug)
    return 100
  }
  const orderedCategories = [...(categories ?? [])].sort((a, b) => rank(a.slug) - rank(b.slug))
  const categoryPos = new Map(orderedCategories.map((c, i) => [c.slug, i]))
  const orderedProjects = [...(projects ?? [])].sort(
    (a, b) => (categoryPos.get(a.category?.slug) ?? 999) - (categoryPos.get(b.category?.slug) ?? 999),
  )

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="page-hero-content">
          <h1>Portfolyo</h1>
          <p>Her mekan, bir hikaye taşır</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <PortfolioGrid
            projects={orderedProjects as any}
            categories={orderedCategories}
          />
        </div>
      </section>
      <Footer />
    </>
  )
}
