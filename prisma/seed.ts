import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding KPI Craft database...')

  // 1. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      id: 'global',
      agencyName: 'KPI Craft',
      tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
      accentTheme: 'lime', // 'lime' | 'orange' | 'cobalt'
      contactEmail: 'growth@kpicraft.agency',
      contactPhone: '+1 (555) 382-9012',
      address: '750 Battery St, San Francisco, CA & London HQ',
      titleTemplate: '%title% | %sitename%',
      defaultOgImage: '/og-default.png',
      robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: http://localhost:3000/sitemap.xml`,
    },
  })

  // 2. SEO Plugins (Pre-registered in Hub)
  const plugins = [
    {
      id: 'onpage-seo-analyzer',
      name: 'On-Page SEO & Content Analyzer',
      provider: 'KPI Craft Core (RankMath / Yoast Engine)',
      category: 'onpage',
      description: 'Real-time 0-100 SEO scoring, focus keyword density, title/meta pixel length, H2/H3 coverage, readability & SERP snippet preview inside all editors.',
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
    },
    {
      id: 'google-search-console',
      name: 'Google Search Console Connector',
      provider: 'Google Search Console',
      category: 'search-engines',
      description: 'Connect verification token for auto-meta injection, inspect URL indexing status, and ping sitemap updates to Googlebot.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        verificationToken: 'google-site-verification=kp1-cr4ft-gsc-verify-token-2026',
        autoPingSitemap: true,
        propertyUrl: 'https://kpicraft.agency',
      }),
    },
    {
      id: 'ga4-gtm-connector',
      name: 'Google Analytics 4 & GTM Suite',
      provider: 'Google Analytics',
      category: 'analytics',
      description: 'Inject GA4 Measurement ID and GTM container script into public pages with automatic conversion tracking on audit submissions and CTA clicks.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        ga4MeasurementId: 'G-KPI99CRAFT',
        gtmContainerId: 'GTM-KPCRFT1',
        trackCtaClicks: true,
        trackLeadSubmissions: true,
      }),
    },
    {
      id: 'semrush-ahrefs-connector',
      name: 'Semrush & Ahrefs Keyword Intelligence',
      provider: 'Semrush / Ahrefs API',
      category: 'keyword-research',
      description: 'Fetch real-time keyword search volume, difficulty (KD%), and search intent directly within the post editor focus keyword bar.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        apiKey: 'demo_semrush_sandbox_key_active',
        providerName: 'semrush',
        defaultCountry: 'us',
        sandboxMode: true,
      }),
    },
    {
      id: 'indexnow-instant',
      name: 'IndexNow Instant Indexing',
      provider: 'IndexNow Protocol (Bing, Yandex, Seznam)',
      category: 'search-engines',
      description: 'Automatically notify search engines whenever blog posts, services, or case studies are created or updated for same-day indexing.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        apiKey: 'b7a9f8e4c3d2e1a0f9b8c7d6e5a4b3c2',
        autoPingOnPublish: true,
      }),
    },
    {
      id: 'schema-jsonld-pro',
      name: 'Schema JSON-LD Structured Data Pro',
      provider: 'Schema.org',
      category: 'technical',
      description: 'Auto-generates Google-compliant rich snippet JSON-LD for MarketingAgency, Services, FAQPage, Articles, and Case Studies.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        enableBreadcrumbs: true,
        enableFaqSchema: true,
        enableOrgSchema: true,
        enableArticleSchema: true,
      }),
    },
    {
      id: 'yoast-rankmath-importer',
      name: 'Yoast & RankMath Meta Importer',
      provider: 'Yoast / RankMath Bridge',
      category: 'technical',
      description: 'Import and sync meta descriptions, focus keywords, and URL mappings from WordPress exports or RankMath backup files.',
      enabled: false,
      connected: false,
      configJson: JSON.stringify({
        importedCount: 0,
        lastImportDate: null,
      }),
    },
    {
      id: 'technical-seo-suite',
      name: 'Technical SEO Suite (Sitemap & 301 Redirects)',
      provider: 'KPI Craft Technical Engine',
      category: 'technical',
      description: 'Real-time /sitemap.xml generation, robots.txt editor, and zero-latency 301/302 URL redirect manager enforced via Next.js middleware.',
      enabled: true,
      connected: true,
      configJson: JSON.stringify({
        sitemapChangefreq: 'daily',
        includeImages: true,
      }),
    },
  ]

  for (const plugin of plugins) {
    await prisma.seoPlugin.upsert({
      where: { id: plugin.id },
      update: plugin,
      create: plugin,
    })
  }

  // 3. Services
  const services = [
    {
      slug: 'technical-ai-seo',
      title: 'Technical & Generative AI SEO',
      shortDesc: 'Dominating search in the era of Google AI Overviews, Perplexity, and algorithmic search.',
      content: 'We engineer search architecture that captures high-intent traffic across traditional SERPs and modern generative AI discovery engines. Through deep crawl auditing, schema graph engineering, programmatic SEO velocity, and entity-first authority building, we turn search into your highest ROI revenue channel.',
      icon: 'Search',
      metricsBadge: '+420% Organic Search Volume',
      featuresJson: JSON.stringify([
        'AI Overview & LLM Citation Optimization',
        'Entity Authority & Knowledge Graph Schema',
        'Core Web Vitals & Server-Level Performance',
        'Programmatic Landing Page Architecture',
        'Continuous Keyword Gap & Competitor Interception'
      ]),
      order: 1,
      published: true,
      focusKeyword: 'technical ai seo agency',
      seoTitle: 'Technical & Generative AI SEO Agency | KPI Craft',
      seoDescription: 'Scale revenue through AI Overviews, LLM search citation, and enterprise technical SEO built for maximum organic velocity.',
      seoScore: 94,
    },
    {
      slug: 'performance-paid-media',
      title: 'Performance Paid Media & ROAS Scaling',
      shortDesc: 'Data-engineered Google Ads, Meta, and LinkedIn campaigns with algorithmic bid optimization.',
      content: 'Stop burning budget on vanity clicks. We design full-funnel acquisition systems built on first-party data capture, custom server-side conversion APIs (CAPI), and high-velocity ad creative testing that scales qualified pipeline profitably.',
      icon: 'Target',
      metricsBadge: '6.8x Average Return on Ad Spend',
      featuresJson: JSON.stringify([
        'Google Performance Max & Search Architecture',
        'Meta CAPI & Server-Side Event Tracking',
        'B2B Account-Based Marketing (ABM) on LinkedIn',
        'Dynamic Creative Testing & Landing Page Lifts',
        'LTV:CAC Margin Attribution Modeling'
      ]),
      order: 2,
      published: true,
      focusKeyword: 'performance paid media agency',
      seoTitle: 'Performance Paid Media & Google Ads Agency | KPI Craft',
      seoDescription: 'Engineered paid acquisition with algorithmic ROAS bidding, first-party CAPI tracking, and dedicated conversion optimization.',
      seoScore: 92,
    },
    {
      slug: 'conversion-rate-optimization',
      title: 'High-Impact UI/UX & Conversion Rate Optimization',
      shortDesc: 'Transform existing traffic into pipeline with data-driven bento interfaces and micro-funnels.',
      content: 'Great design is measurable. We dismantle bounce friction and analyze user behavior through session recordings, heatmaps, and multivariate A/B testing to elevate your visitor-to-demo conversion rates by up to 250%.',
      icon: 'Layout',
      metricsBadge: '+142% Avg. Conversion Lift',
      featuresJson: JSON.stringify([
        'High-Converting Bento Layouts & Design Systems',
        'Multivariate A/B Testing & Micro-Funnels',
        'Friction Audit & Behavioral Heatmap Analysis',
        'Mobile-First Velocity & Touch Optimization',
        'Figma to Next.js Interactive Production Code'
      ]),
      order: 3,
      published: true,
      focusKeyword: 'conversion rate optimization agency',
      seoTitle: 'CRO & Conversion UI/UX Design Agency | KPI Craft',
      seoDescription: 'Boost landing page conversions and trial signups with bento-style UI/UX design and rigorous multivariate A/B testing.',
      seoScore: 90,
    },
    {
      slug: 'b2b-content-velocity-engine',
      title: 'Authority Content & Thought Leadership Engine',
      shortDesc: 'Founder-led content systems, original research benchmarks, and product-led SEO articles.',
      content: 'We produce content that actually moves pipelines. From technical whitepapers and executive ghostwriting to programmatic search hubs, our editorial team ensures your brand is the undeniable authority in your category.',
      icon: 'FileText',
      metricsBadge: '1.2M+ Monthly Editorial Impressions',
      featuresJson: JSON.stringify([
        'Executive Ghostwriting & LinkedIn Domination',
        'Original Industry Benchmark Research Reports',
        'Product-Led SEO Playbooks & Tutorials',
        'Automated Newsletter & Lead Magnet Sequences',
        'Video Content Repurposing Engine'
      ]),
      order: 4,
      published: true,
      focusKeyword: 'b2b content marketing agency',
      seoTitle: 'B2B Authority Content & Thought Leadership Engine | KPI Craft',
      seoDescription: 'Produce revenue-generating editorial content, technical teardowns, and founder-led playbooks that build unquestioned market authority.',
      seoScore: 91,
    },
    {
      slug: 'email-lifecycle-automation',
      title: 'Email Signature & Lifecycle Marketing',
      shortDesc: 'Automated revenue pipelines across company email signatures, onboarding flows, and churn rescue.',
      content: 'Turn every employee email and customer touchpoint into an automated revenue asset. Inspired by modern signature marketing and behavioral onboarding sequences, we unlock high-margin growth from your existing ecosystem.',
      icon: 'Mail',
      metricsBadge: '38% Avg. Email Open Rate',
      featuresJson: JSON.stringify([
        'Dynamic Centralized Email Signature Banners',
        'Behavior-Triggered SaaS Onboarding Sequences',
        'Enterprise Churn Mitigation & Winback Flows',
        'Segmentation & Deliverability Domain Hardening',
        'Revenue Attribution Per Communication Touchpoint'
      ]),
      order: 5,
      published: true,
      focusKeyword: 'email lifecycle marketing automation',
      seoTitle: 'Email Signature & Lifecycle Marketing Automation | KPI Craft',
      seoDescription: 'Transform customer touchpoints and employee email signatures into automated lead generation and lifecycle retention engines.',
      seoScore: 89,
    },
    {
      slug: 'brand-strategy-identity',
      title: 'Brand Positioning & Visual Identity Systems',
      shortDesc: 'Memorable brand systems, visual guidelines, and category-defining positioning narratives.',
      content: 'In crowded digital markets, weak positioning is invisible. We craft striking visual identities, typographic systems, and positioning strategies that separate category leaders from commoditized contenders.',
      icon: 'Sparkles',
      metricsBadge: '80+ Brand Systems Launched',
      featuresJson: JSON.stringify([
        'Category Positioning & Narrative Messaging',
        'Complete Design Systems & Brand Token Guidelines',
        'Motion Graphics & Custom Micro-Interactions',
        'Pitch Decks & Enterprise Sales Collateral',
        'Omnichannel Brand Style & Voice Governance'
      ]),
      order: 6,
      published: true,
      focusKeyword: 'digital brand identity agency',
      seoTitle: 'Brand Strategy & High-Impact Digital Identity | KPI Craft',
      seoDescription: 'Carve out an unmistakable category footprint with modern bento design systems, sharp messaging, and cohesive visual identities.',
      seoScore: 88,
    },
  ]

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    })
  }

  // 4. Case Studies
  const caseStudies = [
    {
      slug: 'wave-ai-mobile-growth',
      title: 'Scaling Wave AI from Seed to 2.4M ARR via AI-First Search & Paid Media',
      clientName: 'Wave AI Technologies',
      year: '2026',
      category: 'Digital Marketing',
      summary: 'Engineered a multi-channel growth system combining Google AI Overview optimization with high-intent Paid Search funnels.',
      challenge: 'Wave AI had a breakthrough product but struggled with soaring customer acquisition costs (\$180+ CAC) on saturated ad channels and zero organic visibility in modern LLM searches.',
      solution: 'Deployed a dual-engine strategy: constructed 80+ programmatic comparison pages optimized for Google AI Overviews and Perplexity citations, while restructuring Paid Search using first-party value-based bidding.',
      resultsJson: JSON.stringify([
        { label: 'Organic Search Volume', value: '+540%' },
        { label: 'Customer Acquisition Cost', value: '-58%' },
        { label: 'Monthly Recurring Revenue', value: '\$2.4M' },
        { label: 'Verified Google Ads ROAS', value: '7.4x' }
      ]),
      coverStyle: 'dark-lime',
      featured: true,
      published: true,
      focusKeyword: 'ai startup digital marketing growth case study',
      seoTitle: 'Wave AI Case Study: +540% Organic Volume & 7.4x ROAS | KPI Craft',
      seoDescription: 'Read how KPI Craft scaled Wave AI from early traction to \$2.4M ARR with programmatic AI search and value-based paid acquisition.',
      seoScore: 96,
    },
    {
      slug: 'lancer-freelance-marketplace',
      title: 'Re-Architecting Lancer: Bento UI/UX Redesign & +280% Conversion Lift',
      clientName: 'Lancer Marketplace',
      year: '2025',
      category: 'UI/UX Design',
      summary: 'Complete brand overhaul and high-converting bento interface redesign for an enterprise freelance marketplace platform.',
      challenge: 'Users were bouncing off complex multi-step onboarding forms, leading to an anemic 1.8% signup rate and low client re-engagement.',
      solution: 'Re-architected the entire web experience with modular bento cards, instant proof pills, inline trust metrics, and an effortless 2-click client onboarding workflow.',
      resultsJson: JSON.stringify([
        { label: 'Signup Conversion Rate', value: '+280%' },
        { label: 'Active Monthly Clients', value: '38,000+' },
        { label: 'Avg. Onboarding Drop-off', value: '-64%' },
        { label: 'Design System Delivery', value: '4 Weeks' }
      ]),
      coverStyle: 'dark-glow',
      featured: true,
      published: true,
      focusKeyword: 'bento ui ux marketplace redesign case study',
      seoTitle: 'Lancer Marketplace UI/UX Redesign Case Study | KPI Craft',
      seoDescription: 'How a modern bento interface redesign and streamlined user onboarding triggered a +280% conversion rate surge for Lancer.',
      seoScore: 93,
    },
    {
      slug: 'finflow-technical-seo-scale',
      title: 'Enterprise Fintech SEO: Capturing 420,000 High-Intent Monthly Searchers',
      clientName: 'FinFlow Global Banking',
      year: '2025',
      category: 'SEO & Content',
      summary: 'Full technical SEO revamp, schema entity graph implementation, and high-velocity financial education content architecture.',
      challenge: 'FinFlow was losing market share to incumbent financial institutions due to JavaScript rendering debt, missing schema hierarchy, and sluggish Core Web Vitals.',
      solution: 'Migrated to Next.js server-side rendered hubs with sub-second LCP scores, nested JSON-LD financial service schemas, and a 50-article technical authority library.',
      resultsJson: JSON.stringify([
        { label: 'High-Intent Monthly Visitors', value: '420,000+' },
        { label: 'Top 3 Keyword Rankings', value: '1,420+' },
        { label: 'Core Web Vitals Pass Rate', value: '100%' },
        { label: 'Organic Inbound Leads', value: '+315%' }
      ]),
      coverStyle: 'dark-emerald',
      featured: true,
      published: true,
      focusKeyword: 'fintech technical seo enterprise case study',
      seoTitle: 'FinFlow Fintech Technical SEO Architecture Case Study | KPI Craft',
      seoDescription: 'How KPI Craft built sub-second SSR performance and entity schema to capture over 420k high-intent organic monthly searchers.',
      seoScore: 95,
    },
    {
      slug: 'nexus-cloud-signature-marketing',
      title: 'Unlocking \$1.8M Pipeline via Centralized Employee Email Signature Automation',
      clientName: 'Nexus Cloud Infrastructure',
      year: '2026',
      category: 'Digital Marketing',
      summary: 'Turned 450+ team email signatures into high-performing dynamic ad spaces generating measurable pipeline.',
      challenge: 'Nexus had 450 enterprise employees sending 120,000 outgoing emails monthly with inconsistent, unbranded signatures that generated zero pipeline value.',
      solution: 'Implemented automated dynamic signature banners promoting relevant webinars, product demos, and case studies targeted by customer lifecycle stage.',
      resultsJson: JSON.stringify([
        { label: 'Direct Pipeline Generated', value: '\$1.8M' },
        { label: 'Signature CTR', value: '4.8%' },
        { label: 'Demo Bookings Logged', value: '620+' },
        { label: 'Brand Consistency Score', value: '100%' }
      ]),
      coverStyle: 'dark-cyan',
      featured: true,
      published: true,
      focusKeyword: 'email signature marketing automation case study',
      seoTitle: 'Nexus Cloud Email Signature Marketing Case Study | KPI Craft',
      seoDescription: 'Discover how Nexus Cloud generated \$1.8M in qualified demo pipeline using automated dynamic employee email signatures.',
      seoScore: 91,
    },
    {
      slug: 'strata-brand-identity',
      title: 'Crafting the Category-Defining Visual Identity for Strata Health',
      clientName: 'Strata Health Systems',
      year: '2025',
      category: 'Branding',
      summary: 'Comprehensive brand identity, design tokens, and digital positioning for an innovative digital health pioneer.',
      challenge: 'Strata had world-class clinical software but suffered from an outdated, clinical visual style that failed to resonate with forward-thinking hospital CIOs.',
      solution: 'Delivered an energetic brand identity featuring custom modern typography, modular marketing design kits, and an immersive bento design language.',
      resultsJson: JSON.stringify([
        { label: 'Brand Recognition Lift', value: '+74%' },
        { label: 'Enterprise Contract Value', value: '+45%' },
        { label: 'Global Design Awards', value: '3 Wins' },
        { label: 'Asset Library Components', value: '450+' }
      ]),
      coverStyle: 'dark-blue',
      featured: true,
      published: true,
      focusKeyword: 'healthcare b2b branding and design system case study',
      seoTitle: 'Strata Health Brand Identity & Design System Case Study | KPI Craft',
      seoDescription: 'How a category-defining brand identity and bento visual system unlocked 45% higher enterprise deal sizes for Strata Health.',
      seoScore: 92,
    },
    {
      slug: 'apex-multi-channel-roas',
      title: 'Tripling Paid Revenue for Apex DTC via Algorithmic Media Buying',
      clientName: 'Apex Consumer Labs',
      year: '2025',
      category: 'Digital Marketing',
      summary: 'First-party attribution architecture, creative iteration sprints, and multi-channel scaling across Meta and Google Ads.',
      challenge: 'Apex experienced severe signal loss and volatile ad performance post-privacy updates, stalling their growth at \$300k/month.',
      solution: 'Implemented offline conversion tracking, server-side CAPI integration, and a rigorous 20-creative weekly testing sprint cycle.',
      resultsJson: JSON.stringify([
        { label: 'Monthly Ad Revenue', value: '\$1.1M+' },
        { label: 'Average Blended ROAS', value: '4.2x' },
        { label: 'Customer Retention Rate', value: '+38%' },
        { label: 'First-Order Profit Margin', value: '+24%' }
      ]),
      coverStyle: 'dark-purple',
      featured: true,
      published: true,
      focusKeyword: 'multi channel paid media roas scaling case study',
      seoTitle: 'Apex DTC Tripled Paid Revenue to \$1.1M/mo Case Study | KPI Craft',
      seoDescription: 'Learn how server-side tracking and high-velocity creative testing propelled Apex DTC to \$1.1M+ in profitable monthly ad revenue.',
      seoScore: 94,
    },
  ]

  for (const c of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    })
  }

  // 5. Blog Posts (Equipped with rich content & SEO focus keywords)
  const posts = [
    {
      slug: 'google-ai-overviews-seo-playbook',
      title: 'The 2026 Playbook for Dominating Google AI Overviews & Perplexity Citations',
      excerpt: 'Traditional keyword ranking is evolving. Learn how to engineer your content architecture for LLM citations, entity authority, and top-of-SERP generative summaries.',
      content: `## The Shifting Landscape of Organic Discovery

Search engine optimization has crossed an inflection point. With Google AI Overviews appearing on over 40% of commercial queries and platforms like Perplexity, ChatGPT Search, and Claude delivering synthesized answers directly to searchers, winning in 2026 requires optimizing for **machine comprehension and entity citation**.

### Why Traditional Keyword Density Fails with LLMs

Large language models do not merely tally exact keyword repetitions. Instead, they vectorize content into high-dimensional semantic embeddings. To earn citation in an AI Overview:
1. **Answer Questions in the First Sentence**: Structure definition paragraphs with explicit subject-predicate clarity.
2. **Back Every Claim with Verified Statistics**: LLMs heavily bias citations toward pages that feature quantitative benchmarks, dates, and author credentials.
3. **Deploy Complete Schema Graph Hierarchies**: Never settle for basic metadata. Connect \`AboutPage\`, \`Person\`, and \`Organization\` nodes via \`sameAs\` entity links.

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Dominating Google AI Overviews in 2026",
  "author": {
    "@type": "Person",
    "name": "Alex Rivera",
    "jobTitle": "Head of Technical SEO"
  }
}
\`\`\`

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
      seoTitle: 'Google AI Overviews SEO Playbook for 2026 | KPI Craft',
      seoDescription: 'Master Google AI Overviews, Perplexity citations, and entity-first technical SEO with this comprehensive, data-backed 2026 playbook.',
      canonicalUrl: 'http://localhost:3000/blog/google-ai-overviews-seo-playbook',
      ogTitle: 'Google AI Overviews SEO Playbook for 2026',
      ogDescription: 'Engineer content architecture for LLM citations, entity graphs, and top-of-SERP AI Overviews.',
      ogImage: '/blog/ai-seo-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      seoScore: 96,
    },
    {
      slug: 'bento-grid-ui-conversion-rates',
      title: 'Why Bento Grid Layouts Convert 42% Better on Digital Agency Websites',
      excerpt: 'Explore the cognitive psychology and visual hierarchy behind bento grids, and why high-performing marketing agencies are abandoning sterile corporate templates.',
      content: `## The Cognitive Architecture of Bento Layouts

In website design, visual momentum dictates user action. Traditional marketing pages often trap visitors in predictable, monotonous vertical stacks of three generic feature cards. 

**Bento grid layouts** break this fatigue by borrowing organizational principles from Japanese culinary presentation: distinct compartments of varying sizes, each delivering a self-contained, high-value nugget of information.

### 1. Eliminating Banner Blindness

When all cards have identical dimensions, the human brain begins scanning past them without processing specifics. By placing a large metric card (\`230+ Enterprise Brands\`) next to an interactive micro-chart and an active video testimonial, every element commands distinct focal attention.

### 2. Micro-Proof Anchors inside Hero Sections

Notice how modern leaders like Codile and Boostim embed verified Google Ads ratings, revenue velocity badges, and team avatar clusters directly inside the above-the-fold canvas:
- **Instant Credibility**: Proof is immediate, not buried five scrolls down.
- **Multi-Audience Segmentation**: Technical buyers focus on architecture pills, while founders look at ROI charts.

### 3. Responsive Adaptability

Bento layouts fluidly rearrange from 12-column desktop command centers to ergonomic 1-column mobile feeds without losing visual hierarchy or legibility.

If you are planning your next agency website refresh, transitioning to a bento design system is the single fastest way to modernize your visual presence and elevate conversion rates.`,
      category: 'UI/UX & Design',
      authorName: 'Elena Rostova',
      readTime: '5 min read',
      published: true,
      focusKeyword: 'bento grid ui conversion rates',
      secondaryKeywords: 'bento design system, landing page ux, visual hierarchy',
      seoTitle: 'Why Bento Grid UI Layouts Convert 42% Better | KPI Craft',
      seoDescription: 'Discover the cognitive psychology and conversion proof behind modern bento grid layouts for agency websites and SaaS landing pages.',
      canonicalUrl: 'http://localhost:3000/blog/bento-grid-ui-conversion-rates',
      ogTitle: 'Why Bento Grid Layouts Convert 42% Better',
      ogDescription: 'Visual momentum, proof anchors, and the cognitive psychology of modern bento web design.',
      ogImage: '/blog/bento-ui-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      seoScore: 92,
    },
    {
      slug: 'first-party-data-roas-meta-google',
      title: 'Scaling Paid Media with First-Party Data & Server-Side Tracking (CAPI)',
      excerpt: 'Browser cookies are dying. Here is how high-growth performance agencies use Server-Side Google Tag Manager and Meta CAPI to regain 30%+ lost conversion attribution.',
      content: `## The Silent Erosion of Paid Media Attribution

Between ad-blockers, iOS Privacy changes, and browser cookie restrictions, typical client-side tracking pixels miss between 25% and 40% of real purchase and lead conversion events.

When ad algorithms receive incomplete conversion signals, smart bidding engines cannot optimize effectively. Cost per acquisition spikes, while reported ROAS drops.

### The Solution: Server-Side Tagging & Conversion APIs

By relaying transaction and form submission events directly from your Next.js API server to Meta, Google Ads, and LinkedIn via secure REST payloads, you eliminate client-side loss:
- **100% Signal Match Rate**: User emails and phone numbers are hashed server-side (SHA-256) and verified instantly.
- **Immunity to Ad Blockers**: Network ad blockers cannot intercept backend API communications.
- **Enhanced Page Speed**: Stripping client-side tracking scripts trims hundreds of kilobytes from your initial JavaScript bundle.

Deploying server-side tracking across your agency client accounts is no longer an optional optimization—it is the foundational prerequisite for profitable paid media scaling in 2026.`,
      category: 'Performance Marketing',
      authorName: 'Marcus Vance',
      readTime: '6 min read',
      published: true,
      focusKeyword: 'first party data roas server side tracking',
      secondaryKeywords: 'meta capi, google ads conversions, server side gtm',
      seoTitle: 'Scaling ROAS with First-Party Data & Server-Side CAPI | KPI Craft',
      seoDescription: 'Learn how to recover lost attribution signals and boost paid media ROAS using server-side Meta CAPI and Google Tag Manager.',
      canonicalUrl: 'http://localhost:3000/blog/first-party-data-roas-meta-google',
      ogTitle: 'Scaling Paid Media with First-Party Data & Server-Side Tracking',
      ogDescription: 'Recover lost ad signals and scale ROAS profitably with server-side CAPI architecture.',
      ogImage: '/blog/paid-capi-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      seoScore: 94,
    },
    {
      slug: 'technical-seo-checklist-nextjs-websites',
      title: 'The Ultimate Technical SEO Checklist for Modern Next.js 15 Web Applications',
      excerpt: 'From dynamic sitemaps and robots.txt to canonical validation and JSON-LD schema injection, ensure your Next.js application scores 100 on every SEO audit.',
      content: `## Engineering Next.js for Flawless Search Indexing

Next.js provides unprecedented speed and developer ergonomics, but search visibility demands rigorous technical implementation.

### 1. Dynamic Sitemap & Canonical Tags

Always generate your \`/sitemap.xml\` dynamically from your primary database rather than maintaining static lists. Ensure that every canonical URL points to the authoritative origin:

\`\`\`typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: \`https://kpicraft.agency/blog/\${post.slug}\`,
    },
  };
}
\`\`\`

### 2. Automated Schema JSON-LD Injection

Search engines prize structured data. Injecting structured schemas for \`Article\`, \`FAQPage\`, and \`Organization\` qualifies your pages for rich snippet enhancements directly on SERPs.

### 3. Instant Indexing via IndexNow

Do not wait days for search crawlers to find your newly published pages. Integrate the IndexNow protocol to submit updated URLs directly to Bing and partner engines within milliseconds of publishing in your CMS.

Follow this checklist on every release to ensure search bots index your high-value pages with zero friction.`,
      category: 'Technical SEO',
      authorName: 'Alex Rivera',
      readTime: '6 min read',
      published: true,
      focusKeyword: 'technical seo checklist nextjs websites',
      secondaryKeywords: 'nextjs seo, dynamic sitemap, indexnow protocol',
      seoTitle: 'Next.js Technical SEO Checklist for 2026 | KPI Craft',
      seoDescription: 'A complete technical guide to dynamic sitemaps, JSON-LD schema, canonical tags, and IndexNow integration in Next.js applications.',
      canonicalUrl: 'http://localhost:3000/blog/technical-seo-checklist-nextjs-websites',
      ogTitle: 'The Ultimate Technical SEO Checklist for Next.js Websites',
      ogDescription: 'Ensure your Next.js application scores 100 on technical search health audits.',
      ogImage: '/blog/nextjs-seo-banner.jpg',
      noIndex: false,
      schemaType: 'Article',
      seoScore: 95,
    },
  ]

  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    })
  }

  // 6. Pricing Plans
  const plans = [
    {
      name: 'Growth Starter',
      priceMonthly: 1950,
      description: 'Ideal for early-stage companies and funded startups seeking rapid market traction and organic visibility.',
      badge: 'Fast Traction',
      highlighted: false,
      featuresJson: JSON.stringify([
        'Full Technical & On-Page SEO Architecture',
        '2 High-Impact Bento Landing Pages / Quarter',
        'Google Ads & Paid Search Management (\$10k Ad Spend)',
        'Bi-Weekly Strategy & KPI Velocity Calls',
        'Connected GA4 & Search Console Custom Dashboards',
        '4 Technical Editorial Authority Articles / Month',
      ]),
      ctaText: 'Start Growth Engine',
      order: 1,
    },
    {
      name: 'Scale Engine',
      priceMonthly: 3900,
      description: 'Our flagship full-funnel growth partnership engineered for high-growth SaaS, tech, and service leaders.',
      badge: 'Most Popular',
      highlighted: true,
      featuresJson: JSON.stringify([
        'Comprehensive Multi-Channel Growth (SEO + Paid + CRO)',
        'Continuous Multivariate A/B Testing & Micro-Funnels',
        'Omnichannel Paid Scaling (Google Ads, Meta CAPI, LinkedIn)',
        'Dedicated Senior Growth Pod (Strategist, Designer, Engineer)',
        'Weekly Performance & Pipeline Attribution Reviews',
        '8 Authority Content Pieces + AI Overview Optimization',
        'Dynamic Email Signature Marketing Automation',
        'Priority Slack Channel & 2-Hour Response SLA',
      ]),
      ctaText: 'Claim Scale Engine',
      order: 2,
    },
    {
      name: 'Enterprise Dedicated',
      priceMonthly: 7500,
      description: 'Dedicated bespoke marketing and engineering pod with custom attribution modeling and category-dominating velocity.',
      badge: 'Enterprise Dominance',
      highlighted: false,
      featuresJson: JSON.stringify([
        'Full-Stack Growth Engineering & Design Team',
        'Custom Server-Side Attribution & First-Party Data Pipeline',
        'Unlimited Landing Page & Conversion Design Sprints',
        'Enterprise Knowledge Graph & LLM Citation Dominance',
        'High-Velocity Paid Creative Testing (20+ Creatives / Month)',
        'Custom Executive Ghostwriting & Thought Leadership',
        'Quarterly On-Site Growth Sprints & Board Reporting',
        'Dedicated VP-Level Growth Lead & Guaranteed SLAs',
      ]),
      ctaText: 'Schedule Enterprise Review',
      order: 3,
    },
  ]

  for (const plan of plans) {
    await prisma.pricingPlan.upsert({
      where: { id: plan.name.toLowerCase().replace(/\s+/g, '-') },
      update: plan,
      create: {
        id: plan.name.toLowerCase().replace(/\s+/g, '-'),
        ...plan,
      },
    })
  }

  // 7. FAQs
  const faqs = [
    {
      question: 'Why is digital marketing important for my business?',
      answer: 'Digital marketing allows businesses to reach and engage with a wider audience, generate leads, drive website traffic, and increase brand visibility. It provides measurable results, allows for targeted marketing efforts, and enables businesses to adapt and optimize their strategies based on real data and insights.',
      category: 'General',
      order: 1,
    },
    {
      question: 'How can digital marketing help improve my website\'s visibility?',
      answer: 'Through comprehensive Technical SEO, Generative AI optimization, high-authority content architecture, and strategic paid acquisition. We ensure your business is present at every step of your customer\'s buying journey, whether they search on Google, consult Perplexity, or scroll professional feeds.',
      category: 'SEO',
      order: 2,
    },
    {
      question: 'How long does it take to see results from digital marketing efforts?',
      answer: 'Paid media channels (Google Ads, Meta) generate qualified pipeline within the first 7 to 14 days of launch. For technical SEO, content velocity, and organic authority, substantial compound growth typically accelerates between 60 and 90 days as search engines re-index and assign entity authority.',
      category: 'General',
      order: 3,
    },
    {
      question: 'How do you measure the success of digital marketing campaigns?',
      answer: 'We measure success on verified revenue impact: Customer Acquisition Cost (CAC), Return on Ad Spend (ROAS), Qualified Pipeline Generated, and Lifetime Value (LTV). You receive real-time dashboard visibility rather than obscure vanity metrics.',
      category: 'Analytics',
      order: 4,
    },
    {
      question: 'Can we manage and optimize our own SEO via the CMS?',
      answer: 'Yes! KPI Craft includes a built-in Yoast/RankMath-style On-Page SEO Analyzer inside your CMS. Every page and article features a real-time 0-100 SEO score, focus keyword density checks, readability analysis, SERP previews, and one-click connectors for Google Search Console, Semrush, and IndexNow.',
      category: 'CMS & SEO',
      order: 5,
    },
    {
      question: 'What makes KPI Craft different from traditional marketing agencies?',
      answer: 'We combine Silicon Valley growth engineering with bespoke bento UI/UX design. We do not deliver PowerPoint slides; we deploy high-velocity landing pages, server-side tracking pipelines, and automated search systems directly connected to your revenue goals.',
      category: 'General',
      order: 6,
    },
  ]

  for (let i = 0; i < faqs.length; i++) {
    const f = faqs[i]
    await prisma.faqItem.upsert({
      where: { id: `faq-${i + 1}` },
      update: f,
      create: {
        id: `faq-${i + 1}`,
        ...f,
      },
    })
  }

  // 8. Default Redirect Rules
  await prisma.redirectRule.upsert({
    where: { sourcePath: '/old-services' },
    update: {},
    create: {
      sourcePath: '/old-services',
      targetUrl: '/services',
      statusCode: 301,
      active: true,
    },
  })

  // 9. Initial Sample Leads
  await prisma.lead.upsert({
    where: { id: 'lead-sample-1' },
    update: {},
    create: {
      id: 'lead-sample-1',
      name: 'Jordan Miller',
      email: 'jordan@techflow.io',
      company: 'TechFlow SaaS',
      websiteUrl: 'https://techflow.io',
      service: 'Technical & Generative AI SEO',
      budget: '\$5,000 - \$10,000/mo',
      message: 'Looking to overhaul our organic search acquisition and get featured in Google AI Overviews before our Series B round.',
      status: 'NEW',
    },
  })

  console.log('KPI Craft database successfully seeded!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
