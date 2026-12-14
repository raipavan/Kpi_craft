'use strict';

const { PAGE_CONTENT_SEEDS } = require('./seed/page-content');

const PUBLIC_PERMISSIONS = [
  // Single Type
  'api::global-setting.global-setting.find',
  // Readable Collection Types
  'api::service.service.find',
  'api::service.service.findOne',
  'api::case-study.case-study.find',
  'api::case-study.case-study.findOne',
  'api::blog-post.blog-post.find',
  'api::blog-post.blog-post.findOne',
  'api::pricing-plan.pricing-plan.find',
  'api::pricing-plan.pricing-plan.findOne',
  'api::testimonial.testimonial.find',
  'api::faq-item.faq-item.find',
  'api::page-seo.page-seo.find',
  'api::page-seo.page-seo.findOne',
  'api::redirect.redirect.find',
  // Form Submission Collection Type — CREATE ONLY (never find/findOne)
  'api::contact-message.contact-message.create',
];

const INITIAL_SERVICES = [
  {
    slug: 'technical-ai-seo',
    num: '01',
    title: 'Technical & AI SEO',
    shortDesc: 'Turn search rankings into qualified pipeline, dominating Google AI Overviews, Gemini and algorithmic indexing.',
    content: 'We engineer search architecture that captures high-intent traffic across traditional SERPs and modern generative AI discovery engines.',
    metricsBadge: '+540%',
    metricLabel: 'Organic Traffic Lift',
    tags: ['Core Web Vitals', 'AI Overview Schema', 'Entity Authority', 'Digital PR'],
    category: 'SEO',
    features: [
      'AI Overview & LLM Citation Optimization',
      'Entity Authority & Knowledge Graph Schema',
      'Core Web Vitals & Server-Level Performance',
      'Programmatic Landing Page Architecture',
    ],
    fallbackImageUrl: '/images/services/seo.jpg',
    order: 1,
  },
  {
    slug: 'generative-ai-seo-geo',
    num: '02',
    title: 'Generative AI SEO (GEO & AEO)',
    shortDesc: 'Get cited as the canonical authority in Google AI Overviews, ChatGPT, Gemini, and Perplexity answers.',
    content: 'Structured entity graphs, JSON-LD hierarchies, and citation-engineered research benchmarks built for neural search engines.',
    metricsBadge: '#1 Cited',
    metricLabel: 'In Google AI Overviews',
    tags: ['LLM Citation Engineering', 'Knowledge Graph Authority', 'Perplexity Prominence'],
    category: 'SEO',
    features: [
      'LLM Citation Engineering',
      'Knowledge Graph Authority Seeding',
      'Perplexity & ChatGPT Brand Radar Tracking',
    ],
    fallbackImageUrl: '/images/services/ai-seo.jpg',
    order: 2,
  },
  {
    slug: 'conversion-rate-optimization',
    num: '03',
    title: 'Conversion Rate Optimization (CRO)',
    shortDesc: 'Turn more of the visitors you already have into high-value leads and pipeline with data-engineered micro-funnels.',
    content: 'Great design is measurable. We dismantle bounce friction through session recordings, heatmaps, and multivariate A/B testing.',
    metricsBadge: '+308%',
    metricLabel: 'Verified Conversion Lift',
    tags: ['A/B Testing & Heatmaps', 'Landing Page Funnel UX', 'Revenue Experiments'],
    category: 'Digital Marketing',
    features: [
      'High-Converting Bento Layouts & Design Systems',
      'Multivariate A/B Testing & Micro-Funnels',
      'Friction Audit & Behavioral Heatmap Analysis',
    ],
    fallbackImageUrl: '/images/services/cro.jpg',
    order: 3,
  },
  {
    slug: 'performance-paid-media',
    num: '04',
    title: 'Performance Paid Search & Ads',
    shortDesc: 'Disciplined ROAS scaling across Google Ads, Meta CAPI, YouTube, and LinkedIn with algorithmic bidding.',
    content: 'Full-funnel acquisition systems built on first-party data capture, server-side CAPI tracking, and high-velocity creative testing.',
    metricsBadge: '4.8x',
    metricLabel: 'Average ROAS Scaled',
    tags: ['Algorithmic Bidding', 'High-Intent Search', 'Omnichannel Retargeting'],
    category: 'Brand Performance',
    features: [
      'Google Performance Max & Search Architecture',
      'Meta CAPI & Server-Side Event Tracking',
      'B2B Account-Based Marketing on LinkedIn',
    ],
    fallbackImageUrl: '/images/services/ads.jpg',
    order: 4,
  },
  {
    slug: 'bento-web-design-engineering',
    num: '05',
    title: 'Bento Web Design & Engineering',
    shortDesc: 'Fast, mobile-first, schema-ready websites and landing pages built to convert with sub-second Next.js edge speed.',
    content: 'Bespoke bento interfaces and modular design systems built for sub-second Core Web Vitals and seamless headless CMS management.',
    metricsBadge: '0.6s',
    metricLabel: 'Average Page Load',
    tags: ['Bento Grid UI', 'Next.js 15 Edge Speed', 'Mobile-First Fluid Layouts'],
    category: 'Digital Marketing',
    features: [
      'Bento Grid UI Architecture',
      'Sub-Second Core Web Vitals Optimization',
      'Decoupled Strapi v5 Headless Integration',
    ],
    fallbackImageUrl: '/images/services/web-dev.jpg',
    order: 5,
  },
  {
    slug: 'b2b-content-velocity-engine',
    num: '06',
    title: 'Authority Content & Brand PR',
    shortDesc: 'Founder-led thought leadership, viral short-form video reels, and tier-1 media placements engineered for retention.',
    content: 'From technical whitepapers and executive ghostwriting to high-velocity video reels, we establish undeniable category authority.',
    metricsBadge: '12.4M+',
    metricLabel: 'Annual Brand Impressions',
    tags: ['Founder Thought Leadership', 'Short-Form Reels', 'Tier-1 Media Placements'],
    category: 'Digital Marketing',
    features: [
      'Executive Ghostwriting & LinkedIn Domination',
      'Original Industry Benchmark Research Reports',
      'High-Velocity Short-Form Video Engine',
    ],
    fallbackImageUrl: '/images/services/social.jpg',
    order: 6,
  },
  // Category 1: Digital Marketing (Orange)
  {
    slug: 'digital-marketing',
    num: '07',
    title: 'Digital Marketing',
    shortDesc: 'Comprehensive digital marketing strategies including SEO, paid media, and conversion optimization to grow your online presence.',
    content: 'Holistic digital marketing campaigns designed to maximize visibility, engagement, and conversion across all digital channels.',
    metricsBadge: '300%+',
    metricLabel: 'Revenue Growth',
    tags: ['Strategic Planning', 'Multi-Channel', 'ROI Focus'],
    category: 'Digital Marketing',
    features: [
      'Strategic Campaign Planning',
      'Multi-Channel Deployment',
      'Performance Tracking',
    ],
    fallbackImageUrl: '/images/services/digital-marketing.jpg',
    order: 7,
  },
  {
    slug: 'creative-advertising',
    num: '08',
    title: 'Creative Advertising',
    shortDesc: 'Innovative advertising campaigns that capture attention and drive brand awareness through creative concepts and strategic placement.',
    content: 'Cutting-edge advertising solutions that combine creative storytelling with data-driven media buying to reach your target audience effectively.',
    metricsBadge: '250%+',
    metricLabel: 'Brand Awareness',
    tags: ['Creative Concept', 'Strategic Placement', 'Performance Tracking'],
    category: 'Digital Marketing',
    features: [
      'Creative Concept Development',
      'Strategic Media Buying',
      'Performance Analytics',
    ],
    fallbackImageUrl: '/images/services/creative-advertising.jpg',
    order: 8,
  },
  {
    slug: 'email-marketing',
    num: '09',
    title: 'Email Marketing',
    shortDesc: 'Targeted email campaigns that nurture leads, retain customers, and drive conversions through personalized messaging and automation.',
    content: 'Automated email sequences and segmented campaigns that deliver the right message at the right time to maximize engagement and revenue.',
    metricsBadge: '42% Open Rate',
    metricLabel: 'Email Engagement',
    tags: ['Automation', 'Segmentation', 'Personalization'],
    category: 'Digital Marketing',
    features: [
      'Drip Campaigns',
      'Behavioral Triggers',
      'A/B Testing',
    ],
    fallbackImageUrl: '/images/services/email-marketing.jpg',
    order: 9,
  },
  {
    slug: 'b2b-marketing',
    num: '10',
    title: 'B2B Marketing',
    shortDesc: 'B2B-focused marketing strategies that target decision-makers and build long-term business relationships through account-based approaches.',
    content: 'Account-based marketing strategies designed to identify, engage, and convert high-value business clients through personalized outreach and content.',
    metricsBadge: '15x',
    metricLabel: 'ROI',
    tags: ['Account-Based', 'Decision-Maker', 'Long-Term'],
    category: 'Digital Marketing',
    features: [
      'Account-Based Marketing',
      'Decision-Maker Targeting',
      'Relationship Nurturing',
    ],
    fallbackImageUrl: '/images/services/b2b-marketing.jpg',
    order: 10,
  },
  {
    slug: 'b2b-lead-generation',
    num: '11',
    title: 'B2B Lead Generation',
    shortDesc: 'Specialized lead generation systems that identify and qualify B2B prospects through multi-touchpoint campaigns and intent data.',
    content: 'Automated lead generation pipelines that capture qualified B2B prospects through content, outreach, and intent-based targeting.',
    metricsBadge: '35%',
    metricLabel: 'Conversion Rate',
    tags: ['Intent Data', 'Multi-Touch', 'Qualification'],
    category: 'Digital Marketing',
    features: [
      'Intent-Based Targeting',
      'Multi-Touch Campaigns',
      'Prospect Qualification',
    ],
    fallbackImageUrl: '/images/services/b2b-lead-gen.jpg',
    order: 11,
  },
  {
    slug: 'online-reputation-management',
    num: '12',
    title: 'Online Reputation Management',
    shortDesc: 'Proactive monitoring and management of your brand\'s online presence, addressing feedback and enhancing positive perception across all digital platforms.',
    content: 'Comprehensive ORM strategies that monitor, protect, and enhance your brand reputation across review sites, social media, and search results.',
    metricsBadge: '4.5+',
    metricLabel: 'Rating Improvement',
    tags: ['Review Monitoring', 'Sentiment Analysis', 'Crisis Response'],
    category: 'Digital Marketing',
    features: [
      'Review Monitoring',
      'Sentiment Analysis',
      'Crisis Response',
    ],
    fallbackImageUrl: '/images/services/or-management.jpg',
    order: 12,
  },
  // Category 2: Brand Performance (Teal)
  {
    slug: 'performance-marketing',
    num: '13',
    title: 'Performance Marketing',
    shortDesc: 'Data-driven marketing campaigns optimized for measurable ROI, focusing on conversions, revenue, and growth metrics across all channels.',
    content: 'Performance marketing strategies that leverage analytics, attribution, and continuous optimization to maximize return on ad spend.',
    metricsBadge: '500%+',
    metricLabel: 'ROAS',
    tags: ['Data-Driven', 'Optimization', 'Attribution'],
    category: 'Brand Performance',
    features: [
      'Campaign Optimization',
      'Attribution Modeling',
      'Budget Scaling',
    ],
    fallbackImageUrl: '/images/services/performance-marketing.jpg',
    order: 13,
  },
  {
    slug: 'ppc-services',
    num: '14',
    title: 'PPC Services',
    shortDesc: 'Pay-per-click advertising management across Google Ads, Bing Ads, and social platforms with strategic bidding and audience targeting.',
    content: 'Managed PPC campaigns that optimize bid strategies, audience targeting, and ad creative to deliver maximum conversions at minimum cost.',
    metricsBadge: '400%+',
    metricLabel: 'ROAS',
    tags: ['Google Ads', 'Bing Ads', 'Social PPC'],
    category: 'Brand Performance',
    features: [
      'Google Ads Management',
      'Bing Ads',
      'Social Platform PPC',
    ],
    fallbackImageUrl: '/images/services/ppc-services.jpg',
    order: 14,
  },
  {
    slug: 'media-buying',
    num: '15',
    title: 'Media Buying',
    shortDesc: 'Strategic advertising space procurement across premium digital platforms, ensuring optimal placement and audience targeting for maximum impact.',
    content: 'Expert media buying services that secure premium ad inventory and optimize placement strategies for maximum brand exposure and conversion.',
    metricsBadge: '350%+',
    metricLabel: 'Impressions',
    tags: ['Premium Inventory', 'Audience Targeting', 'Negotiation'],
    category: 'Brand Performance',
    features: [
      'Premium Inventory Access',
      'Audience Targeting',
      'Placement Optimization',
    ],
    fallbackImageUrl: '/images/services/media-buying.jpg',
    order: 15,
  },
  // Category 3: Social Media Marketing (Coral/red)
  {
    slug: 'social-media-marketing',
    num: '16',
    title: 'Social Media Marketing',
    shortDesc: 'End-to-end social media strategy and management including content creation, community engagement, and paid social campaigns across all major platforms.',
    content: 'Comprehensive social media presence management that builds brand community, drives engagement, and generates leads across Facebook, LinkedIn, Instagram, and Twitter.',
    metricsBadge: '10K+',
    metricLabel: 'Followers Growth',
    tags: ['Strategy', 'Content', 'Community'],
    category: 'Social Media Marketing',
    features: [
      'Strategy Development',
      'Content Creation',
      'Community Management',
    ],
    fallbackImageUrl: '/images/services/social-media-marketing.jpg',
    order: 16,
  },
  {
    slug: 'facebook-marketing',
    num: '17',
    title: 'Facebook Marketing',
    shortDesc: 'Facebook and Instagram marketing campaigns including page management, content creation, paid advertising, and community building.',
    content: 'Facebook and Instagram marketing strategies that leverage platform algorithms, audience targeting, and ad formats to reach your business objectives.',
    metricsBadge: '8%',
    metricLabel: 'Engagement Rate',
    tags: ['Facebook', 'Instagram', 'Advertising'],
    category: 'Social Media Marketing',
    features: [
      'Page Management',
      'Ad Campaigns',
      'Community Building',
    ],
    fallbackImageUrl: '/images/services/facebook-marketing.jpg',
    order: 17,
  },
  {
    slug: 'linkedin-marketing',
    num: '18',
    title: 'LinkedIn Marketing',
    shortDesc: 'LinkedIn B2B marketing and thought leadership strategies including company page optimization, content marketing, and sponsored content.',
    content: 'LinkedIn marketing strategies that position your brand as an industry authority through thought leadership content, networking, and sponsored campaigns.',
    metricsBadge: '150K+',
    metricLabel: 'Network Growth',
    tags: ['B2B', 'Thought Leadership', 'Sponsored'],
    category: 'Social Media Marketing',
    features: [
      'Profile Optimization',
      'Thought Leadership',
      'Sponsored Content',
    ],
    fallbackImageUrl: '/images/services/linkedin-marketing.jpg',
    order: 18,
  },
  {
    slug: 'youtube-marketing',
    num: '19',
    title: 'YouTube Marketing',
    shortDesc: 'YouTube channel strategy, video production, optimization, and advertising campaigns to drive views, subscribers, and conversions from video content.',
    content: 'YouTube marketing strategies that leverage video SEO, audience retention tactics, and ad formats to maximize channel growth and conversion.',
    metricsBadge: '1M+',
    metricLabel: 'Views',
    tags: ['Video SEO', 'Production', 'Ads'],
    category: 'Social Media Marketing',
    features: [
      'Video Production',
      'SEO Optimization',
      'Ad Campaigns',
    ],
    fallbackImageUrl: '/images/services/youtube-marketing.jpg',
    order: 19,
  },
  // Category 4: Consulting (Yellow)
  {
    slug: 'cmo-on-demand',
    num: '20',
    title: 'CMO On Demand',
    shortDesc: 'Fractional Chief Marketing Officer services providing executive-level strategic guidance, marketing leadership, and fractional part-time executive expertise.',
    content: 'Executive marketing leadership on a fractional basis, providing strategic direction, team oversight, and marketing optimization for growing companies.',
    metricsBadge: '300%+',
    metricLabel: 'Revenue Impact',
    tags: ['Executive', 'Strategic', 'Fractional'],
    category: 'Consulting',
    features: [
      'Strategic Planning',
      'Team Leadership',
      'Marketing Optimization',
    ],
    fallbackImageUrl: '/images/services/cmo-on-demand.jpg',
    order: 20,
  },
  {
    slug: 'image-consultant',
    num: '21',
    title: 'Image Consultant',
    shortDesc: 'Personal and corporate brand image consulting including visual identity, styling, and brand positioning services.',
    content: 'Personal and corporate brand image consulting that helps individuals and organizations develop authentic, compelling visual identities and personal brands.',
    metricsBadge: '200%+',
    metricLabel: 'Brand Recognition',
    tags: ['Visual Identity', 'Styling', 'Positioning'],
    category: 'Consulting',
    features: [
      'Visual Identity',
      'Styling Consultation',
      'Brand Positioning',
    ],
    fallbackImageUrl: '/images/services/image-consultant.jpg',
    order: 21,
  },
  {
    slug: 'marketing-consultant',
    num: '22',
    title: 'Marketing Consultant',
    shortDesc: 'Marketing strategy and audit services that evaluate current efforts, identify gaps, and recommend data-driven improvements for marketing ROI.',
    content: 'Comprehensive marketing audits and strategy development services that evaluate existing efforts, identify optimization opportunities, and recommend data-driven growth initiatives.',
    metricsBadge: '250%+',
    metricLabel: 'ROI Improvement',
    tags: ['Audit', 'Strategy', 'ROI'],
    category: 'Consulting',
    features: [
      'Marketing Audit',
      'Strategy Development',
      'ROI Analysis',
    ],
    fallbackImageUrl: '/images/services/marketing-consultant.jpg',
    order: 22,
  },
  {
    slug: 'database',
    num: '23',
    title: 'Database',
    shortDesc: 'Custom database solutions and data infrastructure design for marketing analytics, customer tracking, and performance measurement.',
    content: 'Custom database solutions and data infrastructure design that enables comprehensive marketing analytics, customer journey tracking, and performance measurement.',
    metricsBadge: '500%+',
    metricLabel: 'Data Accuracy',
    tags: ['Analytics', 'Infrastructure', 'Tracking'],
    category: 'Consulting',
    features: [
      'Analytics Design',
      'Customer Tracking',
      'Performance Measurement',
    ],
    fallbackImageUrl: '/images/services/database.jpg',
    order: 23,
  },
  // Category 5: Search Engine Optimization (SEO) (Purple)
  {
    slug: 'ecommerce-seo',
    num: '24',
    title: 'Ecommerce SEO',
    shortDesc: 'SEO strategies specifically designed for online stores and ecommerce platforms, optimizing product pages, categories, and checkout funnels for maximum visibility and conversion.',
    content: 'Ecommerce SEO optimization that product pages, category structures, and checkout funnels for maximum search visibility and conversion rate.',
    metricsBadge: '350%+',
    metricLabel: 'Revenue Growth',
    tags: ['Product SEO', 'Category Pages', 'Conversion'],
    category: 'SEO',
    features: [
      'Product Page SEO',
      'Category Optimization',
      'Checkout Funnel',
    ],
    fallbackImageUrl: '/images/services/ecommerce-seo.jpg',
    order: 24,
  },
  {
    slug: 'seo-audit-services',
    num: '25',
    title: 'SEO Audit Services',
    shortDesc: 'Comprehensive technical and on-page SEO audits that identify issues, opportunities, and recommendations for improving search engine rankings and visibility.',
    content: 'Detailed SEO audits covering technical health, on-page optimization, content quality, backlink profile, and competitive analysis.',
    metricsBadge: '90/100',
    metricLabel: 'SEO Score',
    tags: ['Technical', 'On-Page', 'Competitive'],
    category: 'SEO',
    features: [
      'Technical Audit',
      'On-Page Optimization',
      'Competitive Analysis',
    ],
    fallbackImageUrl: '/images/services/seo-audit.jpg',
    order: 25,
  },
  {
    slug: 'google-penalty-removal',
    num: '26',
    title: 'Google Penalty Removal',
    shortDesc: 'Specialized recovery services for websites penalized by Google, identifying the cause of penalties and implementing remediation strategies for reinclusion.',
    content: 'Google penalty recovery services that identify the root cause of algorithmic or manual penalties and implement remediation strategies for search reinclusion.',
    metricsBadge: 'Reinclusion',
    metricLabel: 'Search Recovery',
    tags: ['Manual Action', 'Algorithmic', 'Reinclusion'],
    category: 'SEO',
    features: [
      'Penalty Analysis',
      'Remediation Strategy',
      'Reinclusion Request',
    ],
    fallbackImageUrl: '/images/services/google-penalty.jpg',
    order: 26,
  },
  {
    slug: 'local-seo',
    num: '27',
    title: 'Local SEO',
    shortDesc: 'Local search optimization strategies that improve visibility in Google Maps and local search results, including Google Business Profile optimization and citation building.',
    content: 'Local search optimization that enhances Google Business Profile, builds citations, and optimizes for local search intent to drive foot traffic and local conversions.',
    metricsBadge: '300%+',
    metricLabel: 'Local Pack',
    tags: ['Google Business', 'Citations', 'Local'],
    category: 'SEO',
    features: [
      'Google Business Profile',
      'Citation Building',
      'Local Keywords',
    ],
    fallbackImageUrl: '/images/services/local-seo.jpg',
    order: 27,
  },
  {
    slug: 'link-building',
    num: '28',
    title: 'Link Building',
    shortDesc: 'Strategic link acquisition campaigns that build high-quality, authoritative backlinks to improve domain authority and search engine rankings.',
    content: 'White-hat link building campaigns that acquire authoritative backlinks through content marketing, digital PR, and relationship outreach.',
    metricsBadge: '40+',
    metricLabel: 'Referring Domains',
    tags: ['White Hat', 'Digital PR', 'Outreach'],
    category: 'SEO',
    features: [
      'Content Marketing',
      'Digital PR',
      'Outreach Campaigns',
    ],
    fallbackImageUrl: '/images/services/link-building.jpg',
    order: 28,
  },
  {
    slug: 'conversion-rate-optimization-2',
    num: '29',
    title: 'Conversion Rate Optimization',
    shortDesc: 'Data-driven CRO strategies that optimize landing pages, funnels, and user journeys to convert more visitors into leads and customers.',
    content: 'Conversion rate optimization through A/B testing, user behavior analysis, and funnel optimization to maximize the percentage of visitors who convert.',
    metricsBadge: '+300%+',
    metricLabel: 'Conversion Rate',
    tags: ['A/B Testing', 'User Behavior', 'Funnel'],
    category: 'SEO',
    features: [
      'A/B Testing',
      'User Behavior Analysis',
      'Funnel Optimization',
    ],
    fallbackImageUrl: '/images/services/cro-2.jpg',
    order: 29,
  },
];

