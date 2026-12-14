'use strict';

const PAGE_CONTENT_SEEDS = {
  home: {
    audienceNote: 'Primary homepage covering all core services, methodology, AI search readiness, and client proof.',
    hero: {
      eyebrow: 'Digital Growth & Technical AI SEO Studio',
      headline: 'Design. Develop. Dominate.',
      subheadline: 'the digital space.',
      supportingText: '',
      badgeText: 'Bengaluru · San Francisco',
      primaryCtaLabel: 'Start a project',
      primaryCtaUrl: '/contact',
      secondaryCtaLabel: '',
      secondaryCtaUrl: '',
    },
    sections: [
      {
        __component: 'sections.rich-text',
        sectionKey: 'intro',
        enabled: true,
        eyebrow: 'Who we are',
        heading: 'Every brand deserves the best growth experience.',
        body: 'We are KPI Kraft — a Bengaluru-born digital growth studio. We connect search, paid media, social, conversion and brand into one accountable system, so every click has a job and every rupee has a return. Strategy first, vanity metrics never.',
        ctaLabel: 'Explore our services',
        ctaUrl: '/services',
        tone: 'cream',
      },
      {
        __component: 'sections.stats-bar',
        sectionKey: 'intro-proof',
        enabled: true,
        eyebrow: 'Verified footprint',
        heading: 'Measured across every engagement',
        subheading: '',
        stats: [
          { tag: '120+', title: 'Brands grown' },
          { tag: '4.9/5', title: 'Google rating' },
          { tag: '9', title: 'Sectors engineered' },
          { tag: '98%', title: 'Retention' },
        ],
      },
      {
        __component: 'sections.feature-grid',
        sectionKey: 'methodology',
        enabled: true,
        eyebrow: 'How we work',
        heading: 'Three stages. One compounding pod.',
        subheading: 'Every engagement follows a clear 90-day growth operating rhythm.',
        tone: 'white',
        items: [
          {
            tag: 'Insight',
            title: 'Discover',
            description: 'We zoom in on your goals, buyers and numbers — auditing SEO, paid media, funnel friction and the stories your brand is already telling.',
          },
          {
            tag: 'Architecture',
            title: 'Design',
            description: 'Then we zoom out: one 90-day roadmap where brand, content, interfaces and channels are built to compound instead of compete.',
          },
          {
            tag: 'Compounding',
            title: 'Dominate',
            description: 'We connect every specialist into one accountable pod, execute weekly and reallocate budget to what creates verified pipeline.',
          },
        ],
      },
      {
        __component: 'sections.rich-text',
        sectionKey: 'technology',
        enabled: true,
        eyebrow: 'Human-led, tech-enabled',
        heading: 'Technology changes. People still matter.',
        body: 'AI helps us research faster, test more and make smarter decisions. But the advantage was never the tool — it is the strategy, creativity and accountability behind it. That is why a senior KPI Kraft pod stays in the room from first audit to final report.\n\nSearch is changing. Buyers are asking machines. We make sure your brand is the answer, not a footnote.',
        ctaLabel: 'Schedule an introduction',
        ctaUrl: '/contact',
        secondaryCtaLabel: 'Explore AI search',
        secondaryCtaUrl: '/services/seo',
        tone: 'cream',
      },
      {
        __component: 'sections.feature-grid',
        sectionKey: 'ai-search',
        enabled: true,
        eyebrow: 'AI search',
        heading: 'When buyers ask AI, be the answer. Not a footnote.',
        subheading: 'Google AI Overviews already reach billions of searches a month, and assistants like ChatGPT, Gemini and Perplexity cite only a handful of sources per answer. We structure your site, entities, schema and content so your brand is one of them.',
        ctaLabel: 'Explore SEO & GEO work',
        ctaUrl: '/services/seo',
        tone: 'white',
        items: [
          {
            tag: '01',
            title: 'Entity & answer-first content',
            description: 'Pages built to be retrieved, understood and quoted by LLMs — not keyword-stuffed for a blue-link SERP.',
          },
          {
            tag: '02',
            title: 'Schema & citation strategy',
            description: 'Organization, Service, FAQ and Speakable markup that machines trust, plus third-party corroboration.',
          },
          {
            tag: '03',
            title: 'AI visibility tracking',
            description: 'Monthly Brand Radar reports across Google AI Overviews, ChatGPT, Perplexity and Gemini.',
          },
        ],
      },
      {
        __component: 'sections.feature-grid',
        sectionKey: 'why-kpi',
        enabled: true,
        eyebrow: 'Why KPI Kraft',
        heading: 'Most agencies hand you a template. We engineer a system.',
        subheading: 'A B2B SaaS platform cannot be scaled like a D2C beauty brand. We tailor the architecture around how your buyers actually discover and purchase — then hold ourselves to the number.',
        ctaLabel: 'Talk to a growth strategist',
        ctaUrl: '/contact',
        tone: 'cream',
        items: [
          {
            tag: 'Listening',
            title: 'We listen & understand',
            description: 'We diagnose your business model, sales cycle and margin constraints in detail before outlining a single channel recommendation.',
          },
          {
            tag: 'Honesty',
            title: 'We stand by our word',
            description: 'Zero over-promising or vanity metrics. You receive realistic revenue forecasts, clear ownership and transparent KPI governance.',
          },
          {
            tag: 'Ethics',
            title: 'White-hat authority only',
            description: 'No brittle hacks or risky shortcuts. We deploy durable technical SEO, clean first-party tracking and brand equity that compounds.',
          },
          {
            tag: 'Teamwork',
            title: 'Senior integrated pod',
            description: 'Strategists, UI engineers and paid media buyers in one Slack channel with rapid weekly execution cycles.',
          },
        ],
      },
      {
        __component: 'sections.rich-text',
        sectionKey: 'client-voices',
        enabled: true,
        eyebrow: 'Client voices',
        heading: 'Trusted by growth leaders',
        body: 'Named clients, the seat they hold and the outcome they signed off on.',
        tone: 'white',
      },
      {
        __component: 'sections.stats-bar',
        sectionKey: 'clients',
        enabled: true,
        eyebrow: 'Clients & outcomes',
        heading: 'A selection of our clients.',
        subheading: 'Founders, CMOs and growth teams who trusted one accountable pod with search, brand, product and paid media.',
        stats: [
          { tag: '120+', title: 'Verified reviews' },
          { tag: '4.9/5', title: 'Average client rating' },
          { tag: '48', title: 'Growth capabilities' },
          { tag: '8', title: 'Sectors engineered' },
        ],
      },
    ],
  },

  services: {
    audienceNote: 'Overview hub linking all 5 digital marketing practices and searchable capability catalog.',
    hero: {
      eyebrow: 'What we do',
      headline: 'Growth, engineered.',
      subheadline: 'Five practices, one senior pod. We connect search, media, social, conversion and brand into a single accountable growth system — built around how your buyers actually discover and decide.',
      primaryCtaLabel: 'Book a growth audit',
      primaryCtaUrl: '/contact',
    },
    sections: [
      {
        __component: 'sections.rich-text',
        sectionKey: 'practices',
        enabled: true,
        eyebrow: 'The practices',
        heading: 'Pick a lane, or let us connect all of them.',
        tone: 'cream',
      },
      {
        __component: 'sections.rich-text',
        sectionKey: 'capabilities',
        enabled: true,
        eyebrow: 'Capabilities on file',
        heading: 'Everything we can put to work.',
        tone: 'cream',
      },
    ],
  },

  'case-studies': {
    audienceNote: 'Verified client outcomes index across SEO, Paid Media, CRO, and Web Engineering.',
    hero: {
      eyebrow: 'Selected work',
      headline: 'Proof, not promises.',
      subheadline: 'Every engagement below reports the same numbers we are held to in the weekly review — search, conversion, pipeline and revenue deltas attached.',
    },
    sections: [
      {
        __component: 'sections.rich-text',
        sectionKey: 'index',
        enabled: true,
        eyebrow: 'The index',
        heading: 'Engagements on file.',
        tone: 'cream',
      },
    ],
  },

  blog: {
    audienceNote: 'Technical SEO, AI Overview citation playbooks, and attribution research notes.',
    hero: {
      eyebrow: 'Agency playbooks & research',
      headline: 'Search & growth insights, written as engineering notes.',
      subheadline: 'Documented method beats opinion — every entry ends in a number you can audit.',
      supportingText: 'Tactical write-ups on Google AI Overviews, bento interface psychology, server-side CAPI attribution and technical SEO architecture for Next.js applications. No gated PDFs: the framework is the post.',
    },
    sections: [],
  },

  pricing: {
    audienceNote: 'Monthly and quarterly growth pod retainers tailored to stage and velocity.',
    hero: {
      eyebrow: 'Engagement models',
      badgeText: 'Predictable retainers',
      headline: 'Transparent investment for predictable revenue',
      subheadline: 'No hidden hourly fees. Partner with a dedicated senior growth pod driving continuous measurable pipeline.',
    },
    sections: [
      {
        __component: 'sections.rich-text',
        sectionKey: 'tiers',
        enabled: true,
        eyebrow: 'Retainer tiers',
        heading: 'Choose your growth pod',
        body: 'All figures in USD, per month, per engagement. Every tier is delivered by senior practitioners — the difference is scope, velocity and depth of accountability.',
        tone: 'cream',
      },
    ],
  },

  contact: {
    audienceNote: 'Quote intake and 48-hour free KPI & SEO audit request page routed to info@kpikraft.com.',
    hero: {
      eyebrow: 'Direct growth engineering',
      badgeText: 'Reply within 48 hours',
      headline: 'Claim your free KPI & SEO audit',
      subheadline: 'Receive a bespoke video teardown of your Google AI Overview rankings, paid search acquisition gaps, and conversion friction points within 48 hours.',
    },
    sections: [
      {
        __component: 'sections.rich-text',
        sectionKey: 'form-section',
        enabled: true,
        eyebrow: 'Audit request',
        heading: 'Tell us what you need to fix',
        body: 'Everything below goes straight to the senior squad’s inbox at info@kpikraft.com and our CMS inbox.',
        tone: 'cream',
      },
    ],
  },

  'services-seo': {
    audienceNote: 'Technical SEO, Generative AI Engine Optimization (GEO), local SEO, and enterprise search architecture.',
    hero: {
      eyebrow: 'Search & AI Citation Architecture',
      badgeText: '05',
      headline: 'SEO & AI search',
      subheadline: 'Technical crawl excellence, schema entity graphs and Generative AI visibility built to rank first across Google, ChatGPT and Perplexity.',
      primaryCtaLabel: 'Request SEO audit',
      primaryCtaUrl: '/contact',
    },
    sections: [],
  },

  'services-digital-marketing': {
    audienceNote: 'Full-funnel demand generation, CRO, email lifecycle marketing, and high-converting bento web design.',
    hero: {
      eyebrow: 'Full-Funnel Acquisition & CRO',
      badgeText: '01',
      headline: 'DIGITAL marketing',
      subheadline: 'Conversion-engineered landing pages, B2B demand engines and automated lifecycle revenue pipelines.',
      primaryCtaLabel: 'Start growth plan',
      primaryCtaUrl: '/contact',
    },
    sections: [],
  },

  'services-brand-performance': {
    audienceNote: 'Algorithmic paid search, Meta CAPI server-side tracking, and performance creative scaling.',
    hero: {
      eyebrow: 'Algorithmic Paid Scaling',
      badgeText: '02',
      headline: 'BRAND performance',
      subheadline: 'Data-driven Google Ads, Meta CAPI and omnichannel media buying scaled with strict ROAS and margin guardrails.',
      primaryCtaLabel: 'Audit ad spend',
      primaryCtaUrl: '/contact',
    },
    sections: [],
  },

  'services-social-media-marketing': {
    audienceNote: 'LinkedIn executive authority, short-form video reels, and social pipeline distribution.',
    hero: {
      eyebrow: 'Organic Reach & Paid Social',
      badgeText: '03',
      headline: 'SOCIAL MEDIA marketing',
      subheadline: 'High-retention video reels, LinkedIn executive authority and community-first creative engines engineered for conversion.',
      primaryCtaLabel: 'Scale social pipeline',
      primaryCtaUrl: '/contact',
    },
    sections: [],
  },

  'services-consulting': {
    audienceNote: 'Fractional CMO advisory, GA4 server-side attribution, and multi-market go-to-market strategy.',
    hero: {
      eyebrow: 'Executive Growth Advisory',
      badgeText: '04',
      headline: 'GROWTH consulting',
      subheadline: 'Fractional CMO leadership, go-to-market positioning and unit-economics diagnostics for ambitious scaling teams.',
      primaryCtaLabel: 'Book advisory session',
      primaryCtaUrl: '/contact',
    },
    sections: [],
  },
};

module.exports = { PAGE_CONTENT_SEEDS };
