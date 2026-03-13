import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'publication',
  title: 'Publication',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authors',
      title: 'Authors',
      type: 'string',
    }),
    defineField({
      name: 'journal',
      title: 'Journal',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
    }),
    defineField({
      name: 'pmid',
      title: 'PMID',
      type: 'string',
    }),
    defineField({
      name: 'doi',
      title: 'DOI',
      type: 'string',
    }),
    defineField({
      name: 'researchArea',
      title: 'Research Area',
      type: 'string',
      options: {
        list: [
          { title: 'Shared Decision-Making', value: 'Shared Decision-Making' },
          { title: 'Overdiagnosis', value: 'Overdiagnosis' },
          { title: 'Health Disparities', value: 'Health Disparities' },
          { title: 'Patient-Reported Outcomes', value: 'Patient-Reported Outcomes' },
          { title: 'Basic Science', value: 'Basic Science' },
          { title: 'Other', value: 'Other' },
        ],
      },
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'publicationType',
      title: 'Publication Type',
      type: 'string',
      options: {
        list: [
          { title: 'Peer-Reviewed', value: 'Peer-Reviewed' },
          { title: 'Editorial', value: 'Editorial' },
          { title: 'Letter', value: 'Letter' },
          { title: 'Book Chapter', value: 'Book Chapter' },
          { title: 'Commentary', value: 'Commentary' },
        ],
      },
    }),
    defineField({
      name: 'abstract',
      title: 'Abstract',
      type: 'text',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'journal',
    },
  },
})