const INITIAL_CASE_STUDIES = [
  {
    slug: 'wave-ai-mobile-growth',
    title: 'Scaling Wave AI from Seed to 2.4M ARR via AI-First Search & Paid Media',
    clientName: 'Wave AI Technologies',
    year: '2026',
    category: 'Digital Marketing',
    summary: 'Engineered a multi-channel growth system combining Google AI Overview optimization with high-intent Paid Search funnels.',
    challenge: 'Wave AI had a breakthrough product but struggled with soaring customer acquisition costs ($180+ CAC) on saturated ad channels and zero organic visibility in modern LLM searches.',
    solution: 'Deployed a dual-engine strategy: constructed 80+ programmatic comparison pages optimized for Google AI Overviews and Perplexity citations, while restructuring Paid Search using first-party value-based bidding.',
    results: [
      { label: 'Organic Search Volume', value: '+540%' },
      { label: 'Customer Acquisition Cost', value: '-58%' },
      { label: 'Monthly Recurring Revenue', value: '$2.4M' },
      { label: 'Verified Google Ads ROAS', value: '7.4x' },
    ],
    coverStyle: 'dark-lime',
    featured: true,
    order: 1,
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
    results: [
      { label: 'Signup Conversion Rate', value: '+280%' },
      { label: 'Active Monthly Clients', value: '38,000+' },
      { label: 'Avg. Onboarding Drop-off', value: '-64%' },
      { label: 'Design System Delivery', value: '4 Weeks' },
    ],
    coverStyle: 'dark-glow',
    featured: true,
    order: 2,
  },
  {
    slug: 'finflow-technical-seo-scale',
    title: 'Enterprise Fintech SEO: Capturing 420,000 High-Intent Monthly Searchers',
    clientName: 'FinFlow Global Banking',
    year: '2025',
    category: 'SEO & Content',
    summary: 'Full technical SEO revamp, schema entity graph implementation, and high-velocity financial education content architecture.',
    challenge: 'FinFlow was losing market share to incumbent financial institutions due to JavaScript rendering debt, missing schema hierarchy, and sluggish Core Web Vitals.',
    solution: 'Migrated to Next.js hubs with sub-second LCP scores, nested JSON-LD financial service schemas, and a 50-article technical authority library.',
    results: [
      { label: 'High-Intent Monthly Visitors', value: '420,000+' },
      { label: 'Top 3 Keyword Rankings', value: '1,420+' },
      { label: 'Core Web Vitals Pass Rate', value: '100%' },
      { label: 'Organic Inbound Leads', value: '+315%' },
    ],
    coverStyle: 'dark-emerald',
    featured: true,
    order: 3,
  },
  {
    slug: 'nexus-cloud-signature-marketing',
    title: 'Unlocking $1.8M Pipeline via Centralized Employee Email Signature Automation',
    clientName: 'Nexus Cloud Infrastructure',
    year: '2026',
    category: 'Digital Marketing',
    summary: 'Turned 450+ team email signatures into high-performing dynamic ad spaces generating measurable pipeline.',
    challenge: 'Nexus had 450 enterprise employees sending 120,000 outgoing emails monthly with inconsistent, unbranded signatures that generated zero pipeline value.',
    solution: 'Implemented automated dynamic signature banners promoting relevant webinars, product demos, and case studies targeted by customer lifecycle stage.',
    results: [
      { label: 'Direct Pipeline Generated', value: '$1.8M' },
      { label: 'Signature CTR', value: '4.8%' },
      { label: 'Demo Bookings Logged', value: '620+' },
      { label: 'Brand Consistency Score', value: '100%' },
    ],
    coverStyle: 'dark-cyan',
    featured: true,
    order: 4,
  },
];

