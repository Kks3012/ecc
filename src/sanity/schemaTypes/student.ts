import { defineType, defineField } from 'sanity';

export const student = defineType({
  name: 'student',
  title: 'Студенти',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'ПІБ Студента',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'studentCard',
      title: 'Номер студентського квитка',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'group',
      title: 'Група (наприклад, КІ-21-1)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'course',
      title: 'Курс',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: 'opp',
      title: 'Освітня програма',
      type: 'reference',
      to: [{ type: 'opp' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'maxChoices',
      title: 'Скільки дисциплін може обрати',
      type: 'number',
      initialValue: 3,
    }),
    defineField({
      name: 'isSubmitted',
      title: 'Вибір зроблено',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      card: 'studentCard',
      group: 'group',
      oppTitle: 'opp.title',
    },
    prepare({ title, card, group, oppTitle }) {
      return {
        title: title || 'Без імені',
        subtitle: `${group ? `Гр. ${group}` : ''} • ${card || ''} • ${oppTitle || ''}`,
      };
    },
  },
});