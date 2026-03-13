import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'Resident', value: 'Resident' },
          { title: 'Clinical Fellow', value: 'Clinical Fellow' },
          { title: 'Postdoc', value: 'Postdoc' },
          { title: 'Medical Student', value: 'Medical Student' },
          { title: 'Undergraduate', value: 'Undergraduate' },
          { title: 'Faculty', value: 'Faculty' },
        ],
      },
    }),
    defineField({
      name: 'institution',
      title: 'Institution',
      type: 'string',
    }),
    defineField({
      name: 'project',
      title: 'Project',
      type: 'text',
    }),
    defineField({
      name: 'dateRange',
      title: 'Date Range',
      type: 'string',
    }),
    defineField({
      name: 'outcomes',
      title: 'Outcomes',
      type: 'text',
    }),
    defineField({
      name: 'isCurrent',
      title: 'Current',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
    },
  },
})