const INITIAL_BLOG_POSTS = [
  {
    slug: 'google-ai-overviews-seo-playbook',
    title: 'The 2026 Playbook for Dominating Google AI Overviews & Perplexity Citations',
    excerpt: 'Traditional keyword ranking is evolving. Learn how to engineer your content architecture for LLM citations, entity authority, and top-of-SERP generative summaries.',
    content: `## The Shifting Landscape of Organic Discovery\n\nSearch engine optimization has crossed an inflection point. With Google AI Overviews appearing on over 40% of commercial queries and platforms like Perplexity, ChatGPT Search, and Claude delivering synthesized answers directly to searchers, winning in 2026 requires optimizing for **machine comprehension and entity citation**.\n\n### The 4-Step Generative Engine Optimization Framework\n- **Step 1: Entity Clarification**: Clearly identify your core entities and how they relate to the searcher's underlying goal.\n- **Step 2: Micro-Bullet Fact Summaries**: Place a 3-bullet key takeaway card at the apex of every major H2 section.\n- **Step 3: First-Party Data Integration**: Publish original benchmark research.\n- **Step 4: Continuous Technical Crawl Health**: Ensure pages render under 500ms.`,
    category: 'SEO & Organic Growth',
    authorName: 'Alex Rivera',
    readTime: '7 min read',
    seo: {
      seoTitle: 'Google AI Overviews SEO Playbook for 2026 | KPI Kraft',
      seoDescription: 'Master Google AI Overviews, Perplexity citations, and entity-first technical SEO.',
      focusKeyword: 'google ai overviews seo playbook',
      secondaryKeywords: 'perplexity citations, generative engine optimization, entity authority',
      searchIntent: 'informational',
      twitterCard: 'summary_large_image',
      schemaType: 'Article',
    },
  },
  {
    slug: 'bento-grid-ui-conversion-rates',
    title: 'Why Bento Grid Layouts Convert 42% Better on Digital Agency Websites',
    excerpt: 'Explore the cognitive psychology and visual hierarchy behind bento grids, and why high-performing marketing agencies are abandoning sterile corporate templates.',
    content: `## The Cognitive Architecture of Bento Layouts\n\nIn website design, visual momentum dictates user action. Bento grid layouts break banner blindness by placing distinct compartments of varying sizes side-by-side, each delivering a self-contained, high-value proof anchor.`,
    category: 'UI/UX & Design',
    authorName: 'Elena Rostova',
    readTime: '5 min read',
    seo: {
      seoTitle: 'Why Bento Grid UI Layouts Convert 42% Better | KPI Kraft',
      seoDescription: 'Discover the cognitive psychology and conversion proof behind modern bento grid layouts.',
      focusKeyword: 'bento grid ui conversion rates',
      secondaryKeywords: 'bento ui design, conversion rate optimization, agency website ux',
      searchIntent: 'informational',
      twitterCard: 'summary_large_image',
      schemaType: 'Article',
    },
  },
  {
    slug: 'first-party-data-roas-meta-google',
    title: 'Scaling Paid Media with First-Party Data & Server-Side Tracking (CAPI)',
    excerpt: 'Browser cookies are dying. Here is how high-growth performance agencies use Server-Side Google Tag Manager and Meta CAPI to regain 30%+ lost conversion attribution.',
    content: `## The Silent Erosion of Paid Media Attribution\n\nBetween ad-blockers, iOS Privacy changes, and browser cookie restrictions, typical client-side tracking pixels miss between 25% and 40% of real conversion events. Relaying events server-side restores 100% signal match rates.`,
    category: 'Performance Marketing',
    authorName: 'Marcus Vance',
    readTime: '6 min read',
    seo: {
      seoTitle: 'Scaling ROAS with First-Party Data & Server-Side CAPI | KPI Kraft',
      seoDescription: 'Recover lost attribution signals and boost paid media ROAS using server-side CAPI.',
      focusKeyword: 'first party data roas server side tracking',
      secondaryKeywords: 'meta capi, server side gtm, paid media attribution',
      searchIntent: 'commercial',
      twitterCard: 'summary_large_image',
      schemaType: 'BlogPosting',
    },
  },
  {
    slug: 'technical-seo-checklist-nextjs-websites',
    title: 'The Ultimate Technical SEO Checklist for Modern Next.js 15 Web Applications',
    excerpt: 'From dynamic sitemaps and robots.txt to canonical validation and JSON-LD schema injection, ensure your Next.js application scores 100 on every SEO audit.',
    content: `## Engineering Next.js for Flawless Search Indexing\n\nGenerate sitemaps cleanly, inject structured JSON-LD schemas for Organization, FAQPage, and Article, and optimize Core Web Vitals for instant crawler indexing.`,
    category: 'Technical SEO',
    authorName: 'Alex Rivera',
    readTime: '6 min read',
    seo: {
      seoTitle: 'Next.js Technical SEO Checklist for 2026 | KPI Kraft',
      seoDescription: 'A complete technical guide to sitemaps, JSON-LD schema, and Core Web Vitals in Next.js.',
      focusKeyword: 'technical seo checklist nextjs websites',
      secondaryKeywords: 'nextjs 15 seo, json-ld schema, core web vitals',
      searchIntent: 'informational',
      twitterCard: 'summary_large_image',
      schemaType: 'Article',
    },
  },
];

