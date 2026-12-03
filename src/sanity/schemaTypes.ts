import { defineType, defineField } from 'sanity'

export const serviceType = defineType({
  name: 'service',
  title: 'Agency Service',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDesc',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'metricsBadge',
      title: 'Metrics Lift Badge (e.g. +420% Organic Search)',
      type: 'string',
    }),
    defineField({
      name: 'deliverables',
      title: 'Strategic Deliverables',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'content',
      title: 'Full Methodology & Details',
      type: 'text',
      rows: 6,
    }),
  ],
})

export const caseStudyType = defineType({
  name: 'caseStudy',
  title: 'Case Study & Portfolio',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Digital Marketing', value: 'Digital Marketing' },
          { title: 'UI/UX Design', value: 'UI/UX Design' },
          { title: 'SEO & Content', value: 'SEO & Content' },
          { title: 'Branding', value: 'Branding' },
        ],
      },
    }),
    defineField({
      name: 'summary',
      title: 'Executive Summary',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'results',
      title: 'Quantified KPI Metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Metric Label', type: 'string' },
            { name: 'value', title: 'Value (e.g. +540%)', type: 'string' },
          ],
        },
      ],
    }),
  ],
})

export const postType = defineType({
  name: 'post',
  title: 'Blog & Editorial Playbook',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
    }),
    defineField({
      name: 'author',
      title: 'Author Name',
      type: 'string',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'body',
      title: 'Article Body',
      type: 'text',
      rows: 10,
    }),
  ],
})

export const schemaTypes = [serviceType, caseStudyType, postType]
