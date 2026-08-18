import { defineType, defineField } from 'sanity';

export const studentChoice = defineType({
  name: 'studentChoice',
  title: 'Результати вибору студентів',
  type: 'document',
  fields: [
    defineField({
      name: 'student',
      title: 'Студент',
      type: 'reference',
      to: [{ type: 'student' }],
    }),
    defineField({
      name: 'selectedSubjects',
      title: 'Обрані дисципліни',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'subject' }] }],
    }),
    defineField({
      name: 'submittedAt',
      title: 'Дата та час подання',
      type: 'datetime',
    }),
  ],
  preview: {
    select: {
      studentName: 'student.fullName',
      studentCard: 'student.studentCard',
      date: 'submittedAt',
    },
    prepare({ studentName, studentCard, date }) {
      const formattedDate = date ? new Date(date).toLocaleString('uk-UA') : '';
      return {
        title: studentName || 'Невідомий студент',
        subtitle: `${studentCard || ''} • ${formattedDate}`,
      };
    },
  },
});