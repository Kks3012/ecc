import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import DisciplineSearchList from '@/components/DisciplineSearchList'
import Breadcrumbs from '@/components/Breadcrumbs'

const OPP_SINGLE_QUERY = `*[_type == "opp" && slug.current == $slug][0]{
  title,
  "description": coalesce(pt::text(description), description),
  semesters[]{
    _key,
    title,
    subjects[]->{
      _id,
      title,
      slug,
      "description": coalesce(pt::text(description), description),
      credits,
      lecturer,
      controlType
    }
  }
}`

interface Props {
  params: Promise<{ slug: string }>
}

export default async function OppPage({ params }: Props) {
  const { slug } = await params
  const opp = await client.fetch(OPP_SINGLE_QUERY, { slug })

  if (!opp) {
    notFound()
  }

  const hasSubjects = opp.semesters?.some((s: any) => s.subjects?.length > 0)

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-4xl mx-auto space-y-8">
      <Breadcrumbs items={[{ label: opp.title }]} />

      <header className="space-y-4 border-b border-slate-800 pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-blue-500">
          {opp.title}
        </h1>
        {opp.description && (
          <p className="text-slate-300 text-base leading-relaxed">
            {opp.description}
          </p>
        )}
      </header>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100">
          Вибіркові дисципліни
        </h2>

        {hasSubjects ? (
          <DisciplineSearchList semesters={opp.semesters} oppSlug={slug} />
        ) : (
          <p className="text-slate-500 italic">
            До цієї освітньої програми ще не додано жодної дисципліни.
          </p>
        )}
      </section>
    </main>
  )
}