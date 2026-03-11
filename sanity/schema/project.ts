import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Project Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule) => Rule.required().integer().min(2010).max(2030),
    }),
    defineField({
      name: 'roleTitle',
      title: 'Role Title',
      type: 'string',
      description: 'e.g., "Principal Product Designer"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'client',
      title: 'Client / Organization',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      description: 'Short 1-2 sentence overview for cards',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isNDA',
      title: 'NDA / Password Protected',
      type: 'boolean',
      description: 'Check this for NAB Home Ownership and other confidential work',
      initialValue: false,
    }),
    defineField({
      name: 'outcomesShort',
      title: 'Outcomes (Short)',
      type: 'text',
      description: 'Brief bullet-style outcomes for cards',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'cardImage',
      title: 'Card Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Thumbnail for Work page grid',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Accessibility', value: 'accessibility' },
          { title: 'Government', value: 'government' },
          { title: 'Design Systems', value: 'design-systems' },
          { title: 'Research', value: 'research' },
          { title: 'Mobile', value: 'mobile' },
          { title: 'Service Design', value: 'service-design' },
          { title: 'B2B SaaS', value: 'b2b-saas' },
        ],
      },
    }),
    defineField({
      name: 'overview',
      title: 'Overview',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Context, challenge, your mandate',
    }),
    defineField({
      name: 'problem',
      title: 'Problem',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'What was broken / opportunity',
    }),
    defineField({
      name: 'approach',
      title: 'Approach',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Process: research → flows → interaction → UI',
    }),
    defineField({
      name: 'solution',
      title: 'Solution',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Key screens/flows with captions',
    }),
    defineField({
      name: 'outcomes',
      title: 'Outcomes',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Metrics, qualitative impact, what changed',
    }),
    defineField({
      name: 'reflection',
      title: 'What I Learned',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Process learnings, accessibility takeaways',
    }),
    defineField({
      name: 'gallery',
      title: 'Image Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'externalLink',
      title: 'External Link',
      type: 'url',
      description: 'Optional link to live project or case study',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'client',
      media: 'cardImage',
    },
  },
})