const INITIAL_PRICING_PLANS = [
  {
    name: 'Growth Starter',
    monthlyPrice: 1950,
    description: 'Ideal for early-stage companies seeking rapid market traction and organic visibility.',
    badge: 'Fast Traction',
    highlighted: false,
    features: [
      'Full Technical & On-Page SEO Architecture',
      '2 High-Impact Bento Landing Pages / Quarter',
      'Google Ads & Paid Search Management ($10k Ad Spend)',
      'Bi-Weekly Strategy & KPI Velocity Calls',
      'Connected GA4 & Search Console Custom Dashboards',
      '4 Technical Editorial Authority Articles / Month',
    ],
    ctaText: 'Start Growth Engine',
    order: 1,
  },
  {
    name: 'Scale Engine',
    monthlyPrice: 3900,
    description: 'Our flagship full-funnel growth partnership engineered for high-growth tech and service leaders.',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Comprehensive Multi-Channel Growth (SEO + Paid + CRO)',
      'Continuous Multivariate A/B Testing & Micro-Funnels',
      'Omnichannel Paid Scaling (Google Ads, Meta CAPI, LinkedIn)',
      'Dedicated Senior Growth Pod (Strategist, Designer, Engineer)',
      'Weekly Performance & Pipeline Attribution Reviews',
      '8 Authority Content Pieces + AI Overview Optimization',
      'Dynamic Email Signature Marketing Automation',
      'Priority Slack Channel & 2-Hour Response SLA',
    ],
    ctaText: 'Claim Scale Engine',
    order: 2,
  },
  {
    name: 'Enterprise Dedicated',
    monthlyPrice: 7500,
    description: 'Dedicated bespoke marketing and engineering pod with custom attribution modeling.',
    badge: 'Enterprise Dominance',
    highlighted: false,
    features: [
      'Full-Stack Growth Engineering & Design Team',
      'Custom Server-Side Attribution & First-Party Data Pipeline',
      'Unlimited Landing Page & Conversion Design Sprints',
      'Enterprise Knowledge Graph & LLM Citation Dominance',
      'High-Velocity Paid Creative Testing (20+ Creatives / Month)',
      'Custom Executive Ghostwriting & Thought Leadership',
      'Quarterly On-Site Growth Sprints & Board Reporting',
      'Dedicated VP-Level Growth Lead & Guaranteed SLAs',
    ],
    ctaText: 'Schedule Enterprise Review',
    order: 3,
  },
];

