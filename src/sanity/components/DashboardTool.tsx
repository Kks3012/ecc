'use client'

import { useEffect, useState } from 'react'
import { useClient } from 'sanity'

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

export function DashboardTool() {
  const client = useClient({ apiVersion: '2024-01-01' })
  const [choices, setChoices] = useState<ChoiceRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedOpp, setSelectedOpp] = useState('ALL')
  const [selectedCourse, setSelectedCourse] = useState('ALL')
  const [selectedGroup, setSelectedGroup] = useState('ALL')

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
    setLoading(false)
  }

  useEffect(() => {
    fetchChoices()
  }, [])

  const handleReset = async (choiceId: string, studentCard: string, name: string) => {
    if (!confirm(`Ви дійсно хочете скинути вибір студента ${name}?`)) return

    try {
      if (choiceId) await client.delete(choiceId)
      const student = await client.fetch(`*[_type == "student" && studentCard == $card][0]{ _id }`, { card: studentCard })
      if (student?._id) {
        await client.patch(student._id).set({ isSubmitted: false }).commit()
      }
      alert('Вибір успішно скасовано!')
      fetchChoices()
    } catch {
      alert('Помилка при виконанні дії')
    }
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
    <div style={{ padding: '24px', background: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #1e293b', paddingBottom: '16px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Панель моніторингу вибору</h1>
          <p style={{ color: '#94a3b8', fontSize: '13px', marginTop: '4px' }}>Аналітика та моніторинг у реальному часі</p>
        </div>
        <div style={{ background: '#172554', border: '1px solid #1d4ed8', padding: '8px 16px', borderRadius: '12px', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block' }}>Знайдено</span>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#60a5fa' }}>{filteredChoices.length}</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Пошук (ПІБ / Квиток)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '10px 14px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '13px' }}
        />
        <select
          value={selectedOpp}
          onChange={(e) => setSelectedOpp(e.target.value)}
          style={{ padding: '10px 14px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '13px' }}
        >
          <option value="ALL">Усі освітні програми</option>
          {uniqueOpps.map((opp) => <option key={opp} value={opp}>{opp}</option>)}
        </select>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          style={{ padding: '10px 14px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '13px' }}
        >
          <option value="ALL">Усі курси</option>
          {[1, 2, 3, 4].map((c) => <option key={c} value={String(c)}>{c} Курс</option>)}
        </select>
        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          style={{ padding: '10px 14px', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '13px' }}
        >
          <option value="ALL">Усі групи</option>
          {uniqueGroups.map((g) => <option key={g} value={g}>Група {g}</option>)}
        </select>
      </div>

      {loading ? (
        <p style={{ color: '#64748b', textAlign: 'center' }}>Завантаження даних...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: '#020617', borderBottom: '1px solid #334155', color: '#94a3b8' }}>
              <th style={{ padding: '12px' }}>Студент</th>
              <th style={{ padding: '12px' }}>Квиток</th>
              <th style={{ padding: '12px' }}>ОПП</th>
              <th style={{ padding: '12px' }}>Курс / Група</th>
              <th style={{ padding: '12px' }}>Обрані дисципліни</th>
              <th style={{ padding: '12px' }}>Дата</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>Дія</th>
            </tr>
          </thead>
          <tbody>
            {filteredChoices.map((row) => (
              <tr key={row._id} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>{row.student?.fullName || '—'}</td>
                <td style={{ padding: '12px', color: '#60a5fa', fontFamily: 'monospace' }}>{row.student?.studentCard || '—'}</td>
                <td style={{ padding: '12px' }}>{row.student?.oppTitle || '—'}</td>
                <td style={{ padding: '12px' }}>{row.student?.course} к. • {row.student?.group}</td>
                <td style={{ padding: '12px' }}>
                  <ul style={{ margin: 0, paddingLeft: '16px' }}>
                    {row.subjects?.map((s, i) => <li key={i}>{s.title}</li>)}
                  </ul>
                </td>
                <td style={{ padding: '12px', color: '#94a3b8' }}>{row.submittedAt ? new Date(row.submittedAt).toLocaleString('uk-UA') : '—'}</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>
                  <button
                    onClick={() => handleReset(row._id, row.student?.studentCard, row.student?.fullName)}
                    style={{ background: '#7f1d1d', border: '1px solid #ef4444', color: '#fca5a5', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                  >
                    Скинути
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}