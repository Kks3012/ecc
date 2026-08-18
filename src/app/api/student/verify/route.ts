import { NextResponse } from 'next/server'
import { writeClient } from '@/sanity/lib/writeClient'

export async function POST(req: Request) {
  try {
    const { studentCard } = await req.json()

    const student = await writeClient.fetch(
      `*[_type == "student" && studentCard == $card][0]{
        _id,
        fullName,
        studentCard,
        course,
        group,
        maxChoices,
        isSubmitted,
        "opp": opp->{
          _id,
          title,
          slug,
          semesters[]{
            _key,
            title,
            subjects[]->{ _id, title, credits, lecturer, controlType }
          }
        }
      }`,
      { card: studentCard.trim() },
      { perspective: 'previewDrafts', useCdn: false }
    )

    if (!student) {
      return NextResponse.json({ error: 'Студента з таким номером квитка не знайдено' }, { status: 404 })
    }

    return NextResponse.json({ student })
  } catch (error) {
    return NextResponse.json({ error: 'Помилка сервера' }, { status: 500 })
  }
}