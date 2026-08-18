import { NextResponse } from 'next/server'
import { writeClient } from '@/sanity/lib/writeClient'

export async function POST(req: Request) {
  try {
    const { studentId, selectedSubjectIds } = await req.json()

    // 1. Створюємо документ з вибором
    await writeClient.create({
      _type: 'studentChoice',
      student: { _type: 'reference', _ref: studentId },
      selectedSubjects: selectedSubjectIds.map((id: string) => ({
        _type: 'reference',
        _ref: id,
        _key: id,
      })),
      submittedAt: new Date().toISOString(),
    })

    // 2. Відмічаємо, що студент пройшов голосування
    await writeClient.patch(studentId).set({ isSubmitted: true }).commit()

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Помилка збереження вибору' }, { status: 500 })
  }
}