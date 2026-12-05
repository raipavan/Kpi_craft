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

export type SearchIntent = 'informational' | 'commercial' | 'transactional' | 'navigational'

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
  secondaryKeywords?: string
  searchIntent?: SearchIntent
  h1Heading?: string
  seoTitle: string
  seoDescription: string
  canonicalUrl?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  twitterCard?: 'summary_large_image' | 'summary'
  schemaType?: string
  customSchemaJson?: string
  noIndex?: boolean
  noFollow?: boolean
  seoScore: number
  category: string
  image?: string
  uploadedCoverImage?: string
  galleryImages?: string[]
  /** Long-form body for the service brief page; falls back to `content`. */
  detail?: string
  /** Measured outcomes, kept separate from the deliverables in featuresJson. */
  outcomes?: string[]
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
  coverImage?: string
  galleryImages?: string[]
  focusKeyword: string
  secondaryKeywords?: string
  searchIntent?: SearchIntent
  h1Heading?: string
  seoTitle: string
  seoDescription: string
  canonicalUrl?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  twitterCard?: 'summary_large_image' | 'summary'
  schemaType?: string
  customSchemaJson?: string
  noIndex: boolean
  noFollow?: boolean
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
  coverImage?: string
  focusKeyword: string
  secondaryKeywords: string
  searchIntent?: SearchIntent
  h1Heading?: string
  seoTitle: string
  seoDescription: string
  canonicalUrl: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  twitterCard?: 'summary_large_image' | 'summary'
  noIndex: boolean
  noFollow?: boolean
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
    contactEmail: 'info@kpikraft.com',
    contactPhone: '',
    address: '8th main, 13 th  A Cross, Judical Layout, GKVK Post Bengaluru - 560065',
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
      detail: 'Search no longer ends at a blue link. Buyers ask ChatGPT, Perplexity and Google AI Overviews who to shortlist, and those answers are assembled from crawlable pages, structured entities and third-party corroboration. We engineer for both surfaces at the same time.\n\nThe work starts at the server: render mode, crawl path, internal link equity and the schema graph that tells a machine what your company actually is. Then we build the citable asset layer — definitional pages, benchmark data and comparison tables a language model can quote verbatim. Every change is measured against indexed coverage, citation share and the pipeline those sessions originate.',
      outcomes: [
        'Pages machines can parse and quote, tracked as citation share across AI Overviews, ChatGPT and Perplexity.',
        'A crawl budget spent on revenue pages: param noise, orphan clusters and duplicate templates pruned or consolidated.',
        'Core Web Vitals held in the green after render-mode and payload work, so speed stops being the argument against the business case.',
      ],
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
      detail: 'Storefront SEO dies in the facets. Every sort, filter and colour swatch can mint a near-duplicate URL, and the crawl budget that should feed product and collection pages gets burned on combinations nobody searches for. We map the faceted universe first, then decide what deserves to exist.\n\nFrom there the work is commercial: product and offer schema that earns rich results, collection copy that answers the query behind the category, and internal linking that pushes equity toward high-margin lines instead of whatever sits highest in the template. Success is attributed to organic revenue, not organic sessions.',
      outcomes: [
        'Indexation concentrated on pages that sell, with filter combinations canonicalised and faceted crawl waste removed.',
        'Rich results earned through valid product, offer, review and breadcrumb schema across the catalogue.',
        'Organic revenue per session lifted by matching category pages to the commercial intent behind the query.',
      ],
    },
    {
      id: 'srv-3',
      slug: 'local-seo',
      title: 'Local SEO',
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
      detail: 'Local search rewards evidence, not intention. The map pack ranks on profile completeness, review velocity, citation consistency and how clearly your site states where you serve. Most multi-location brands fail on that last one: a single generic page standing in for forty distinct service areas.\n\nWe build the location architecture — verified profiles reconciled across directories, localized landing pages with genuine service, hours and team detail, and structured data that ties each page to each place. Then we install the review engine that keeps signals moving, with response workflows so negative feedback is handled inside 24 hours instead of ageing on the results page.',
      outcomes: [
        'Calls and direction requests attributed per location, so weak branches get fixed or defunded.',
        'One authoritative, deduplicated presence per location across Google, Apple Maps and the major directory sets.',
        'Review volume and reply SLA that keep map-pack ranking signals fresh rather than decaying.',
      ],
    },
    {
      id: 'srv-4',
      slug: 'seo-audit-services',
      title: 'SEO Audit Services',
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
      detail: 'An audit is only worth its next ninety days. Ours starts with server logs and a full crawl, because the questions nobody asks are usually in the rendering: what the crawler actually fetches, what it abandons, and which templates it cannot parse because the content arrives client-side.\n\nYou receive a prioritised remediation plan, not a PDF of findings. Every item carries the traffic at risk, the engineering effort, the owner and the position in the queue — separated into what your developers change, what content changes, and what is deliberately left alone. We can stay to implement, or hand it over and re-test at six weeks.',
      outcomes: [
        'A ranked 90-day backlog with effort, owner and revenue exposure attached to every line.',
        'Rendering, crawl-budget and cannibalisation defects identified from real log data instead of a vendor crawler score.',
        'A six-week re-test that shows which fixes moved indexation and which did not.',
      ],
    },

    // Category 2: Digital Marketing
    {
      id: 'srv-5',
      slug: 'conversion-rate-optimization',
      title: 'Conversion Rate Optimization',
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
      category: 'SEO',
      image: '/images/services/cro.jpg',
      detail: 'Traffic is a cost you already paid. Conversion work is where you stop buying more visitors and start converting the ones you have. We read the funnel from the data up: session recordings and step analysis to find where attention leaks, then a hypothesis backlog ranked by traffic exposure and development cost.\n\nTesting is multivariate and honest. Each experiment has a stated primary metric, a pre-committed sample size and a kill rule, so we report significance rather than vibes. Layout hierarchy, sharper information architecture and mobile touch ergonomics do most of the heavy lifting — because most funnels lose people on comprehension, not persuasion.',
      outcomes: [
        'Lift measured on a declared primary metric with sample sizes and confidence intervals, not a screenshot of a good week.',
        'Friction removed at the exact steps where recordings show hesitation, backtracking or abandonment.',
        'A testing cadence your team owns, with a documented backlog and a results archive that survives staff changes.',
      ],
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
      detail: 'Most B2B content fails because it answers questions every competitor already answered. We build around what only you can say: proprietary pipeline data, an honest teardown of your own funnel, and the operating beliefs your team acquired the hard way. That is the material other sites and language models cite.\n\nThe engine is a system rather than a blog. One research asset per quarter, an executive ghostwriting cadence tied to real deal experience, product-led tutorials that intercept buying questions, and a distribution plan that puts each asset in front of the specific accounts sales is trying to close.',
      outcomes: [
        'Citable original research that earns references and AI attribution without paid placement.',
        'Founder and executive profiles producing inbound meetings, attributed to source inside the CRM.',
        'Enablement assets mapped to live objections and deal stages, so content shortens cycles instead of decorating them.',
      ],
    },
    {
      id: 'srv-7',
      slug: 'b2b-lead-generation',
      title: 'B2B Lead Generation',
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
      detail: 'Volume is not the deliverable. Twenty-five unqualified form fills cost your sales team more time than zero would. We build a pipeline where every stage has a definition, an owner and a number attached — and where the buyer is identified before they raise a hand.\n\nThat means intent data layered onto a defensible ideal customer profile, interactive tools that require real context to use, and nurture flows triggered by behaviour rather than a date in a campaign calendar. Attribution ties each stage back to its originating channel so spend moves toward what produces qualified opportunities, not what produces clicks.',
      outcomes: [
        'Qualified rate improved by definition and routing, not by asking sales to try harder.',
        'Cost per qualified opportunity tracked by channel, with underperforming spend reallocated monthly.',
        'Behaviour-triggered nurture that re-activates cold pipeline instead of mailing everyone the same newsletter.',
      ],
    },
    {
      id: 'srv-8',
      slug: 'email-marketing',
      title: 'Email Marketing',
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
      detail: 'Email is the only channel you own outright, and most companies run it as an afterthought. We treat it as infrastructure: lifecycle architecture mapped to real product behaviour, segmentation built on events your stack can actually fire, and deliverability managed like a production service with monitoring and rollback.\n\nThe undervalued asset is the employee signature. Thousands of outbound messages a week, each one a placement you have already paid for. Centralised banner management turns them into measurable campaign inventory — without handing fifteen people an editable template and hoping for the best.',
      outcomes: [
        'Deliverability repaired and protected through authentication, warm-up discipline, list hygiene and inbox-placement reporting.',
        'Revenue attributed to lifecycle sequences, so onboarding and winback carry a number instead of a hope.',
        'Signature inventory measured as a channel, with clicks and conversions reported like any other medium.',
      ],
    },

    // Category 3: Brand Performance
    {
      id: 'srv-9',
      slug: 'performance-marketing',
      title: 'Performance Marketing',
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
      detail: 'Ad platforms reward whatever they can measure, which is not the same as what makes you money. We rebuild measurement before we scale budget: server-side event tracking, first-party identity, conversion values that reflect margin rather than gross order size, and holdout tests that reveal which channels are incremental and which are merely expensive at the last touch.\n\nWith that in place, scaling becomes an engineering problem — creative throughput as the primary lever, audience expansion gated on unit economics, and a weekly review where spend moves on evidence the platform cannot flatter itself with.',
      outcomes: [
        'Blended return and acquisition cost reported against margin, on a dashboard finance will accept.',
        'Incrementality proven through geo and holdout tests rather than assumed from platform attribution.',
        'Creative built as a production line, with a testing backlog that never runs dry.',
      ],
    },
    {
      id: 'srv-10',
      slug: 'ppc-services',
      title: 'PPC Services',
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
      detail: 'Search campaigns leak money in plain sight: broad match drift, duplicated intent across ad groups, and a landing page that never repeats the promise the ad made. We cut the waste first, because the cheapest revenue in paid search is spend you have already authorised.\n\nThen structure follows intent. Tight ad groups built around a single search job, copy that mirrors the query and the page beneath it, and bidding that separates high-intent commercial terms from research traffic. Quality Score rises as a consequence of that congruence rather than as a metric chased on its own.',
      outcomes: [
        'Cost per qualified lead reduced by pruning search terms and routing intent to matching pages.',
        'Ad-to-page congruence rebuilt so Quality Score and landing experience improve together.',
        'Budget allocated by commercial value per query cluster, with low-intent terms split into their own campaigns.',
      ],
    },
    {
      id: 'srv-11',
      slug: 'media-buying',
      title: 'Media Buying',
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
      detail: 'Media buying is arithmetic disguised as creativity. The question is not which placement looks premium but which one moves the number you are accountable for, at a frequency that does not destroy the response. We plan against a cost-per-outcome ceiling and negotiate inventory to it.\n\nProgrammatic, retail, connected TV and social sit in one model rather than four vendor decks. Every flight runs against incrementality tests, fatigue is monitored on response curves instead of calendar assumption, and reporting reconciles to revenue in your finance system rather than to the platform that sold you the impressions.',
      outcomes: [
        'Spend reallocated weekly against measured cost per outcome, with a ceiling nobody can argue around.',
        'Reach and frequency planned once across channels, so the same person stops being paid for three times.',
        'Fatigue detected on response decay and rotated before performance collapses.',
      ],
    },

    // Category 4: Social Media Marketing
    {
      id: 'srv-12',
      slug: 'social-media-marketing',
      title: 'Social Media Marketing',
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
      title: 'LinkedIn Marketing',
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
      detail: 'LinkedIn is where B2B buyers run their diligence, and the feed rewards people over logos. Company pages generate reach; leadership profiles generate trust. We run both with different jobs — the page as proof and distribution, the executive voice as the actual acquisition asset.\n\nProgramming stays grounded in sales reality. Content maps to objections your reps heard this quarter, to deals stuck in stage three, to the buying committees you want in the room. Paid amplification targets those accounts rather than a job-title sandwich, and every comment and connection request is treated as a pipeline touch instead of vanity.',
      outcomes: [
        'Inbound qualified conversations sourced from founder and executive profiles, attributed in the CRM.',
        'Content built against live sales objections, so marketing and revenue work from one backlog.',
        'Account-level reach measured across the buying committee rather than impressions across an industry.',
      ],
    },
    {
      id: 'srv-14',
      slug: 'youtube-marketing',
      title: 'YouTube Marketing',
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
      detail: 'YouTube is the second largest search engine and usually the one your competitors ignore. It also has a tail that compounds: a well-structured explainer answers the same question for three years. We build for retention first, because the algorithm distributes watch time and very little else.\n\nThe system covers research from search and comment data, script architecture with a hook that survives the first eight seconds, chaptered metadata that makes the video findable, and repurposing that turns one production into shorts, feed posts and site embeds. Paid runs against the same cuts to test hooks before we commit organic production budget.',
      outcomes: [
        'Retention curves improved shot by shot, so production money buys watch time rather than polish.',
        'A compounding library of answers that ranks for the questions buyers ask before shortlisting.',
        'One production repurposed across shorts, feed and site instead of four separate briefs.',
      ],
    },

    // Category 5: Consulting
    {
      id: 'srv-15',
      slug: 'cmo-on-demand',
      title: 'CMO On Demand',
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
      detail: 'A full-time marketing lead is the wrong answer for most companies at your stage — expensive to hire, slow to unwind, and rarely matched to the specific problem you have this year. Fractional leadership is scoped instead: strategy, hiring and instrumentation for a fixed number of days a month, with a defined exit once the function stands alone.\n\nYou get the artefacts the role is supposed to produce: a channel plan tied to financial targets, a stack you can defend in a board meeting, a hiring scorecard, and the reporting rhythm that makes marketing legible to your finance lead. Your team gets someone who has built this before and will train them out of needing it.',
      outcomes: [
        'A costed annual plan mapped to revenue targets, with named owners and a monthly variance review.',
        'Stack and attribution decisions documented well enough to survive the next agency change.',
        'Internal capability raised deliberately, so the retainer is designed to shrink.',
      ],
    },
    {
      id: 'srv-16',
      slug: 'marketing-consultant',
      title: 'Marketing Consultant',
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
      detail: 'Consulting here means diagnosis, not a deck. We spend the first weeks reading what the numbers actually say — channel economics, cohort behaviour, sales cycle data, and the gap between what marketing claims and what pipeline proves. Then we tell you which of your three problems is the expensive one.\n\nEngagements are short by design. You leave with a prioritised plan, the measurement changes required to prove it, and the specific hires, partners or tools that execute it. Where we are the right operator we will say so; where we are not, we will name who is.',
      outcomes: [
        'One prioritised growth plan with expected impact, effort and sequencing — no parallel wish list.',
        'Measurement repaired first, so every later recommendation can be verified rather than debated.',
        'Vendor and hiring decisions made against evidence, with clear criteria for ending each engagement.',
      ],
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
      detail: 'Positioning is a set of trade-offs, and most brands avoid making them. We force the decisions: which category you claim, which customer you refuse, which competitor you name, and which three beliefs you hold that nobody else argues convincingly. The design system is the visible consequence, not the starting point.\n\nDeliverables are operational — verbal identity with usage rules, a typographic and colour system built for production constraints, component-level guidance for product, social and sales, and the narrative for the pages that actually close deals. Guidelines nobody can implement are decoration, so every token ships with a working front-end reference.',
      outcomes: [
        'A defensible positioning statement that survives being paraphrased by the sales team.',
        'A design system of production-ready tokens and components rather than a mood board.',
        'One narrative shared by marketing and sales, so category claims stay consistent across touchpoints.',
      ],
    },
    {
      id: 'srv-18',
      slug: 'creative-advertising',
      title: 'Creative Advertising',
      shortDesc: 'Concept-led display, video and connected-TV creative that makes the category stop scrolling.',
      content:
        'We build advertising around one sharp insight, then productionise it for every placement it has to win — static, motion, CTV and in-feed — without diluting the idea that made it work.',
      icon: 'Megaphone',
      metricsBadge: '+168% Ad Recall Lift',
      featuresJson: JSON.stringify([
        'Concept & Copy Platform Development',
        'Connected TV & In-Feed Video Production',
        'Display, Native and OOH Adaptation',
        'Creative Testing Before Media Commit',
      ]),
      order: 18,
      published: true,
      focusKeyword: 'creative advertising agency',
      seoTitle: 'Creative Advertising Services | KPI Kraft',
      seoDescription: 'Concept-led display, CTV and in-feed advertising creative, tested before the media budget is committed.',
      seoScore: 86,
      category: 'Digital Marketing',
      image: '/images/services/ads.jpg',
      detail: 'Creative is the highest-leverage variable in paid media and the one agencies under-resource. Two strong concepts with three variations each will outperform twelve safe ones, because an optimiser can only work inside the range you hand it. We treat concept development as a production discipline with a schedule.\n\nWork is built channel-first: legible in the first frame, sound-optional, and honest about the offer. We script the hook, design for the small screen, and review against the response the piece has to produce rather than the taste of whoever signs it off. Concepts that lose in testing still get a written post-mortem, because the learning is an asset.',
      outcomes: [
        'A steady concept pipeline judged on tested performance rather than internal approval cycles.',
        'Adaptations built natively per channel so one idea survives all five placements intact.',
        'Losing concepts documented, so the next round starts from evidence instead of memory.',
      ],
    },
    {
      id: 'srv-19',
      slug: 'b2b-marketing',
      title: 'B2B Marketing',
      shortDesc: 'Category marketing for long sales cycles, buying committees and pipeline that takes quarters to close.',
      content:
        'We run the full B2B motion — positioning, demand capture, nurture and sales enablement — against a committee buying model, so marketing reports pipeline instead of form fills.',
      icon: 'Briefcase',
      metricsBadge: '+212% Qualified Pipeline',
      featuresJson: JSON.stringify([
        'Buying-Committee Mapping & Account Segmentation',
        'Category Thought Leadership & Analyst Relations',
        'ABM Landing Pages & Sales Enablement',
        'Pipeline Attribution From Click to Closed-Won',
      ]),
      order: 19,
      published: true,
      focusKeyword: 'b2b marketing agency',
      seoTitle: 'B2B Marketing Agency Services | KPI Kraft',
      seoDescription: 'Full-motion B2B marketing: positioning, demand capture, ABM and pipeline attribution built for long sales cycles.',
      seoScore: 88,
      category: 'Digital Marketing',
      image: '/images/hero-studio.jpg',
      detail: 'B2B marketing fails when it copies other B2B habits. Long cycles, buying committees and revenue risk make the useful work narrower and harder than thought-leadership theatre: getting the case across to a committee of five people holding four different objections, and making the switch feel survivable to each of them.\n\nWe plan around that committee. Commercial modelling that answers finance, migration evidence that answers IT, and executive proof that answers the economic buyer. Then the measurement to defend it — pipeline by segment, velocity by source, and a monthly review where programmes that cannot demonstrate influence get cut.',
      outcomes: [
        'Messaging mapped to each buying-committee role instead of one pitch aimed at everyone.',
        'Deal velocity and stage conversion tracked by source, so programme quality becomes visible.',
        'Evidence that survives procurement — benchmarks, migration plans and references with named outcomes.',
      ],
    },
    {
      id: 'srv-20',
      slug: 'online-reputation-management',
      title: 'Online Reputation Management',
      shortDesc: 'Protecting the brand layer buyers read long before they reach your website.',
      content:
        'We audit review velocity, directory consistency and press sentiment, then run the response programme and structured-data fixes that keep your brand the answer inside AI-generated summaries.',
      icon: 'ShieldCheck',
      metricsBadge: '94% Positive Sentiment',
      featuresJson: JSON.stringify([
        'Review Velocity & Response Programme',
        'Search Result & Sentiment Containment',
        'Entity and Knowledge Graph Cleanup',
        'Directory, Citation and NAP Consistency',
      ]),
      order: 20,
      published: true,
      focusKeyword: 'online reputation management agency',
      seoTitle: 'Online Reputation Management Services | KPI Kraft',
      seoDescription: 'Review programmes, sentiment containment and entity cleanup that protect what buyers read before they visit.',
      seoScore: 84,
      category: 'Digital Marketing',
      image: '/images/services/seo.jpg',
      detail: 'Your reputation is mostly written by other people, and it is usually the first page a buyer reads. Suppression does not work; replacement does. The only reliable way to displace an unfavourable result is to own something more relevant, more recent and better referenced than it.\n\nWe begin with an audit of what actually surfaces for your brand, your executives and your name plus qualifier terms. Then we repair the review engine, publish owned assets that target those queries, and monitor continuously so a bad week becomes a handled incident rather than a permanent search result. Where a claim is genuinely false we take the documented route, not the aggressive one.',
      outcomes: [
        'Owned, credible pages positioned to displace unfavourable results on the queries buyers actually run.',
        'Early-warning monitoring with a defined response path and turnaround for new negative coverage.',
        'Rating and review volume recovered through service process changes, not incentivised submissions.',
      ],
    },
    {
      id: 'srv-21',
      slug: 'facebook-marketing',
      title: 'Facebook Marketing',
      shortDesc: 'Meta paid social engineered around conversion signal quality rather than audience guessing.',
      content:
        'We run Meta accounts on server-side conversion signal, creative volume testing and catalog structure, so the delivery system optimises against revenue events instead of cheap clicks.',
      icon: 'Share2',
      metricsBadge: '-41% Cost Per Acquisition',
      featuresJson: JSON.stringify([
        'Advantage+ & Catalog Sales Architecture',
        'Meta CAPI Server-Side Tracking Setup',
        'Creative Volume & Hook Testing Systems',
        'Lead Ads to CRM Qualification Routing',
      ]),
      order: 21,
      published: true,
      focusKeyword: 'facebook marketing agency',
      seoTitle: 'Facebook & Meta Marketing Services | KPI Kraft',
      seoDescription: 'Meta advertising built on Advantage+ structure, server-side signal and systematic creative testing.',
      seoScore: 87,
      category: 'Social Media Marketing',
      image: '/images/services/social.jpg',
      detail: 'Meta rewards accounts that feed it volume and punishes those that guard a brand line too tightly. The auction is won by creative, so the account we run is a testing machine attached to a scaling machine, with budget following proven concepts rather than opinions about them.\n\nWe also handle the plumbing most accounts neglect: signal quality through server-side events and the conversions API, deduplicated purchase events, campaign structure that stops sets cannibalising each other, and audience expansion gated on cost per outcome. Then we build what the machine needs — hooks, formats and offers tested weekly at real volume.',
      outcomes: [
        'Signal integrity rebuilt so bid algorithms optimise against revenue rather than modelled conversions.',
        'Testing throughput high enough that scaling decisions rest on statistical evidence.',
        'Acquisition cost defended with explicit guardrails and automatic kill rules on losing sets.',
      ],
    },
    {
      id: 'srv-22',
      slug: 'image-consultant',
      title: 'Image Consultant',
      shortDesc: 'Executive visual presence for founders and leadership teams stepping into public markets.',
      content:
        'We coach founders and principals on wardrobe, on-camera framing and stage presence, so the person presenting the company looks as considered as the strategy behind it.',
      icon: 'Aperture',
      metricsBadge: '60+ Executives Coached',
      featuresJson: JSON.stringify([
        'Executive Wardrobe & Personal Brand Systems',
        'On-Camera and Interview Coaching',
        'Keynote Stage Presence Preparation',
        'Founder Photography Art Direction',
      ]),
      order: 22,
      published: true,
      focusKeyword: 'executive image consultant',
      seoTitle: 'Executive Image & Presence Consulting | KPI Kraft',
      seoDescription: 'Wardrobe, on-camera coaching and keynote presence preparation for founders and leadership teams.',
      seoScore: 78,
      category: 'Consulting',
      image: '/images/services/web-dev.jpg',
      detail: 'Executive presence is a commercial variable, not a vanity project. Founders and leadership teams are photographed, filmed and quoted constantly, and the visual consistency of those appearances shapes how investable and how credible an organisation reads. Almost nobody tells senior people this directly. We do.\n\nThe engagement covers a documented personal style system — palettes, tailoring rules and grooming standards built around the actual calendar rather than a catalogue — plus on-camera and stage direction, and the media habits that keep presentation consistent under pressure. When a launch, funding announcement or keynote is coming, we prepare the room and the person for it.',
      outcomes: [
        'A repeatable appearance standard that holds up on a busy calendar without a stylist present.',
        'Leadership stronger on camera and on stage — fewer filler habits, better posture and framing.',
        'Wardrobe decisions systematised, so getting ready stops consuming the most expensive hours in the building.',
      ],
    },
    {
      id: 'srv-23',
      slug: 'database',
      title: 'Database',
      shortDesc: 'Data model and reporting architecture consulting behind the growth stack.',
      content:
        'We review schema design, warehouse modelling and reporting pipelines so attribution, lifecycle data and product analytics all read from one source the leadership team actually trusts.',
      icon: 'Database',
      metricsBadge: '3.4x Faster Reporting',
      featuresJson: JSON.stringify([
        'Schema & Warehouse Model Review',
        'Single Source of Truth Reporting Layer',
        'Attribution Data Pipeline Design',
        'Query Performance & Warehouse Cost Tuning',
      ]),
      order: 23,
      published: true,
      focusKeyword: 'database consulting for marketing teams',
      seoTitle: 'Database & Reporting Architecture Consulting | KPI Kraft',
      seoDescription: 'Schema review, warehouse modelling and attribution pipeline design for one trustworthy data source.',
      seoScore: 76,
      category: 'Consulting',
      image: '/images/services/web-dev.jpg',
      detail: 'Marketing reporting is usually a spreadsheet problem wearing a strategy costume. Data sits across six platforms, definitions disagree, and every partner calculates revenue differently. Until that is fixed, nobody can tell whether last quarter was good or merely reported as good.\n\nWe build the storage and semantic layer underneath reporting: modelled tables with documented definitions, channel data unified into one warehouse, identity resolved across sessions and CRM records, and dashboards generated from governed metrics rather than copy-pasted exports. Access is role-based, and the schema is documented well enough that the next analyst does not have to reconstruct it.',
      outcomes: [
        'One agreed definition per metric, so finance and marketing stop arriving at different numbers.',
        'Reporting pipelines automated and monitored, replacing manual exports that silently drift.',
        'Cohort and segment analysis possible on history that is finally retained and joinable.',
      ],
    },
    {
      id: 'srv-24',
      slug: 'google-penalty-removal',
      title: 'Google Penalty Removal',
      shortDesc: 'Recovery for manual actions, spam updates and algorithmic devaluation.',
      content:
        'We isolate cause from symptom — link profile, template scale or site-move damage — document the remediation, and rebuild the authority trail the index is willing to trust again.',
      icon: 'Search',
      metricsBadge: '+390% Recovered Traffic',
      featuresJson: JSON.stringify([
        'Manual Action Diagnosis & Reconsideration Filing',
        'Toxic Link Profile Audit & Disavow Strategy',
        'Templated & Scaled Content Cleanup',
        'Post-Recovery Authority Rebuilding',
      ]),
      order: 24,
      published: true,
      focusKeyword: 'google penalty removal service',
      seoTitle: 'Google Penalty Recovery & SEO Remediation | KPI Kraft',
      seoDescription: 'Manual action diagnosis, link profile cleanup and reconsideration requests that restore index trust.',
      seoScore: 85,
      category: 'SEO',
      image: '/images/services/ai-seo.jpg',
      detail: 'A penalty is a diagnosis, not a mood. The first job is separating a manual action from an algorithmic visibility drop, because the responses are entirely different — one requires a documented reconsideration request, the other requires fixing the underlying quality problem and then waiting.\n\nWe isolate the cause from profile history, link forensic data, indexation behaviour and template-level quality signals. Remediation then runs in a defensible order: remove or disown what should never have existed, repair thin and duplicative templates, prove the editorial process actually changed, and file the request with evidence rather than apology. Recovery is tracked weekly against the queries that dropped.',
      outcomes: [
        'Manual action versus algorithmic impact identified before budget was spent on the wrong fix.',
        'A reconsideration request grounded in documented removal and process change, not careful wording.',
        'Query-level recovery tracked against baseline, including what did not return and why.',
      ],
    },
    {
      id: 'srv-25',
      slug: 'link-building',
      title: 'Link Building',
      shortDesc: 'Editorial authority earned from publications the industry actually cites.',
      content:
        'We produce research assets worth referencing, then place them through journalist and editor relationships rather than paid-inclusion networks that pass no equity.',
      icon: 'Link',
      metricsBadge: '1.4k New Referring Domains',
      featuresJson: JSON.stringify([
        'Data-Led Linkable Asset Production',
        'Digital PR & Editorial Outreach',
        'Competitor Gap & Link Reclamation Audits',
        'Unlinked Mention Conversion',
      ]),
      order: 25,
      published: true,
      focusKeyword: 'ethical link building services',
      seoTitle: 'Digital PR & Link Building Services | KPI Kraft',
      seoDescription: 'Editorial links earned through research assets and journalist outreach, never paid-inclusion networks.',
      seoScore: 86,
      category: 'SEO',
      image: '/images/services/seo.jpg',
      detail: 'Links remain a ranking factor and much of the industry around them is extortion with a dashboard. We do not buy placements or run link exchanges. We build something genuinely worth referencing and then find the specific editors who would want it.\n\nThat means research assets generated from your own data, useful tools and teardowns, and outreach aimed at publications that cover the problem rather than blogs that sell slots. Every acquisition is logged with its editorial context, and anything you would be embarrassed to explain to a search quality team does not appear in the report.',
      outcomes: [
        'Referring domains earned through editorial relevance, with the conversation recorded and auditable.',
        'Linkable assets produced on a schedule, so acquisition no longer depends on whichever page happened to work.',
        'Paid and toxic placements identified and disowned before they become a penalty conversation.',
      ],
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
