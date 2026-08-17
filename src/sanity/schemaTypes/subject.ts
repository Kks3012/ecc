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
  ],
});