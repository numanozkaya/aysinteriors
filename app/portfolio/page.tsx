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

  // Same sequence as the magazine view: grouped by the admin category order (newest first inside
  // each category, stable sort keeps the created_at order), uncategorised projects last.
  // All-caps names ("YAŞAM ALANI TASARIMLARI") are shown in title case like the other categories.
  const titleCase = (s: string) =>
    s === s.toLocaleUpperCase('tr')
      ? s.toLocaleLowerCase('tr').replace(/(^|[\s-])(\S)/g, (_m, a: string, b: string) => a + b.toLocaleUpperCase('tr'))
      : s
  const orderedCategories = (categories ?? []).map(c => ({ ...c, name: titleCase(c.name) }))
  const categoryPos = new Map(orderedCategories.map((c, i) => [c.slug, i]))

  // Projects saved without a category ("KAPI TASARIMLARI", "AYDINLATMA"…) are matched to one by the
  // first word of the category slug, so they land in the right group instead of a trailing "Diğer".
  const plain = (s: string) =>
    s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim()
  const guessCategory = (title: string) => {
    const t = plain(title)
    return orderedCategories.find(c => t.startsWith(plain(c.slug.split('-')[0]))) ?? null
  }
  const withCategory = (projects ?? []).map(p => ({
    ...p,
    category: orderedCategories.find(c => c.slug === p.category?.slug) ?? guessCategory(p.title ?? ''),
  }))

  const orderedProjects = [...withCategory].sort(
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
