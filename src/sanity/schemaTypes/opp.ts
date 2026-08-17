import { defineType, defineField } from 'sanity';

export const opp = defineType({
  name: 'opp',
  title: 'ОПП',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва ОПП',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Короткий опис ОПП',
      type: 'text',
    }),
    defineField({
      name: 'semesters',
      title: 'Семестри та блоки',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'semesterBlock',
          title: 'Блок семестру',
          fields: [
            {
              name: 'title',
              title: 'Заголовок (наприклад, Блок 1. 1 семестр)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'subjects',
              title: 'Дисципліни блоку',
              type: 'array',
              of: [{ type: 'reference', to: [{ type: 'subject' }] }],
            },
          ],
        },
      ],
    }),
  ],
});