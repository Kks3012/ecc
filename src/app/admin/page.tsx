'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'

interface ChoiceRecord {
  _id: string
  submittedAt: string
  student: {
    fullName: string
    studentCard: string
    course: number
    group: string
    oppTitle: string
  }
  subjects: { title: string }[]
}

export default function AdminDashboardPage() {
  const [authorized, setAuthorized] = useState<boolean | null>(null)
  const [adminUser, setAdminUser] = useState<{ name: string; email: string } | null>(null)
  const [authError, setAuthError] = useState('')

  const [choices, setChoices] = useState<ChoiceRecord[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedOpp, setSelectedOpp] = useState('ALL')
  const [selectedCourse, setSelectedCourse] = useState('ALL')
  const [selectedGroup, setSelectedGroup] = useState('ALL')

  // Перевірка сесії Sanity при завантаженні
  useEffect(() => {
    const verifySanityAdmin = async () => {
      let token = null

      // Шукаємо токен авторизації Sanity у localStorage браузера
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('__sanity_auth_token')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(key) || '{}')
            token = parsed.token || parsed
          } catch {
            token = localStorage.getItem(key)
          }
          break
        }
      }

      if (!token) {
        setAuthorized(false)
        setAuthError('Для доступу необхідно авторизуватися в Sanity Studio.')
        return
      }

      try {
        const res = await fetch('/api/admin/verify-sanity', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })

        const data = await res.json()

        if (res.ok && data.authorized) {
          setAuthorized(true)
          setAdminUser(data.user)
          fetchChoices()
        } else {
          setAuthorized(false)
          setAuthError(data.error || 'Недостатньо прав доступу.')
        }
      } catch {
        setAuthorized(false)
        setAuthError('Помилка перевірки прав доступу.')
      }
    }

    verifySanityAdmin()
  }, [])

  const fetchChoices = async () => {
    const query = `*[_type == "studentChoice"] | order(submittedAt desc){
      _id,
      submittedAt,
      "student": student->{
        fullName,
        studentCard,
        course,
        group,
        "oppTitle": opp->title
      },
      "subjects": selectedSubjects[]->{ title }
    }`
    const data = await client.fetch(query)
    setChoices(data)
    setLoadingData(false)
  }

  const handleReset = async (choiceId: string, studentCard: string, name: string) => {
    if (!confirm(`Ви дійсно хочете скинути вибір студента ${name}?`)) return

    const res = await fetch('/api/admin/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ choiceId, studentCard }),
    })

    if (res.ok) {
      alert('Вибір скасовано!')
      fetchChoices()
    } else {
      alert('Помилка скидання.')
    }
  }

  // Екран перевірки доступу
  if (authorized === null) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-slate-400">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Перевірка прав доступу Sanity...</span>
        </div>
      </main>
    )
  }

  // Екран відмови в доступі
  if (authorized === false) {
    return (
      <main className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-slate-900 border border-red-500/30 p-8 rounded-3xl max-w-md w-full text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-red-950/80 border border-red-500/40 rounded-2xl flex items-center justify-center mx-auto text-3xl">
            🔒
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-100">Доступ обмежено</h1>
            <p className="text-slate-400 text-xs leading-relaxed">{authError}</p>
          </div>
          <div className="pt-2 space-y-3">
            <Link
              href="/studio"
              className="block w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/20"
            >
              Увійти в Sanity Studio
            </Link>
            <Link href="/" className="block text-xs text-slate-500 hover:text-slate-300 transition-colors">
              Повернутися на головну
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const uniqueOpps = Array.from(new Set(choices.map((c) => c.student?.oppTitle).filter(Boolean)))
  const uniqueGroups = Array.from(new Set(choices.map((c) => c.student?.group).filter(Boolean))).sort()

  const filteredChoices = choices.filter((item) => {
    const matchesSearch =
      item.student?.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      item.student?.studentCard?.toLowerCase().includes(search.toLowerCase())
    const matchesOpp = selectedOpp === 'ALL' || item.student?.oppTitle === selectedOpp
    const matchesCourse = selectedCourse === 'ALL' || String(item.student?.course) === selectedCourse
    const matchesGroup = selectedGroup === 'ALL' || item.student?.group === selectedGroup

    return matchesSearch && matchesOpp && matchesCourse && matchesGroup
  })

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto space-y-8">
      {/* Шапка з інформацією про адміна */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-black text-slate-100">
              Панель моніторингу вибору
            </h1>
            <span className="px-2.5 py-1 bg-green-950 border border-green-500/30 text-green-400 text-[10px] font-bold uppercase rounded-lg">
              Admin Verified
            </span>
          </div>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Авторизовано як <strong className="text-slate-200">{adminUser?.name || adminUser?.email}</strong>
          </p>
        </div>
        <div className="bg-blue-950/60 border border-blue-500/30 px-5 py-3 rounded-2xl text-center">
          <span className="text-xs text-slate-400 block font-medium">Знайдено студентів</span>
          <span className="text-2xl font-black text-blue-400">{filteredChoices.length}</span>
        </div>
      </div>

      {/* Фільтри */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Пошук (ПІБ / Квиток)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        />

        <select
          value={selectedOpp}
          onChange={(e) => setSelectedOpp(e.target.value)}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="ALL">Усі освітні програми</option>
          {uniqueOpps.map((opp) => (
            <option key={opp} value={opp}>{opp}</option>
          ))}
        </select>

        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="ALL">Усі курси</option>
          <option value="1">1 Курс</option>
          <option value="2">2 Курс</option>
          <option value="3">3 Курс</option>
          <option value="4">4 Курс</option>
        </select>

        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        >
          <option value="ALL">Усі групи</option>
          {uniqueGroups.map((group) => (
            <option key={group} value={group}>Група {group}</option>
          ))}
        </select>
      </div>

      {/* Таблиця */}
      {loadingData ? (
        <div className="text-center py-12 text-slate-500">Завантаження результатів...</div>
      ) : filteredChoices.length === 0 ? (
        <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-400">
          Записів не знайдено
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-800 rounded-2xl bg-slate-900/80 shadow-xl">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] font-bold border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Студент</th>
                <th className="px-6 py-4">Студентський</th>
                <th className="px-6 py-4">ОПП</th>
                <th className="px-6 py-4">Курс / Група</th>
                <th className="px-6 py-4">Обрані дисципліни</th>
                <th className="px-6 py-4">Дата</th>
                <th className="px-6 py-4 text-right">Дія</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredChoices.map((row) => (
                <tr key={row._id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-100">
                    {row.student?.fullName || '—'}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-blue-400">
                    {row.student?.studentCard || '—'}
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-200">
                    {row.student?.oppTitle || '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold">
                      {row.student?.course ? `${row.student.course} курс` : '—'} • {row.student?.group || '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                      {row.subjects?.map((sub, idx) => (
                        <li key={idx}>{sub.title}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                    {row.submittedAt ? new Date(row.submittedAt).toLocaleString('uk-UA') : '—'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleReset(row._id, row.student?.studentCard, row.student?.fullName)}
                      className="px-3 py-1.5 bg-red-950/60 hover:bg-red-900/80 border border-red-500/30 text-red-300 text-xs font-semibold rounded-lg transition-all"
                    >
                      Скинути вибір
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}