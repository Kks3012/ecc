import { defineType, defineField } from 'sanity';

export const homePage = defineType({
  name: 'homePage',
  title: 'Головна сторінка',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок сторінки',
      type: 'string',
    }),
    defineField({
      name: 'blocks',
      title: 'Інформаційні блоки',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'infoBlock',
          title: 'Інфо-блок',
          fields: [
            { name: 'heading', title: 'Заголовок блоку', type: 'string' },
            { name: 'text', title: 'Текст', type: 'text' },
          ],
        },
      ],
    }),
    defineField({
      name: 'opps',
      title: 'ОПП на головній сторінці',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'opp' }] }],
    }),
  ],
});