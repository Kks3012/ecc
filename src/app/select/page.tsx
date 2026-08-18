'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function StudentSelectionPage() {
  const [cardInput, setCardInput] = useState('')
  const [student, setStudent] = useState<any>(null)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await fetch('/api/student/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentCard: cardInput }),
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error)
      return
    }

    setStudent(data.student)
  }

  const toggleSubject = (id: string) => {
    if (selectedSubjects.includes(id)) {
      setSelectedSubjects(selectedSubjects.filter((sId) => sId !== id))
    } else {
      if (selectedSubjects.length >= (student?.maxChoices || 3)) {
        alert(`Ви можете обрати максимум ${student?.maxChoices || 3} дисциплін.`)
        return
      }
      setSelectedSubjects([...selectedSubjects, id])
    }
  }

  const handleSubmit = async () => {
    if (selectedSubjects.length === 0) {
      alert('Будь ласка, оберіть хоча б одну дисципліну.')
      return
    }

    setLoading(true)
    const res = await fetch('/api/student/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: student._id,
        selectedSubjectIds: selectedSubjects,
      }),
    })

    setLoading(false)
    if (res.ok) {
      setSubmitted(true)
    } else {
      alert('Помилка при збереженні. Спробуйте пізніше.')
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen p-6 md:p-12 max-w-2xl mx-auto text-center space-y-6">
        <div className="p-8 bg-slate-900 border border-green-500/40 rounded-3xl space-y-4 shadow-2xl">
          <span className="text-5xl">🎉</span>
          <h1 className="text-2xl font-bold text-slate-100">Дякуємо! Ваш вибір успішно збережено.</h1>
          <p className="text-slate-400 text-sm">Результати передано до навчальної частини коледжу.</p>
          <Link href="/" className="inline-block mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-all">
            На головну
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-3xl mx-auto space-y-8">
      {!student ? (
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 max-w-md mx-auto shadow-2xl">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-slate-100">Авторизація студента</h1>
            <p className="text-slate-400 text-xs">Введіть номер студентського квитка для верифікації</p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Номер студентського квитка</label>
              <input
                type="text"
                value={cardInput}
                onChange={(e) => setCardInput(e.target.value)}
                placeholder="наприклад, KB12345678"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
            </div>

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/20"
            >
              {loading ? 'Перевірка...' : 'Увійти та обрати'}
            </button>
          </form>
        </div>
      ) : student.isSubmitted ? (
        <div className="p-8 bg-slate-900 border border-yellow-500/40 rounded-3xl text-center space-y-4">
          <span className="text-4xl">⚠️</span>
          <h2 className="text-xl font-bold text-slate-100">Ви вже зробили свій вибір!</h2>
          <p className="text-slate-400 text-sm">Повторне голосування для студента {student.fullName} заблоковане.</p>
        </div>
      ) : (
        <div className="space-y-8">
          <header className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
            <h1 className="text-xl font-bold text-slate-100">Вітаємо, {student.fullName}!</h1>
            <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
              <span>Програма: <strong className="text-blue-400 font-semibold">{student.opp?.title}</strong></span>
              <span>•</span>
              <span>Курс: <strong className="text-slate-200">{student.course}</strong></span>
              <span>•</span>
              <span>Група: <strong className="text-slate-200">{student.group || '—'}</strong></span>
            </div>
            <p className="text-xs text-purple-400 font-medium pt-2">
              Необхідно обрати дисциплін: {selectedSubjects.length} / {student.maxChoices}
            </p>
          </header>

          <div className="space-y-6">
            {student.opp?.semesters?.map((sem: any) => (
              <div key={sem._key} className="space-y-3">
                <h3 className="text-base font-bold text-slate-300 border-l-2 border-blue-500 pl-3">{sem.title}</h3>
                <div className="grid grid-cols-1 gap-3">
                  {sem.subjects?.map((sub: any) => {
                    const isSelected = selectedSubjects.includes(sub._id)
                    return (
                      <div
                        key={sub._id}
                        onClick={() => toggleSubject(sub._id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-950/60 border-blue-500 shadow-lg shadow-blue-500/10'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <h4 className="font-semibold text-sm text-slate-100">{sub.title}</h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {sub.credits && `${sub.credits} ECTS | `}
                            {sub.lecturer && `Викладач: ${sub.lecturer}`}
                          </p>
                        </div>
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center border text-xs font-bold ${
                          isSelected ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-700 text-transparent'
                        }`}>
                          ✓
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || selectedSubjects.length === 0}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base rounded-2xl transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50"
          >
            {loading ? 'Збереження...' : 'Підтвердити та відправити вибір'}
          </button>
        </div>
      )}
    </main>
  )
}