const INITIAL_TESTIMONIALS = [
  {
    client: 'Wave AI Corporation',
    role: 'VP of Growth & Revenue',
    quote: 'KPI Kraft rebuilt our entire digital presence around their 4D formula. Within 90 days we captured #1 Google AI Overview citations and scaled qualified demo bookings by 308%.',
    rating: 5,
    order: 1,
  },
  {
    client: 'Kangaroo Care Hospitals',
    role: 'Chief Marketing Officer',
    quote: 'Their combination of high-craft creative design and algorithmic paid search cut our patient acquisition cost by 42% while doubling monthly appointments across 4 cities.',
    rating: 5,
    order: 2,
  },
  {
    client: 'FinFlow Treasury',
    role: 'Co-Founder & CEO',
    quote: 'Most agencies deliver generic templates. KPI Kraft engineered a programmatic SEO engine and interactive bento architecture that now drives 420,000+ high-intent visits every month.',
    rating: 5,
    order: 3,
  },
  {
    client: 'Lancer Marketplace',
    role: 'Head of Performance',
    quote: 'From server-side GA4/CAPI attribution to sub-second landing pages, their senior growth pod operates like an elite in-house engineering and media buying team.',
    rating: 5,
    order: 4,
  },
];

const INITIAL_FAQS = [
  {
    question: 'Why is digital marketing important for my business?',
    answer: 'Digital marketing allows businesses to reach and engage with a wider audience, generate leads, drive website traffic, and increase brand visibility with measurable ROI.',
    category: 'General',
    order: 1,
  },
  {
    question: "How can digital marketing help improve my website's visibility?",
    answer: 'Through comprehensive Technical SEO, Generative AI optimization, high-authority content architecture, and strategic paid acquisition across Google, Perplexity, and ChatGPT.',
    category: 'SEO',
    order: 2,
  },
  {
    question: 'How long does it take to see results from digital marketing efforts?',
    answer: 'Paid media channels generate qualified pipeline within 7–14 days. Technical SEO and AI search authority typically compound rapidly between 60 and 90 days.',
    category: 'General',
    order: 3,
  },
  {
    question: 'How do you measure the success of digital marketing campaigns?',
    answer: 'We measure verified revenue impact: Customer Acquisition Cost (CAC), Return on Ad Spend (ROAS), Qualified Pipeline Generated, and Lifetime Value (LTV).',
    category: 'Analytics',
    order: 4,
  },
  {
    question: 'How do we update website content once Strapi is connected?',
    answer: 'Editors simply sign into Strapi /admin, edit any Service, Case Study, Blog Post, Pricing Plan, Testimonial, or FAQ, and click Publish—the live website updates immediately.',
    category: 'CMS',
    order: 5,
  },
];

