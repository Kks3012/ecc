'use client'

import { useState } from 'react'
import Link from 'next/link'

export interface Subject {
  _id: string
  title: string
  slug?: { current: string }
  description?: string
  credits?: number
  lecturer?: string
  controlType?: string
}

export interface Semester {
  _key: string
  title: string
  subjects?: Subject[]
}

interface Props {
  semesters: Semester[]
  oppSlug: string
}

export default function DisciplineSearchList({ semesters, oppSlug }: Props) {
  const [search, setSearch] = useState('')
  const [controlFilter, setControlFilter] = useState<'all' | 'залік' | 'іспит'>('all')

  // Фільтрація предметів усередині кожного семестру
  const filteredSemesters = semesters.map((semester) => {
    const subjects = (semester.subjects || []).filter((subject) => {
      const matchesSearch = 
        subject.title.toLowerCase().includes(search.toLowerCase()) ||
        (subject.lecturer && subject.lecturer.toLowerCase().includes(search.toLowerCase()))

      const matchesControl = 
        controlFilter === 'all' || 
        subject.controlType?.toLowerCase() === controlFilter

      return matchesSearch && matchesControl
    })

    return { ...semester, subjects }
  })

  const hasAnyResults = filteredSemesters.some((s) => s.subjects.length > 0)

  return (
    <div className="space-y-6">
      {/* Панель пошуку та фільтрів */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-900/80 p-4 border border-slate-800 rounded-2xl">
        <input
          type="text"
          placeholder="Пошук за назвою або викладачем..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-sm"
        />

        <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
          <span className="text-xs text-slate-400 whitespace-nowrap">Контроль:</span>
          <button
            onClick={() => setControlFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              controlFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Всі
          </button>
          <button
            onClick={() => setControlFilter('залік')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              controlFilter === 'залік'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Залік
          </button>
          <button
            onClick={() => setControlFilter('іспит')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              controlFilter === 'іспит'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Іспит
          </button>
        </div>
      </div>

      {/* Список предметів */}
      {hasAnyResults ? (
        <div className="space-y-8">
          {filteredSemesters.map((semester) => {
            if (semester.subjects.length === 0) return null

            return (
              <div key={semester._key || semester.title} className="space-y-4">
                {semester.title && (
                  <h3 className="text-lg font-semibold text-blue-400 border-l-2 border-blue-500 pl-3">
                    {semester.title}
                  </h3>
                )}

                <div className="grid grid-cols-1 gap-4">
                  {semester.subjects.map((subject) => (
                    <Link
                      key={subject._id}
                      href={`/opp/${oppSlug}/${subject.slug?.current || subject._id}`}
                      className="block p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3 hover:border-blue-500/50 hover:bg-slate-800/60 transition-all group shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="text-xl font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">
                          {subject.title}
                        </h4>

                        <div className="flex flex-wrap gap-2 text-xs">
                          {subject.credits && (
                            <span className="px-2.5 py-1 bg-blue-950 text-blue-300 border border-blue-800 rounded-full font-medium">
                              {subject.credits} ECTS
                            </span>
                          )}
                          {subject.controlType && (
                            <span className="px-2.5 py-1 bg-purple-950 text-purple-300 border border-purple-800 rounded-full font-medium capitalize">
                              {subject.controlType}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-slate-400 text-sm line-clamp-2">
                        {subject.description || 'Опис дисципліни поки відсутній.'}
                      </p>

                      <div className="flex items-center justify-between pt-2 text-xs text-slate-500 border-t border-slate-800/80">
                        <span>{subject.lecturer ? `Викладач: ${subject.lecturer}` : ''}</span>
                        <span className="text-blue-400 font-medium group-hover:underline">
                          Перейти до дисципліни →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-slate-900/40 border border-slate-800 rounded-2xl">
          <p className="text-slate-400 text-sm">Дисциплін за вашим запитом не знайдено.</p>
        </div>
      )}
    </div>
  )
}