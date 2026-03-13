import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'grant',
  title: 'Grant',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'grantNumber',
      title: 'Grant Number',
      type: 'string',
    }),
    defineField({
      name: 'funder',
      title: 'Funder',
      type: 'string',
    }),
    defineField({
      name: 'amount',
      title: 'Amount',
      type: 'string',
    }),
    defineField({
      name: 'dateRange',
      title: 'Date Range',
      type: 'string',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'PI', value: 'PI' },
          { title: 'Co-PI', value: 'Co-PI' },
          { title: 'Co-I', value: 'Co-I' },
        ],
      },
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'isMeritAward',
      title: 'Merit Award',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'funder',
    },
  },
})
