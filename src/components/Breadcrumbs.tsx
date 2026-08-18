import Link from 'next/link'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex items-center space-x-2 text-xs md:text-sm text-slate-400 flex-wrap gap-y-1">
        <li>
          <Link href="/" className="hover:text-blue-400 transition-colors">
            Головна
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center space-x-2">
            <span className="text-slate-600">/</span>
            {item.href ? (
              <Link 
                href={item.href} 
                className="hover:text-blue-400 transition-colors max-w-[150px] md:max-w-xs truncate"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-200 font-medium max-w-[200px] md:max-w-md truncate">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}