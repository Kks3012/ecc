import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 md:w-14 md:h-14 relative flex-shrink-0 rounded-full overflow-hidden border-2 border-slate-700 bg-slate-900 flex items-center justify-center shadow-lg shadow-blue-500/10 group-hover:border-blue-500 group-hover:shadow-blue-500/25 transition-all duration-300">
            <img
              src="/logo.jpg"
              alt="Логотип ДФКР"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-slate-100 text-sm sm:text-base leading-tight group-hover:text-blue-400 transition-colors">
              Дніпровський фаховий коледж радіоелектроніки
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline mt-0.5">
              Каталог освітніх програм та вибіркових дисциплін
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm text-slate-400">
          <Link 
            href="/" 
            className="hover:text-blue-400 transition-colors font-medium text-xs sm:text-sm hidden sm:block"
          >
            Головна
          </Link>
          <Link 
            href="/select" 
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-blue-500/20"
          >
            Кабінет студента →
          </Link>
        </nav>
      </div>
    </header>
  )
}