export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 mt-auto py-8 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Освітні програми та вибіркові дисципліни.</p>
        <p className="text-slate-600">Розроблено на Next.js & Sanity</p>
      </div>
    </footer>
  )
}