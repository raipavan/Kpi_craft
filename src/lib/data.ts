export interface SiteSettingsData {
  id: string
  agencyName: string
  tagline: string
  accentTheme: string
  contactEmail: string
  contactPhone: string
  address: string
  titleTemplate: string
  defaultOgImage: string
  robotsTxt: string
  updatedAt: Date
}

export interface SeoPluginData {
  id: string
  name: string
  provider: string
  category: string
  description: string
  enabled: boolean
  connected: boolean
  configJson: string
  lastSynced?: Date | null
  updatedAt: Date
}

export interface ServiceData {
  id: string
  slug: string
  title: string
  shortDesc: string
  content: string
  icon: string
  metricsBadge: string
  featuresJson: string
  order: number
  published: boolean
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  seoScore: number
  category: string
  image?: string
}

export interface CaseStudyData {
  id: string
  slug: string
  title: string
  clientName: string
  year: string
  category: string
  summary: string
  challenge: string
  solution: string
  resultsJson: string
  coverStyle: string
  featured: boolean
  published: boolean
  focusKeyword: string
  seoTitle: string
  seoDescription: string
  noIndex: boolean
  seoScore: number
  createdAt: Date
}

export interface BlogPostData {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  authorName: string
  readTime: string
  published: boolean
  focusKeyword: string
  secondaryKeywords: string
  seoTitle: string
  seoDescription: string
  canonicalUrl: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  noIndex: boolean
  schemaType: string
  customSchemaJson: string
  seoScore: number
  createdAt: Date
  updatedAt: Date
}

export interface FaqItemData {
  id: string
  question: string
  answer: string
  category: string
  order: number
  published: boolean
}

export interface LeadData {
  id: string
  name: string
  email: string
  company: string
  websiteUrl: string
  service: string
  budget: string
  message: string
  status: string
  createdAt: Date
}

const now = new Date('2026-01-15T10:00:00Z')

