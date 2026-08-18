import Link from 'next/link'
import { client } from '@/sanity/lib/client'

interface OPP {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

const OPPS_QUERY = `*[_type == "opp"]{
  _id,
  title,
  slug,
  description
}`

export default async function HomePage() {
  const opps: OPP[] = await client.fetch(OPPS_QUERY)

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto space-y-12">
      <section className="text-center space-y-8 pt-6 pb-10 border-b border-slate-800/80">
        <div className="relative inline-block group">
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500 rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition duration-500"></div>
          
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden border-4 border-slate-700/80 bg-slate-900 shadow-2xl flex items-center justify-center">
            <img
              src="/logo.jpg"
              alt="Логотип Дніпровського фахового коледжу радіоелектроніки"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            Дніпровський фаховий коледж радіоелектроніки
          </h1>
          <p className="text-blue-400 font-bold text-xl md:text-2xl">
            Каталог вибіркових дисциплін
          </p>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Оберіть освітньо-професійну програму для перегляду вибіркових предметів та силабусів або увійдіть до кабінету для голосування.
          </p>

          <div className="pt-2">
            <Link
              href="/select"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl text-sm md:text-base transition-all shadow-xl shadow-blue-500/25"
            >
              🎓 Обрати дисципліни (Кабінет студента)
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-100">
          Освітньо-професійні програми
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {opps.map((opp) => (
            <Link
              key={opp._id}
              href={`/opp/${opp.slug.current}`}
              className="group block p-6 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                {opp.title}
              </h3>
              {opp.description && (
                <p className="text-slate-400 text-sm mt-2 line-clamp-2">
                  {opp.description}
                </p>
              )}
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                Переглянути дисципліни →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}