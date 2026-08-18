import { defineType, defineField } from 'sanity';

export const subject = defineType({
  name: 'subject',
  title: 'Дисципліна',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Назва дисципліни',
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
      title: 'Опис / Силабус',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'credits',
      title: 'Кількість кредитів ECTS',
      type: 'number',
    }),
    defineField({
      name: 'lecturer',
      title: 'Викладач',
      type: 'string',
    }),
    defineField({
      name: 'controlType',
      title: 'Форма контролю',
      type: 'string',
      options: {
        list: [
          { title: 'Залік', value: 'залік' },
          { title: 'Іспит', value: 'іспит' },
        ],
      },
    }),
    defineField({
      name: 'syllabus',
      title: 'Силабус (PDF)',
      type: 'file',
      options: {
        accept: '.pdf',
      },
    }),
  ],
});