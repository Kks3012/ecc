import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { PortableText, PortableTextComponents } from '@portabletext/react'
import Breadcrumbs from '@/components/Breadcrumbs'
import SyllabusViewer from '@/components/SyllabusViewer'

const PAGE_DATA_QUERY = `{
  "opp": *[_type == "opp" && slug.current == $slug][0]{ title },
  "subject": *[_type == "subject" && slug.current == $subjectSlug][0]{
    _id,
    title,
    description,
    credits,
    lecturer,
    controlType,
    "syllabusUrl": syllabus.asset->url
  }
}`

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="text-xl font-bold text-slate-100 mt-6 mb-3">{children}</h2>,
    h3: ({ children }) => <h3 className="text-lg font-semibold text-slate-100 mt-4 mb-2">{children}</h3>,
    normal: ({ children }) => <p className="text-slate-300 text-base leading-relaxed mb-4">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc list-inside space-y-2 text-slate-300 mb-4">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal list-inside space-y-2 text-slate-300 mb-4">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-slate-100">{children}</strong>,
    link: ({ value, children }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
        {children}
      </a>
    ),
  },
}

interface Props {
  params: Promise<{ slug: string; subjectSlug: string }>
}

export default async function SubjectPage({ params }: Props) {
  const { slug, subjectSlug } = await params
  const { opp, subject } = await client.fetch(PAGE_DATA_QUERY, { slug, subjectSlug })

  if (!subject) {
    notFound()
  }

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto space-y-8">
      <Breadcrumbs 
        items={[
          { label: opp?.title || 'Освітня програма', href: `/opp/${slug}` },
          { label: subject.title }
        ]} 
      />

      <header className="space-y-4 border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3">
          {subject.credits && (
            <span className="px-3 py-1 bg-blue-950/80 text-blue-400 border border-blue-800/60 rounded-full text-xs font-semibold">
              {subject.credits} ECTS
            </span>
          )}
          {subject.controlType && (
            <span className="px-3 py-1 bg-purple-950/80 text-purple-300 border border-purple-800/60 rounded-full text-xs font-semibold capitalize">
              {subject.controlType}
            </span>
          )}
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-100 tracking-tight">
          {subject.title}
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Анотація та опис дисципліни
          </h2>
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8">
            {Array.isArray(subject.description) ? (
              <PortableText value={subject.description} components={portableTextComponents} />
            ) : (
              <p className="text-slate-300 text-base leading-relaxed">
                {subject.description || 'Опис дисципліни поки відсутній.'}
              </p>
            )}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl sticky top-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
              Деталі курсу
            </h3>

            <div className="space-y-4 text-sm">
              <div>
                <span className="text-xs text-slate-500 block mb-1">Викладач</span>
                <p className="text-slate-200 font-medium">{subject.lecturer || 'Не вказано'}</p>
              </div>

              <div>
                <span className="text-xs text-slate-500 block mb-1">Обсяг дисципліни</span>
                <p className="text-slate-200 font-medium">{subject.credits ? `${subject.credits} ECTS` : 'Не вказано'}</p>
              </div>

              <div>
                <span className="text-xs text-slate-500 block mb-1">Форма контролю</span>
                <p className="text-slate-200 font-medium capitalize">{subject.controlType || 'Не вказано'}</p>
              </div>
            </div>

            {subject.syllabusUrl && (
              <div className="pt-2 border-t border-slate-800">
                <SyllabusViewer url={subject.syllabusUrl} />
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}