import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { token } = await req.json()
    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID

    if (!token) {
      return NextResponse.json({ error: 'Сесію Sanity не знайдено' }, { status: 401 })
    }

    // 1. Отримуємо профіль користувача в Sanity
    const userRes = await fetch('https://api.sanity.io/v2021-06-07/users/me', {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!userRes.ok) {
      return NextResponse.json({ error: 'Сесія Sanity застаріла або недійсна' }, { status: 401 })
    }

    const userData = await userRes.json()

    // 2. Отримуємо склад учасників проекту Sanity
    const projectRes = await fetch(`https://api.sanity.io/v2021-06-07/projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (!projectRes.ok) {
      return NextResponse.json({ error: 'У вас немає доступу до цього проєкту Sanity' }, { status: 403 })
    }

    const projectData = await projectRes.json()
    const member = projectData.members?.find((m: any) => m.id === userData.id)

    // Перевіряємо наявність ролі адміністратора
    const isAdmin = member && (member.role === 'administrator' || member.role === 'admin')

    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Доступ заборонено. Потрібні права адміністратора у Sanity.' },
        { status: 403 }
      )
    }

    return NextResponse.json({
      authorized: true,
      user: {
        name: userData.name || userData.email,
        email: userData.email,
        role: member.role,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Помилка верифікації' }, { status: 500 })
  }
}