export const store: {
  siteSettings: SiteSettingsData
  seoPlugins: SeoPluginData[]
  services: ServiceData[]
  caseStudies: CaseStudyData[]
  blogPosts: BlogPostData[]
  faqs: FaqItemData[]
  leads: LeadData[]
} = {
  siteSettings: {
    id: 'global',
    agencyName: 'KPI Kraft',
    tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
    accentTheme: 'lime',
    contactEmail: 'growth@kpicraft.agency',
    contactPhone: '+1 (555) 382-9012',
    address: 'Service Rd, 1st Block Koramangala, Bengaluru & San Francisco HQ',
    titleTemplate: '%title% | %sitename%',
    defaultOgImage: '/og-default.png',
    robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: https://kpicraft.agency/sitemap.xml`,
    updatedAt: now,
  },

  seoPlugins: [
    {
      id: 'onpage-seo-analyzer',
      name: 'On-Page SEO & Content Analyzer',
      provider: 'KPI Kraft Core (RankMath / Yoast Engine)',
      category: 'onpage',
      description:
        'Real-time 0-100 SEO scoring, focus keyword density, title/meta pixel length, H2/H3 coverage, readability & SERP snippet preview inside all editors.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        minTitleLength: 40,
        maxTitleLength: 60,
        minDescLength: 120,
        maxDescLength: 160,
        optimalDensityMin: 0.8,
        optimalDensityMax: 2.5,
        targetWordCount: 800,
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'google-search-console',
      name: 'Google Search Console Connector',
      provider: 'Google Search Console',
      category: 'search-engines',
      description:
        'Connect verification token for auto-meta injection, inspect URL indexing status, and ping sitemap updates to Googlebot.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        verificationToken: 'google-site-verification=kp1-cr4ft-gsc-verify-token-2026',
        autoPingSitemap: true,
        propertyUrl: 'https://kpicraft.agency',
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'ga4-gtm-connector',
      name: 'Google Analytics 4 & GTM Suite',
      provider: 'Google Analytics',
      category: 'analytics',
      description:
        'Inject GA4 Measurement ID and GTM container script into public pages with automatic conversion tracking on audit submissions and CTA clicks.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        ga4MeasurementId: 'G-KPI99CRAFT',
        gtmContainerId: 'GTM-KPCRFT1',
        trackCtaClicks: true,
        trackLeadSubmissions: true,
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'semrush-ahrefs-connector',
      name: 'Semrush & Ahrefs Keyword Intelligence',
      provider: 'Semrush / Ahrefs API',
      category: 'keyword-research',
      description:
        'Fetch real-time keyword search volume, difficulty (KD%), and search intent directly within the post editor focus keyword bar.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        apiKey: 'demo_semrush_sandbox_key_active',
        providerName: 'semrush',
        defaultCountry: 'us',
        sandboxMode: true,
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'indexnow-instant',
      name: 'IndexNow Instant Indexing',
      provider: 'IndexNow Protocol (Bing, Yandex, Seznam)',
      category: 'search-engines',
      description:
        'Automatically notify search engines whenever blog posts, services, or case studies are created or updated for same-day indexing.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        apiKey: 'b7a9f8e4c3d2e1a0f9b8c7d6e5a4b3c2',
        autoPingOnPublish: true,
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'schema-jsonld-pro',
      name: 'Schema JSON-LD Structured Data Pro',
      provider: 'Schema.org',
      category: 'technical',
      description:
        'Auto-generates Google-compliant rich snippet JSON-LD for MarketingAgency, Services, FAQPage, Articles, and Case Studies.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        enableBreadcrumbs: true,
        enableFaqSchema: true,
        enableOrgSchema: true,
        enableArticleSchema: true,
      }),
      lastSynced: now,
      updatedAt: now,
    },
    {
      id: 'technical-seo-suite',
      name: 'Technical SEO Suite (Sitemap & 301 Redirects)',
      provider: 'KPI Kraft Technical Engine',
      category: 'technical',
      description:
        'Real-time /sitemap.xml generation, robots.txt editor, and zero-latency 301/302 URL redirect manager enforced via Next.js middleware.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        sitemapChangefreq: 'daily',
        includeImages: true,
      }),
      lastSynced: now,
      updatedAt: now,
    },
  ],

  services: [
    // Category 1: SEO
    {
      id: 'srv-1',
      slug: 'technical-ai-seo',
      title: 'Technical & Generative AI SEO',
      shortDesc: 'Dominating search in the era of Google AI Overviews, Perplexity, and algorithmic search.',
      content:
        'We engineer search architecture that captures high-intent traffic across traditional SERPs and modern generative AI discovery engines through crawl auditing, schema graph engineering, and entity-first authority.',
      icon: 'Search',
      metricsBadge: '+420% Organic Search Volume',
      featuresJson: JSON.stringify([
        'AI Overview & LLM Citation Optimization',
        'Entity Authority & Knowledge Graph Schema',
        'Core Web Vitals & Server-Level Performance',
        'Programmatic Landing Page Architecture',
      ]),
      order: 1,
      published: true,
      focusKeyword: 'technical ai seo agency',
      seoTitle: 'Technical & Generative AI SEO Agency | KPI Kraft',
      seoDescription:
        'Scale revenue through AI Overviews, LLM search citation, and enterprise technical SEO built for maximum organic velocity.',
      seoScore: 94,
      category: 'SEO',
      image: '/images/services/seo.jpg',
    },
    {
      id: 'srv-2',
      slug: 'ecommerce-seo',
      title: 'Ecommerce SEO',
      shortDesc: 'Specialized technical & collection-page SEO built to turn product searches into checkout revenue.',
      content:
        'Product schema, faceted navigation optimization, and high-intent commercial keyword architecture that scales organic revenue for Shopify, WooCommerce, and custom storefronts.',
      icon: 'Search',
      metricsBadge: '+260% Organic Revenue',
      featuresJson: JSON.stringify([
        'Product Schema & Rich Snippets',
        'Collection & Facet Indexing Architecture',
        'High-Intent Commercial Buyer Guides',
      ]),
      order: 2,
      published: true,
      focusKeyword: 'ecommerce seo agency',
      seoTitle: 'Ecommerce SEO Services | KPI Kraft',
      seoDescription: 'Scale organic storefront revenue with product schema and collection SEO.',
      seoScore: 93,
      category: 'SEO',
      image: '/images/services/ai-seo.jpg',
    },
    {
      id: 'srv-3',
      slug: 'local-seo',
      title: 'Local SEO & Maps Dominance',
      shortDesc: 'Geo-targeted local search and Google Business Profile optimization to capture high-intent regional enquiries.',
      content:
        'Dominate regional pack rankings with multi-location schema, verified citation velocity, and localized landing pages engineered for immediate inbound calls.',
      icon: 'Search',
      metricsBadge: '+185% Local Calls',
      featuresJson: JSON.stringify([
        'Google Business Profile Authority',
        'Localized Schema & Map Pack Ranking',
        'Review Velocity & Reputation Signals',
      ]),
      order: 3,
      published: true,
      focusKeyword: 'local seo bangalore',
      seoTitle: 'Local SEO & Maps Growth | KPI Kraft',
      seoDescription: 'Capture regional customers with Google Business Profile and local pack optimization.',
      seoScore: 92,
      category: 'SEO',
      image: '/images/services/seo.jpg',
    },
    {
      id: 'srv-4',
      slug: 'seo-audit-services',
      title: 'Enterprise SEO Audit & Recovery',
      shortDesc: 'Deep technical crawl diagnostics, Core Web Vitals remediation, and penalty recovery roadmaps.',
      content:
        'Comprehensive 140-point technical inspection uncovering JavaScript rendering debt, crawl budget waste, cannibalization, and broken entity graphs.',
      icon: 'Search',
      metricsBadge: '100% Core Web Vitals',
      featuresJson: JSON.stringify([
        'Log-File & Crawl Budget Diagnostics',
        'JS Rendering & SSR Indexing Fixes',
        '90-Day Prioritized Remediation Roadmap',
      ]),
      order: 4,
      published: true,
      focusKeyword: 'technical seo audit',
      seoTitle: 'Enterprise Technical SEO Audits | KPI Kraft',
      seoDescription: 'Uncover and resolve technical crawl barriers blocking organic search velocity.',
      seoScore: 91,
      category: 'SEO',
      image: '/images/services/ai-seo.jpg',
    },

    // Category 2: Digital Marketing
    {
      id: 'srv-5',
      slug: 'conversion-rate-optimization',
      title: 'High-Impact UI/UX & Conversion Rate Optimization',
      shortDesc: 'Transform existing traffic into pipeline with data-driven bento interfaces and micro-funnels.',
      content:
        'Great design is measurable. We dismantle bounce friction and analyze user behavior through session recordings, heatmaps, and multivariate A/B testing to elevate conversion rates.',
      icon: 'Layout',
      metricsBadge: '+308% Avg. Conversion Lift',
      featuresJson: JSON.stringify([
        'High-Converting Bento Layouts & Design Systems',
        'Multivariate A/B Testing & Micro-Funnels',
        'Friction Audit & Behavioral Heatmap Analysis',
        'Mobile-First Velocity & Touch Optimization',
      ]),
      order: 5,
      published: true,
      focusKeyword: 'conversion rate optimization agency',
      seoTitle: 'CRO & Conversion UI/UX Design Agency | KPI Kraft',
      seoDescription:
        'Boost landing page conversions and trial signups with bento-style UI/UX design and rigorous multivariate A/B testing.',
      seoScore: 95,
      category: 'Digital Marketing',
      image: '/images/services/cro.jpg',
    },
    {
      id: 'srv-6',
      slug: 'b2b-content-velocity-engine',
      title: 'Authority Content & Thought Leadership Engine',
      shortDesc: 'Founder-led content systems, original research benchmarks, and product-led SEO articles.',
      content:
        'We produce content that moves pipelines—technical whitepapers, executive ghostwriting, and programmatic search hubs that establish undeniable market authority.',
      icon: 'FileText',
      metricsBadge: '1.2M+ Monthly Impressions',
      featuresJson: JSON.stringify([
        'Executive Ghostwriting & LinkedIn Domination',
        'Original Industry Benchmark Research Reports',
        'Product-Led SEO Playbooks & Tutorials',
      ]),
      order: 6,
      published: true,
      focusKeyword: 'b2b content marketing agency',
      seoTitle: 'B2B Authority Content & Thought Leadership | KPI Kraft',
      seoDescription: 'Produce revenue-generating editorial content and founder-led playbooks.',
      seoScore: 91,
      category: 'Digital Marketing',
      image: '/images/services/web-dev.jpg',
    },
    {
      id: 'srv-7',
      slug: 'b2b-lead-generation',
      title: 'B2B Pipeline & Lead Generation',
      shortDesc: 'Specialized demand systems that identify, nurture, and qualify enterprise buyers via intent signals.',
      content:
        'Automated full-funnel lead generation pipelines combining intent-data enrichment, interactive ROI calculators, and segmented multi-touch nurture flows.',
      icon: 'Target',
      metricsBadge: '35% SQL Conversion',
      featuresJson: JSON.stringify([
        'Intent-Based Buyer Targeting',
        'Multi-Touch Nurture Workflows',
        'CRM & Attribution Pipeline Integration',
      ]),
      order: 7,
      published: true,
      focusKeyword: 'b2b lead generation agency',
      seoTitle: 'B2B Lead Generation Systems | KPI Kraft',
      seoDescription: 'Build predictable high-intent B2B pipeline across search and lifecycle automation.',
      seoScore: 90,
      category: 'Digital Marketing',
      image: '/images/services/cro.jpg',
    },
    {
      id: 'srv-8',
      slug: 'email-lifecycle-automation',
      title: 'Email Signature & Lifecycle Marketing',
      shortDesc: 'Automated revenue pipelines across company email signatures, onboarding flows, and churn rescue.',
      content:
        'Turn every employee email and customer touchpoint into an automated revenue asset with dynamic signature banners and behavioral lifecycle sequences.',
      icon: 'Mail',
      metricsBadge: '38% Avg. Open Rate',
      featuresJson: JSON.stringify([
        'Dynamic Centralized Email Signature Banners',
        'Behavior-Triggered SaaS Onboarding Flows',
        'Churn Mitigation & Winback Automation',
      ]),
      order: 8,
      published: true,
      focusKeyword: 'email lifecycle marketing automation',
      seoTitle: 'Email Signature & Lifecycle Automation | KPI Kraft',
      seoDescription: 'Turn customer touchpoints into automated retention and pipeline engines.',
      seoScore: 89,
      category: 'Digital Marketing',
      image: '/images/services/web-dev.jpg',
    },

    // Category 3: Brand Performance
    {
      id: 'srv-9',
      slug: 'performance-paid-media',
      title: 'Performance Paid Media & ROAS Scaling',
      shortDesc: 'Data-engineered Google Ads, Meta, and LinkedIn campaigns with algorithmic bid optimization.',
      content:
        'We design full-funnel paid acquisition systems built on first-party data capture, server-side CAPI tracking, and high-velocity creative testing.',
      icon: 'Target',
      metricsBadge: '4.8x Verified ROAS',
      featuresJson: JSON.stringify([
        'Google Performance Max & Search Architecture',
        'Meta CAPI & Server-Side Event Tracking',
        'B2B Account-Based Marketing on LinkedIn',
        'LTV:CAC Margin Attribution Modeling',
      ]),
      order: 9,
      published: true,
      focusKeyword: 'performance paid media agency',
      seoTitle: 'Performance Paid Media & Google Ads Agency | KPI Kraft',
      seoDescription: 'Algorithmic ROAS bidding, first-party CAPI tracking, and dedicated conversion scaling.',
      seoScore: 93,
      category: 'Brand Performance',
      image: '/images/services/ads.jpg',
    },
    {
      id: 'srv-10',
      slug: 'ppc-services',
      title: 'High-Intent PPC & Search Ads',
      shortDesc: 'Precision Google, Microsoft, and YouTube search campaigns engineered for immediate qualified demand.',
      content:
        'Capture bottom-of-funnel commercial intent while eliminating wasted ad spend through negative keyword sculpting, SKAG/STAG intent grouping, and custom ad-to-page congruence.',
      icon: 'TrendingUp',
      metricsBadge: '350%+ Search ROI',
      featuresJson: JSON.stringify([
        'Commercial Intent Keyword Sculpting',
        'Dedicated Conversion Landing Pages',
        'Automated Bid & Quality Score Audits',
      ]),
      order: 10,
      published: true,
      focusKeyword: 'ppc agency bangalore',
      seoTitle: 'High-Intent PPC Services | KPI Kraft',
      seoDescription: 'Maximize Google Search ROI with precision bidding and bespoke landing pages.',
      seoScore: 91,
      category: 'Brand Performance',
      image: '/images/services/ads.jpg',
    },
    {
      id: 'srv-11',
      slug: 'media-buying',
      title: 'Omnichannel Media Buying & Attribution',
      shortDesc: 'Strategic placement negotiation, programmatic DSP scaling, and closed-loop revenue attribution.',
      content:
        'Full-funnel programmatic media buying across connected channels with transparent incrementality testing and creative fatigue monitoring.',
      icon: 'BarChart3',
      metricsBadge: '-44% Acquisition CPA',
      featuresJson: JSON.stringify([
        'Cross-Channel Spend Reallocation',
        'Server-Side Signal Recovery',
        'Creative Testing Sprints (20+/mo)',
      ]),
      order: 11,
      published: true,
      focusKeyword: 'media buying agency',
      seoTitle: 'Omnichannel Media Buying | KPI Kraft',
      seoDescription: 'Scale paid revenue profitably with closed-loop attribution and creative velocity.',
      seoScore: 90,
      category: 'Brand Performance',
      image: '/images/hero-studio.jpg',
    },

    // Category 4: Social Media Marketing
    {
      id: 'srv-12',
      slug: 'social-media-marketing',
      title: 'Social Media Engine & Community Growth',
      shortDesc: 'Multi-platform content calendars, short-form reels, and organic community engines built to convert.',
      content:
        'End-to-end social growth combining editorial storytelling, viral hook scripting, and data-backed publishing cadences across Instagram, LinkedIn, and YouTube.',
      icon: 'Share2',
      metricsBadge: '12.4M+ Organic Reach',
      featuresJson: JSON.stringify([
        'Short-Form Reels & Hook Scripting',
        'Visual Feed Architecture & Brand Voice',
        'Active Community & Creator Seeding',
      ]),
      order: 12,
      published: true,
      focusKeyword: 'social media marketing agency',
      seoTitle: 'Social Media Marketing Agency | KPI Kraft',
      seoDescription: 'Scale organic brand affinity and qualified leads across Instagram, LinkedIn, and YouTube.',
      seoScore: 92,
      category: 'Social Media Marketing',
      image: '/images/services/social.jpg',
    },
    {
      id: 'srv-13',
      slug: 'linkedin-marketing',
      title: 'LinkedIn Executive & B2B Demand',
      shortDesc: 'Founder ghostwriting, B2B carousel playbooks, and targeted ABM campaigns reaching decision-makers.',
      content:
        'Transform your leadership profiles and company page into your highest-converting B2B outbound and inbound authority magnet.',
      icon: 'Users',
      metricsBadge: '3.2x Executive Pipeline',
      featuresJson: JSON.stringify([
        'Founder & Executive Ghostwriting',
        'High-Save Carousel & Video Assets',
        'Precision ABM Sponsored Content',
      ]),
      order: 13,
      published: true,
      focusKeyword: 'linkedin b2b marketing agency',
      seoTitle: 'LinkedIn B2B Demand & Executive Authority | KPI Kraft',
      seoDescription: 'Turn LinkedIn into a consistent inbound pipeline for enterprise decision-makers.',
      seoScore: 93,
      category: 'Social Media Marketing',
      image: '/images/services/cro.jpg',
    },
    {
      id: 'srv-14',
      slug: 'youtube-marketing',
      title: 'YouTube Growth & Video Funnels',
      shortDesc: 'Search-optimized long-form authority episodes, Shorts hooks, and intent-targeted YouTube Ad funnels.',
      content:
        'Win high-intent video discovery with retention-edited episodes, click-worthy thumbnail engineering, and retargeting video funnels.',
      icon: 'Play',
      metricsBadge: '400% Subscriber Velocity',
      featuresJson: JSON.stringify([
        'Retention Scripting & Thumbnail A/B Tests',
        'YouTube SEO & Discovery Optimization',
        'High-Intent Video Action Campaigns',
      ]),
      order: 14,
      published: true,
      focusKeyword: 'youtube marketing agency',
      seoTitle: 'YouTube Video Growth & Ads | KPI Kraft',
      seoDescription: 'Build evergreen video authority and scalable video acquisition funnels.',
      seoScore: 90,
      category: 'Social Media Marketing',
      image: '/images/services/social.jpg',
    },

    // Category 5: Consulting
    {
      id: 'srv-15',
      slug: 'cmo-on-demand',
      title: 'Fractional CMO & Growth Leadership',
      shortDesc: 'Executive marketing leadership, annual OKR roadmapping, and senior agency/team orchestration.',
      content:
        'Embed a seasoned growth CMO inside your leadership team to architect go-to-market budgets, align sales & marketing KPIs, and eliminate channel waste.',
      icon: 'Briefcase',
      metricsBadge: '3x Revenue Acceleration',
      featuresJson: JSON.stringify([
        '90-Day Revenue & GTM Architecture',
        'Channel Budget & Team Structuring',
        'Board-Level Attribution & KPI Governance',
      ]),
      order: 15,
      published: true,
      focusKeyword: 'fractional cmo india',
      seoTitle: 'Fractional CMO On Demand | KPI Kraft',
      seoDescription: 'Senior strategic growth leadership without full-time executive overhead.',
      seoScore: 94,
      category: 'Consulting',
      image: '/images/services/cro.jpg',
    },
    {
      id: 'srv-16',
      slug: 'marketing-consultant',
      title: 'Full-Funnel Growth & GTM Consulting',
      shortDesc: 'Diagnostic market positioning, pricing architecture, and omnichannel acquisition audits for scaling teams.',
      content:
        'Custom growth sprints resolving unit-economics bottlenecks across messaging, onboarding activation, paid CAC, and organic visibility.',
      icon: 'Sparkles',
      metricsBadge: '+45% Funnel Efficiency',
      featuresJson: JSON.stringify([
        'Competitive Positioning & ICP Messaging',
        'Pricing & Packaging Optimization',
        'Unit Economics & LTV:CAC Modeling',
      ]),
      order: 16,
      published: true,
      focusKeyword: 'digital marketing consulting',
      seoTitle: 'Growth & GTM Marketing Consulting | KPI Kraft',
      seoDescription: 'Data-backed market positioning and full-funnel growth advisory.',
      seoScore: 91,
      category: 'Consulting',
      image: '/images/hero-studio.jpg',
    },
    {
      id: 'srv-17',
      slug: 'brand-strategy-identity',
      title: 'Brand Positioning & Visual Identity Systems',
      shortDesc: 'Memorable brand systems, visual guidelines, and category-defining positioning narratives.',
      content:
        'Craft unmistakable visual identities, typographic systems, and positioning strategies that separate category leaders from commoditized contenders.',
      icon: 'Sparkles',
      metricsBadge: '80+ Brand Systems',
      featuresJson: JSON.stringify([
        'Category Positioning & Narrative Messaging',
        'Complete Design Systems & Brand Tokens',
        'Sales Collateral & Motion Guidelines',
      ]),
      order: 17,
      published: true,
      focusKeyword: 'brand positioning consultant',
      seoTitle: 'Brand Strategy & Identity Consulting | KPI Kraft',
      seoDescription: 'Elevate brand trust and enterprise deal sizes with cohesive design systems.',
      seoScore: 90,
      category: 'Consulting',
      image: '/images/services/web-dev.jpg',
    },
  ],

  caseStudies: [
    {
      id: 'cs-1',
      slug: 'wave-ai-mobile-growth',
      title: 'Scaling Wave AI from Seed to 2.4M ARR via AI-First Search & Paid Media',
      clientName: 'Wave AI Technologies',
      year: '2026',
      category: 'Digital Marketing',
      summary:
        'Engineered a multi-channel growth system combining Google AI Overview optimization with high-intent Paid Search funnels.',
      challenge:
        'Wave AI had a breakthrough product but struggled with soaring customer acquisition costs ($180+ CAC) on saturated ad channels and zero organic visibility in modern LLM searches.',
      solution:
        'Deployed a dual-engine strategy: constructed 80+ programmatic comparison pages optimized for Google AI Overviews and Perplexity citations, while restructuring Paid Search using first-party value-based bidding.',
      resultsJson: JSON.stringify([
        { label: 'Organic Search Volume', value: '+540%' },
        { label: 'Customer Acquisition Cost', value: '-58%' },
        { label: 'Monthly Recurring Revenue', value: '$2.4M' },
        { label: 'Verified Google Ads ROAS', value: '7.4x' },
      ]),
      coverStyle: 'dark-lime',
      featured: true,
      published: true,
      focusKeyword: 'ai startup digital marketing growth case study',
      seoTitle: 'Wave AI Case Study: +540% Organic Volume & 7.4x ROAS | KPI Kraft',
      seoDescription:
        'Read how KPI Kraft scaled Wave AI from early traction to $2.4M ARR with programmatic AI search and value-based paid acquisition.',
      noIndex: false,
      seoScore: 96,
      createdAt: new Date('2026-01-10T10:00:00Z'),
    },
    {
      id: 'cs-2',
      slug: 'lancer-freelance-marketplace',
      title: 'Re-Architecting Lancer: Bento UI/UX Redesign & +280% Conversion Lift',
      clientName: 'Lancer Marketplace',
      year: '2025',
      category: 'UI/UX Design',
      summary:
        'Complete brand overhaul and high-converting bento interface redesign for an enterprise freelance marketplace platform.',
      challenge:
        'Users were bouncing off complex multi-step onboarding forms, leading to an anemic 1.8% signup rate and low client re-engagement.',
      solution:
        'Re-architected the entire web experience with modular bento cards, instant proof pills, inline trust metrics, and an effortless 2-click client onboarding workflow.',
      resultsJson: JSON.stringify([
        { label: 'Signup Conversion Rate', value: '+280%' },
        { label: 'Active Monthly Clients', value: '38,000+' },
        { label: 'Avg. Onboarding Drop-off', value: '-64%' },
        { label: 'Design System Delivery', value: '4 Weeks' },
      ]),
      coverStyle: 'dark-glow',
      featured: true,
      published: true,
      focusKeyword: 'bento ui ux marketplace redesign case study',
      seoTitle: 'Lancer Marketplace UI/UX Redesign Case Study | KPI Kraft',
      seoDescription:
        'How a modern bento interface redesign and streamlined user onboarding triggered a +280% conversion rate surge for Lancer.',
      noIndex: false,
      seoScore: 93,
      createdAt: new Date('2026-01-09T10:00:00Z'),
    },
    {
      id: 'cs-3',
      slug: 'finflow-technical-seo-scale',
      title: 'Enterprise Fintech SEO: Capturing 420,000 High-Intent Monthly Searchers',
      clientName: 'FinFlow Global Banking',
      year: '2025',
      category: 'SEO & Content',
      summary:
        'Full technical SEO revamp, schema entity graph implementation, and high-velocity financial education content architecture.',
      challenge:
        'FinFlow was losing market share to incumbent financial institutions due to JavaScript rendering debt, missing schema hierarchy, and sluggish Core Web Vitals.',
      solution:
        'Migrated to Next.js server-side rendered hubs with sub-second LCP scores, nested JSON-LD financial service schemas, and a 50-article technical authority library.',
      resultsJson: JSON.stringify([
        { label: 'High-Intent Monthly Visitors', value: '420,000+' },
        { label: 'Top 3 Keyword Rankings', value: '1,420+' },
        { label: 'Core Web Vitals Pass Rate', value: '100%' },
        { label: 'Organic Inbound Leads', value: '+315%' },
      ]),
      coverStyle: 'dark-emerald',
      featured: true,
      published: true,
      focusKeyword: 'fintech technical seo enterprise case study',
      seoTitle: 'FinFlow Fintech Technical SEO Architecture Case Study | KPI Kraft',
      seoDescription:
        'How KPI Kraft built sub-second SSR performance and entity schema to capture over 420k high-intent organic monthly searchers.',
      noIndex: false,
      seoScore: 95,
      createdAt: new Date('2026-01-08T10:00:00Z'),
    },
    {
      id: 'cs-4',
      slug: 'nexus-cloud-signature-marketing',
      title: 'Unlocking $1.8M Pipeline via Centralized Employee Email Signature Automation',
      clientName: 'Nexus Cloud Infrastructure',
      year: '2026',
      category: 'Digital Marketing',
      summary:
        'Turned 450+ team email signatures into high-performing dynamic ad spaces generating measurable pipeline.',
      challenge:
        'Nexus had 450 enterprise employees sending 120,000 outgoing emails monthly with inconsistent, unbranded signatures that generated zero pipeline value.',
      solution:
        'Implemented automated dynamic signature banners promoting relevant webinars, product demos, and case studies targeted by customer lifecycle stage.',
      resultsJson: JSON.stringify([
        { label: 'Direct Pipeline Generated', value: '$1.8M' },
        { label: 'Signature CTR', value: '4.8%' },
        { label: 'Demo Bookings Logged', value: '620+' },
        { label: 'Brand Consistency Score', value: '100%' },
      ]),
      coverStyle: 'dark-cyan',
      featured: true,
      published: true,
      focusKeyword: 'email signature marketing automation case study',
      seoTitle: 'Nexus Cloud Email Signature Marketing Case Study | KPI Kraft',
      seoDescription:
        'Discover how Nexus Cloud generated $1.8M in qualified demo pipeline using automated dynamic employee email signatures.',
      noIndex: false,
      seoScore: 91,
      createdAt: new Date('2026-01-07T10:00:00Z'),
    },
    {
      id: 'cs-5',
      slug: 'strata-brand-identity',
      title: 'Crafting the Category-Defining Visual Identity for Strata Health',
      clientName: 'Strata Health Systems',
      year: '2025',
      category: 'Branding',
      summary:
        'Comprehensive brand identity, design tokens, and digital positioning for an innovative digital health pioneer.',
      challenge:
        'Strata had world-class clinical software but suffered from an outdated, clinical visual style that failed to resonate with forward-thinking hospital CIOs.',
      solution:
        'Delivered an energetic brand identity featuring custom modern typography, modular marketing design kits, and an immersive bento design language.',
      resultsJson: JSON.stringify([
        { label: 'Brand Recognition Lift', value: '+74%' },
        { label: 'Enterprise Contract Value', value: '+45%' },
        { label: 'Global Design Awards', value: '3 Wins' },
        { label: 'Asset Library Components', value: '450+' },
      ]),
      coverStyle: 'dark-blue',
      featured: true,
      published: true,
      focusKeyword: 'healthcare b2b branding and design system case study',
      seoTitle: 'Strata Health Brand Identity & Design System Case Study | KPI Kraft',
      seoDescription:
        'How a category-defining brand identity and bento visual system unlocked 45% higher enterprise deal sizes for Strata Health.',
      noIndex: false,
      seoScore: 92,
      createdAt: new Date('2026-01-06T10:00:00Z'),
    },
    {
      id: 'cs-6',
      slug: 'apex-multi-channel-roas',
      title: 'Tripling Paid Revenue for Apex DTC via Algorithmic Media Buying',
      clientName: 'Apex Consumer Labs',
      year: '2025',
      category: 'Digital Marketing',
      summary:
        'First-party attribution architecture, creative iteration sprints, and multi-channel scaling across Meta and Google Ads.',
      challenge:
        'Apex experienced severe signal loss and volatile ad performance post-privacy updates, stalling their growth at $300k/month.',
      solution:
        'Implemented offline conversion tracking, server-side CAPI integration, and a rigorous 20-creative weekly testing sprint cycle.',
      resultsJson: JSON.stringify([
        { label: 'Monthly Ad Revenue', value: '$1.1M+' },
        { label: 'Average Blended ROAS', value: '4.2x' },
        { label: 'Customer Retention Rate', value: '+38%' },
        { label: 'First-Order Profit Margin', value: '+24%' },
      ]),
      coverStyle: 'dark-purple',
      featured: true,
      published: true,
      focusKeyword: 'multi channel paid media roas scaling case study',
      seoTitle: 'Apex DTC Tripled Paid Revenue to $1.1M/mo Case Study | KPI Kraft',
      seoDescription:
        'Learn how server-side tracking and high-velocity creative testing propelled Apex DTC to $1.1M+ in profitable monthly ad revenue.',
      noIndex: false,
      seoScore: 94,
      createdAt: new Date('2026-01-05T10:00:00Z'),
    },
  ],

  blogPosts: [
    {
      id: 'post-1',
      slug: 'google-ai-overviews-seo-playbook',
      title: 'The 2026 Playbook for Dominating Google AI Overviews & Perplexity Citations',
      excerpt:
        'Traditional keyword ranking is evolving. Learn how to engineer your content architecture for LLM citations, entity authority, and top-of-SERP generative summaries.',
      content: `## The Shifting Landscape of Organic Discovery

Search engine optimization has crossed an inflection point. With Google AI Overviews appearing on over 40% of commercial queries and platforms like Perplexity, ChatGPT Search, and Claude delivering synthesized answers directly to searchers, winning in 2026 requires optimizing for **machine comprehension and entity citation**.

### Why Traditional Keyword Density Fails with LLMs

Large language models do not merely tally exact keyword repetitions. Instead, they vectorize content into high-dimensional semantic embeddings. To earn citation in an AI Overview:
1. **Answer Questions in the First Sentence**: Structure definition paragraphs with explicit subject-predicate clarity.
2. **Back Every Claim with Verified Statistics**: LLMs heavily bias citations toward pages that feature quantitative benchmarks, dates, and author credentials.
3. **Deploy Complete Schema Graph Hierarchies**: Never settle for basic metadata. Connect AboutPage, Person, and Organization nodes via sameAs entity links.

### The 4-Step Generative Engine Optimization Framework

- **Step 1: Entity Clarification**: Clearly identify your core entities and how they relate to the searcher's underlying goal.
- **Step 2: Micro-Bullet Fact Summaries**: Place a 3-bullet key takeaway card at the apex of every major H2 section.
- **Step 3: First-Party Data Integration**: Publish original benchmark research. LLMs favor the original source of numerical truth over syndicators.
- **Step 4: Continuous Technical Crawl Health**: Ensure your SSR pages render under 500ms so automated crawlers never timeout during deep semantic analysis.

By modernizing your organic search playbook for both humans and neural search engines, your agency or brand can dominate high-intent organic discovery throughout 2026 and beyond.`,
      category: 'SEO & Organic Growth',
      authorName: 'Alex Rivera',
      readTime: '7 min read',
      published: true,
      focusKeyword: 'google ai overviews seo playbook',
      secondaryKeywords: 'llm citations, entity schema, generative engine optimization',
      seoTitle: 'Google AI Overviews SEO Playbook for 2026 | KPI Kraft',
      seoDescription:
        'Master Google AI Overviews, Perplexity citations, and entity-first technical SEO with this comprehensive, data-backed 2026 playbook.',
      canonicalUrl: 'https://kpicraft.agency/blog/google-ai-overviews-seo-playbook',
      ogTitle: 'Google AI Overviews SEO Playbook for 2026',
      ogDescription: 'Engineer content architecture for LLM citations, entity graphs, and top-of-SERP AI Overviews.',
      ogImage: '/blog/ai-seo-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      customSchemaJson: '',
      seoScore: 96,
      createdAt: new Date('2026-01-12T10:00:00Z'),
      updatedAt: new Date('2026-01-12T10:00:00Z'),
    },
    {
      id: 'post-2',
      slug: 'bento-grid-ui-conversion-rates',
      title: 'Why Bento Grid Layouts Convert 42% Better on Digital Agency Websites',
      excerpt:
        'Explore the cognitive psychology and visual hierarchy behind bento grids, and why high-performing marketing agencies are abandoning sterile corporate templates.',
      content: `## The Cognitive Architecture of Bento Layouts

In website design, visual momentum dictates user action. Traditional marketing pages often trap visitors in predictable, monotonous vertical stacks of three generic feature cards.

**Bento grid layouts** break this fatigue by borrowing organizational principles from Japanese culinary presentation: distinct compartments of varying sizes, each delivering a self-contained, high-value nugget of information.

### 1. Eliminating Banner Blindness

When all cards have identical dimensions, the human brain begins scanning past them without processing specifics. By placing a large metric card (230+ Enterprise Brands) next to an interactive micro-chart and an active video testimonial, every element commands distinct focal attention.

### 2. Micro-Proof Anchors inside Hero Sections

Modern leaders embed verified Google Ads ratings, revenue velocity badges, and team avatar clusters directly inside the above-the-fold canvas:
- **Instant Credibility**: Proof is immediate, not buried five scrolls down.
- **Multi-Audience Segmentation**: Technical buyers focus on architecture pills, while founders look at ROI charts.

### 3. Responsive Adaptability

Bento layouts fluidly rearrange from 12-column desktop command centers to ergonomic 1-column mobile feeds without losing visual hierarchy or legibility.`,
      category: 'UI/UX & Design',
      authorName: 'Elena Rostova',
      readTime: '5 min read',
      published: true,
      focusKeyword: 'bento grid ui conversion rates',
      secondaryKeywords: 'bento design system, landing page ux, visual hierarchy',
      seoTitle: 'Why Bento Grid UI Layouts Convert 42% Better | KPI Kraft',
      seoDescription:
        'Discover the cognitive psychology and conversion proof behind modern bento grid layouts for agency websites and SaaS landing pages.',
      canonicalUrl: 'https://kpicraft.agency/blog/bento-grid-ui-conversion-rates',
      ogTitle: 'Why Bento Grid Layouts Convert 42% Better',
      ogDescription: 'Visual momentum, proof anchors, and the cognitive psychology of modern bento web design.',
      ogImage: '/blog/bento-ui-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      customSchemaJson: '',
      seoScore: 92,
      createdAt: new Date('2026-01-10T10:00:00Z'),
      updatedAt: new Date('2026-01-10T10:00:00Z'),
    },
    {
      id: 'post-3',
      slug: 'first-party-data-roas-meta-google',
      title: 'Scaling Paid Media with First-Party Data & Server-Side Tracking (CAPI)',
      excerpt:
        'Browser cookies are dying. Here is how high-growth performance agencies use Server-Side Google Tag Manager and Meta CAPI to regain 30%+ lost conversion attribution.',
      content: `## The Silent Erosion of Paid Media Attribution

Between ad-blockers, iOS Privacy changes, and browser cookie restrictions, typical client-side tracking pixels miss between 25% and 40% of real purchase and lead conversion events.

When ad algorithms receive incomplete conversion signals, smart bidding engines cannot optimize effectively. Cost per acquisition spikes, while reported ROAS drops.

### The Solution: Server-Side Tagging & Conversion APIs

By relaying transaction and form submission events directly from your Next.js API server to Meta, Google Ads, and LinkedIn via secure REST payloads, you eliminate client-side loss:
- **100% Signal Match Rate**: User emails and phone numbers are hashed server-side (SHA-256) and verified instantly.
- **Immunity to Ad Blockers**: Network ad blockers cannot intercept backend API communications.
- **Enhanced Page Speed**: Stripping client-side tracking scripts trims hundreds of kilobytes from your initial JavaScript bundle.`,
      category: 'Performance Marketing',
      authorName: 'Marcus Vance',
      readTime: '6 min read',
      published: true,
      focusKeyword: 'first party data roas server side tracking',
      secondaryKeywords: 'meta capi, google ads conversions, server side gtm',
      seoTitle: 'Scaling ROAS with First-Party Data & Server-Side CAPI | KPI Kraft',
      seoDescription:
        'Learn how to recover lost attribution signals and boost paid media ROAS using server-side Meta CAPI and Google Tag Manager.',
      canonicalUrl: 'https://kpicraft.agency/blog/first-party-data-roas-meta-google',
      ogTitle: 'Scaling Paid Media with First-Party Data & Server-Side Tracking',
      ogDescription: 'Recover lost ad signals and scale ROAS profitably with server-side CAPI architecture.',
      ogImage: '/blog/paid-capi-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      customSchemaJson: '',
      seoScore: 94,
      createdAt: new Date('2026-01-08T10:00:00Z'),
      updatedAt: new Date('2026-01-08T10:00:00Z'),
    },
    {
      id: 'post-4',
      slug: 'technical-seo-checklist-nextjs-websites',
      title: 'The Ultimate Technical SEO Checklist for Modern Next.js 15 Web Applications',
      excerpt:
        'From dynamic sitemaps and robots.txt to canonical validation and JSON-LD schema injection, ensure your Next.js application scores 100 on every SEO audit.',
      content: `## Engineering Next.js for Flawless Search Indexing

Next.js provides unprecedented speed and developer ergonomics, but search visibility demands rigorous technical implementation.

### 1. Dynamic Sitemap & Canonical Tags

Always generate your /sitemap.xml automatically from your route definitions and content store. Ensure that every canonical URL points to the authoritative origin.

### 2. Automated Schema JSON-LD Injection

Search engines prize structured data. Injecting structured schemas for Article, FAQPage, and Organization qualifies your pages for rich snippet enhancements directly on SERPs.

### 3. Instant Indexing via IndexNow

Do not wait days for search crawlers to find your newly published pages. Integrate the IndexNow protocol to submit updated URLs directly to Bing and partner engines within milliseconds of publishing.`,
      category: 'Technical SEO',
      authorName: 'Alex Rivera',
      readTime: '6 min read',
      published: true,
      focusKeyword: 'technical seo checklist nextjs websites',
      secondaryKeywords: 'nextjs seo, dynamic sitemap, indexnow protocol',
      seoTitle: 'Next.js Technical SEO Checklist for 2026 | KPI Kraft',
      seoDescription:
        'A complete technical guide to dynamic sitemaps, JSON-LD schema, canonical tags, and IndexNow integration in Next.js applications.',
      canonicalUrl: 'https://kpicraft.agency/blog/technical-seo-checklist-nextjs-websites',
      ogTitle: 'The Ultimate Technical SEO Checklist for Next.js Websites',
      ogDescription: 'Ensure your Next.js application scores 100 on technical search health audits.',
      ogImage: '/blog/nextjs-seo-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      customSchemaJson: '',
      seoScore: 95,
      createdAt: new Date('2026-01-05T10:00:00Z'),
      updatedAt: new Date('2026-01-05T10:00:00Z'),
    },
  ],

  faqs: [
    {
      id: 'faq-1',
      question: 'Why is digital marketing important for my business?',
      answer:
        'Digital marketing allows businesses to reach and engage with a wider audience, generate leads, drive website traffic, and increase brand visibility. It provides measurable results, allows for targeted marketing efforts, and enables businesses to adapt and optimize their strategies based on real data and insights.',
      category: 'General',
      order: 1,
      published: true,
    },
    {
      id: 'faq-2',
      question: "How can digital marketing help improve my website's visibility?",
      answer:
        "Through comprehensive Technical SEO, Generative AI optimization, high-authority content architecture, and strategic paid acquisition. We ensure your business is present at every step of your customer's buying journey, whether they search on Google, consult Perplexity, or scroll professional feeds.",
      category: 'SEO',
      order: 2,
      published: true,
    },
    {
      id: 'faq-3',
      question: 'How long does it take to see results from digital marketing efforts?',
      answer:
        'Paid media channels (Google Ads, Meta) generate qualified pipeline within the first 7 to 14 days of launch. For technical SEO, content velocity, and organic authority, substantial compound growth typically accelerates between 60 and 90 days as search engines re-index and assign entity authority.',
      category: 'General',
      order: 3,
      published: true,
    },
    {
      id: 'faq-4',
      question: 'How do you measure the success of digital marketing campaigns?',
      answer:
        'We measure success on verified revenue impact: Customer Acquisition Cost (CAC), Return on Ad Spend (ROAS), Qualified Pipeline Generated, and Lifetime Value (LTV). You receive real-time dashboard visibility rather than obscure vanity metrics.',
      category: 'Analytics',
      order: 4,
      published: true,
    },
    {
      id: 'faq-5',
      question: 'How do you optimize our website for AI search engines like ChatGPT and Google AI Overviews?',
      answer:
        'We structure entity graphs, JSON-LD schemas (Organization, Service, FAQPage, Article), answer-first content blocks, and verified statistical citations so LLMs retrieve, understand, and cite your brand directly.',
      category: 'AI SEO',
      order: 5,
      published: true,
    },
    {
      id: 'faq-6',
      question: 'What makes KPI Kraft different from traditional marketing agencies?',
      answer:
        'We combine Silicon Valley growth engineering with bespoke bento UI/UX design. We do not deliver PowerPoint slides; we deploy high-velocity landing pages, server-side tracking pipelines, and automated search systems directly connected to your revenue goals.',
      category: 'General',
      order: 6,
      published: true,
    },
  ],

  leads: [
    {
      id: 'lead-sample-1',
      name: 'Jordan Miller',
      email: 'jordan@techflow.io',
      company: 'TechFlow SaaS',
      websiteUrl: 'https://techflow.io',
      service: 'Technical & Generative AI SEO',
      budget: '$5,000 - $10,000/mo',
      message:
        'Looking to overhaul our organic search acquisition and get featured in Google AI Overviews before our Series B round.',
      status: 'NEW',
      createdAt: now,
    },
  ],
}