const INITIAL_PAGE_SEOS = [
  {
    pageKey: 'home',
    pageLabel: 'Home Page',
    seo: {
      seoTitle: 'KPI Kraft | Digital Marketing & Technical AI SEO Agency',
      seoDescription: 'Scale pipeline with technical & generative AI SEO, conversion-focused Next.js engineering, and algorithmic paid acquisition by KPI Kraft.',
      canonicalUrl: 'https://kpikraft.com',
      focusKeyword: 'digital marketing agency',
      secondaryKeywords: 'technical seo, generative ai seo, geo, cro, paid media, bengaluru',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'KPI Kraft | Design. Develop. Dominate the Digital Space.',
      ogDescription: 'Full-funnel digital marketing, technical AI SEO, and measurable revenue engineering.',
      twitterCard: 'summary_large_image',
      schemaType: 'LocalBusiness',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services',
    pageLabel: 'Services Hub (/services)',
    seo: {
      seoTitle: 'Growth Services: SEO, Paid Media & CRO',
      seoDescription: 'Five specialized practices connected into one accountable senior growth pod: Technical SEO, Digital Marketing, Brand Performance, Social, and Consulting.',
      canonicalUrl: 'https://kpikraft.com/services',
      focusKeyword: 'digital marketing services',
      secondaryKeywords: 'seo services, cro agency, paid media management, growth consulting',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'KPI Kraft Services — Five Practices, One Accountable Growth Pod',
      ogDescription: 'Explore SEO, performance media, CRO, social media, and digital consulting.',
      twitterCard: 'summary_large_image',
      schemaType: 'Service',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'case-studies',
    pageLabel: 'Case Studies Index (/case-studies)',
    seo: {
      seoTitle: 'Verified Client Case Studies & Revenue Results',
      seoDescription: 'See how KPI Kraft scales organic search traffic, lowers CAC, and captures AI Overview citations with audited pipeline and ROAS proof.',
      canonicalUrl: 'https://kpikraft.com/case-studies',
      focusKeyword: 'digital marketing case studies',
      secondaryKeywords: 'seo results, roas case studies, conversion lift proof',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'KPI Kraft Case Studies — Growth Proof, Measured End to End',
      ogDescription: 'Audited organic, paid media, and CRO results across fintech, healthcare, and SaaS.',
      twitterCard: 'summary_large_image',
      schemaType: 'WebPage',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'blog',
    pageLabel: 'Blog & Research Journal (/blog)',
    seo: {
      seoTitle: 'SEO & Growth Engineering Playbooks',
      seoDescription: 'Tactical engineering notes on Google AI Overviews, Generative Engine Optimization, server-side CAPI tracking, and Next.js technical SEO.',
      canonicalUrl: 'https://kpikraft.com/blog',
      focusKeyword: 'seo and growth engineering blog',
      secondaryKeywords: 'ai overviews playbook, technical seo notes, paid attribution',
      searchIntent: 'informational',
      h1Heading: '',
      ogTitle: 'KPI Kraft Journal — Search & Growth Engineering Notes',
      ogDescription: 'Documented frameworks and measurable experiments written by senior strategists.',
      twitterCard: 'summary_large_image',
      schemaType: 'WebPage',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'pricing',
    pageLabel: 'Pricing & Retainers (/pricing)',
    seo: {
      seoTitle: 'Transparent Growth Retainer Pricing',
      seoDescription: 'Flat monthly digital marketing and SEO retainers with dedicated senior growth pods, 30-day flexibility, and 15% quarterly savings.',
      canonicalUrl: 'https://kpikraft.com/pricing',
      focusKeyword: 'digital marketing retainer pricing',
      secondaryKeywords: 'seo agency pricing, growth pod packages, quarterly retainer',
      searchIntent: 'transactional',
      h1Heading: '',
      ogTitle: 'KPI Kraft Pricing — Predictable Retainers for Measurable Revenue',
      ogDescription: 'Compare Growth Starter, Scale Engine, and Enterprise Dedicated retainers.',
      twitterCard: 'summary_large_image',
      schemaType: 'Service',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'contact',
    pageLabel: 'Contact & Free Growth Audit (/contact)',
    seo: {
      seoTitle: 'Book Your Free 4D Growth & SEO Audit',
      seoDescription: 'Request a 48-hour video teardown of your Google AI Overview visibility, technical SEO crawl health, ad waste, and funnel conversion gaps.',
      canonicalUrl: 'https://kpikraft.com/contact',
      focusKeyword: 'free seo and growth audit',
      secondaryKeywords: 'contact kpi kraft, digital marketing audit bengaluru',
      searchIntent: 'transactional',
      h1Heading: '',
      ogTitle: 'Claim Your Free KPI & SEO Audit | KPI Kraft',
      ogDescription: 'Bespoke 48-hour growth audit by a Principal Growth Engineer.',
      twitterCard: 'summary_large_image',
      schemaType: 'LocalBusiness',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services-seo',
    pageLabel: 'Practice: SEO (/services/seo)',
    seo: {
      seoTitle: 'Technical & Generative AI SEO Practice',
      seoDescription: 'Dominate traditional search and LLM citations across Google AI Overviews, ChatGPT, and Perplexity with enterprise technical SEO.',
      canonicalUrl: 'https://kpikraft.com/services/seo',
      focusKeyword: 'technical ai seo agency',
      secondaryKeywords: 'generative engine optimization, ecommerce seo, local seo, seo audit',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'Technical & AI Search Practice | KPI Kraft',
      ogDescription: 'Built for blue links and generative AI answers alike.',
      twitterCard: 'summary_large_image',
      schemaType: 'Service',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services-digital-marketing',
    pageLabel: 'Practice: Digital Marketing (/services/digital-marketing)',
    seo: {
      seoTitle: 'Digital Marketing & CRO Practice',
      seoDescription: 'Full-funnel digital marketing connecting paid acquisition, email lifecycle flows, and high-converting bento web engineering.',
      canonicalUrl: 'https://kpikraft.com/services/digital-marketing',
      focusKeyword: 'full funnel digital marketing',
      secondaryKeywords: 'cro agency, bento web design, demand generation, b2b marketing',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'Digital Marketing Practice | KPI Kraft',
      ogDescription: 'Full-funnel demand capture, CRO experiments, and pipeline engineering.',
      twitterCard: 'summary_large_image',
      schemaType: 'Service',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services-brand-performance',
    pageLabel: 'Practice: Brand Performance (/services/brand-performance)',
    seo: {
      seoTitle: 'Brand Performance & ROAS Paid Media Practice',
      seoDescription: 'Algorithmic bidding, Meta CAPI server-side tracking, and brand authority systems built for repeatable, low-CAC revenue scaling.',
      canonicalUrl: 'https://kpikraft.com/services/brand-performance',
      focusKeyword: 'brand performance marketing',
      secondaryKeywords: 'google ads agency, meta capi, youtube ads, linkedin abm',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'Brand Performance Practice | KPI Kraft',
      ogDescription: 'Paid search, CAPI attribution, and brand conversion creative.',
      twitterCard: 'summary_large_image',
      schemaType: 'ProfessionalService',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services-social-media-marketing',
    pageLabel: 'Practice: Social Media Marketing (/services/social-media-marketing)',
    seo: {
      seoTitle: 'Social Media & Short-Form Pipeline Practice',
      seoDescription: 'Turn LinkedIn, Instagram Reels, YouTube, and executive thought leadership into measurable demand and inbound sales conversations.',
      canonicalUrl: 'https://kpikraft.com/services/social-media-marketing',
      focusKeyword: 'social media marketing agency',
      secondaryKeywords: 'linkedin marketing, instagram reels growth, youtube video seo',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'Social Media Marketing Practice | KPI Kraft',
      ogDescription: 'Editorial-grade social distribution built for pipeline attribution.',
      twitterCard: 'summary_large_image',
      schemaType: 'Service',
      noIndex: false,
      noFollow: false,
    },
  },
  {
    pageKey: 'services-consulting',
    pageLabel: 'Practice: Consulting (/services/consulting)',
    seo: {
      seoTitle: 'Digital Marketing & GA4 Attribution Consulting',
      seoDescription: 'Principal growth advisory, server-side GA4 attribution architecture, ad waste audits, and quarterly board-level roadmaps.',
      canonicalUrl: 'https://kpikraft.com/services/consulting',
      focusKeyword: 'digital marketing consulting',
      secondaryKeywords: 'ga4 consulting, attribution advisory, cmo growth strategy',
      searchIntent: 'commercial',
      h1Heading: '',
      ogTitle: 'Growth & Analytics Consulting Practice | KPI Kraft',
      ogDescription: 'Senior advisory for attribution, MarTech, and multi-market expansion.',
      twitterCard: 'summary_large_image',
      schemaType: 'ProfessionalService',
      noIndex: false,
      noFollow: false,
    },
  },
];

async function configurePublicPermissions(strapi) {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole) return;

  for (const action of PUBLIC_PERMISSIONS) {
    const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: { action, role: publicRole.id },
    });
    if (!existing) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id },
      });
    }
  }
}

async function seedCollectionIfEmpty(strapi, uid, items) {
  const existing = await strapi.documents(uid).findMany({ limit: 200 });
  if (existing && existing.length > 0) {
    // If items have slugs, seed any newly added items whose slug is not in DB yet
    if (items[0] && items[0].slug) {
      const existingSlugs = new Set(existing.map((e) => e.slug));
      let added = 0;
      for (const item of items) {
        if (!existingSlugs.has(item.slug)) {
          await strapi.documents(uid).create({
            data: item,
            status: 'published',
          });
          added++;
        }
      }
      if (added > 0) {
        strapi.log.info(`[KPI Kraft Seed] Added ${added} new published entries for ${uid}`);
      }
    }
    return;
  }

  for (const item of items) {
    await strapi.documents(uid).create({
      data: item,
      status: 'published',
    });
  }
  strapi.log.info(`[KPI Kraft Seed] Seeded ${items.length} published entries for ${uid}`);
}

async function seedSingleIfEmpty(strapi, uid, data) {
  const existing = await strapi.documents(uid).findFirst();
  if (existing) return;

  await strapi.documents(uid).create({
    data,
    status: 'published',
  });
  strapi.log.info(`[KPI Kraft Seed] Seeded published single type ${uid}`);
}

async function seedPageSeos(strapi, items) {
  const existing = await strapi.documents('api::page-seo.page-seo').findMany({
    populate: ['hero', 'sections', 'seo'],
    limit: 100,
  });
  const existingByKey = new Map((existing || []).map((entry) => [entry.pageKey, entry]));
  let added = 0;
  let updated = 0;

  for (const item of items) {
    const contentSeed = PAGE_CONTENT_SEEDS[item.pageKey] || {};
    const existingEntry = existingByKey.get(item.pageKey);

    if (!existingEntry) {
      await strapi.documents('api::page-seo.page-seo').create({
        data: {
          ...item,
          audienceNote: contentSeed.audienceNote || '',
          hero: contentSeed.hero || undefined,
          sections: Array.isArray(contentSeed.sections) ? contentSeed.sections : [],
        },
        status: 'published',
      });
      added++;
      continue;
    }

    const needsHero = !existingEntry.hero && Boolean(contentSeed.hero);
    const needsSections =
      (!Array.isArray(existingEntry.sections) || existingEntry.sections.length === 0) &&
      Array.isArray(contentSeed.sections) &&
      contentSeed.sections.length > 0;
    const needsAudienceNote = !existingEntry.audienceNote && Boolean(contentSeed.audienceNote);

    if (needsHero || needsSections || needsAudienceNote) {
      const updateData = {};
      if (needsAudienceNote) updateData.audienceNote = contentSeed.audienceNote;
      if (needsHero) updateData.hero = contentSeed.hero;
      if (needsSections) updateData.sections = contentSeed.sections;

      await strapi.documents('api::page-seo.page-seo').update({
        documentId: existingEntry.documentId,
        data: updateData,
        status: 'published',
      });
      updated++;
    }
  }

  if (added > 0 || updated > 0) {
    strapi.log.info(
      `[KPI Kraft Seed] Page Content & SEO: created ${added}, backfilled content on ${updated} existing pages`
    );
  }
}

module.exports = {
  register(/* { strapi } */) {},

  async bootstrap({ strapi }) {
    try {
      await configurePublicPermissions(strapi);
      await seedSingleIfEmpty(strapi, 'api::global-setting.global-setting', {
        agencyName: 'KPI Kraft',
        tagline: 'Stay ahead of the curve with forward-thinking digital marketing',
        contactEmail: 'info@kpikraft.com',
        contactPhone: '',
        address: '8th main, 13 th  A Cross, Judical Layout, GKVK Post Bengaluru - 560065',
        whatsappNumber: '919876543210',
        googleRating: '4.9 / 5.0',
        mediaMentions: ['FORBES', 'BLOOMBERG', 'TECHCRUNCH', 'ECONOMIC TIMES', 'AHREFS RADAR'],
        siteUrl: 'https://kpikraft.com',
        titleTemplate: '%s | KPI Kraft',
        defaultSeoDescription: 'Performance digital marketing, technical & generative AI SEO, and conversion-focused web engineering.',
        organizationSchema: {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'KPI Kraft',
          url: 'https://kpikraft.com',
          email: 'info@kpikraft.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '8th main, 13 th A Cross, Judical Layout, GKVK Post',
            addressLocality: 'Bengaluru',
            postalCode: '560065',
            addressCountry: 'IN',
          },
        },
        seo: {
          seoTitle: 'KPI Kraft | Digital Marketing & Technical AI SEO Agency',
          seoDescription: 'Performance digital marketing, technical & generative AI SEO, and conversion-focused web engineering.',
          canonicalUrl: 'https://kpikraft.com',
          focusKeyword: 'digital marketing agency',
          searchIntent: 'commercial',
          twitterCard: 'summary_large_image',
          schemaType: 'Organization',
          noIndex: false,
          noFollow: false,
        },
      });
      await seedPageSeos(strapi, INITIAL_PAGE_SEOS);
      await seedCollectionIfEmpty(strapi, 'api::service.service', INITIAL_SERVICES);
      await seedCollectionIfEmpty(strapi, 'api::case-study.case-study', INITIAL_CASE_STUDIES);
      await seedCollectionIfEmpty(strapi, 'api::blog-post.blog-post', INITIAL_BLOG_POSTS);
      await seedCollectionIfEmpty(strapi, 'api::pricing-plan.pricing-plan', INITIAL_PRICING_PLANS);
      await seedCollectionIfEmpty(strapi, 'api::testimonial.testimonial', INITIAL_TESTIMONIALS);
      await seedCollectionIfEmpty(strapi, 'api::faq-item.faq-item', INITIAL_FAQS);
    } catch (err) {
      strapi.log.error('[KPI Kraft Bootstrap Error]', err);
    }
  },
};
