import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'mediaAppearance',
  title: 'Media Appearance',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
    }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Keynote', value: 'Keynote' },
          { title: 'Grand Rounds', value: 'Grand Rounds' },
          { title: 'Conference Talk', value: 'Conference Talk' },
          { title: 'Panel', value: 'Panel' },
          { title: 'Podcast', value: 'Podcast' },
          { title: 'Interview', value: 'Interview' },
          { title: 'Webinar', value: 'Webinar' },
        ],
      },
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'isInternational',
      title: 'International',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'venue',
    },
  },
})
