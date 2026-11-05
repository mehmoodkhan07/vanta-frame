import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();

import mongoose from 'mongoose';
import {
  connectToDatabase,
  User,
  PortfolioCategory,
  Industry,
  Service,
  PortfolioProject,
  MediaAsset,
  Testimonial,
  FAQ,
  SiteSettings,
} from '../src/lib/db';
import { hashPassword } from '../src/lib/auth';

async function seed() {
  console.log('--- VANTAFRAME CREATIVE STUDIO SEED SCRIPT ---');
  await connectToDatabase();

  // 1. Seed Initial Admin User
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL;
  const adminPassword = process.env.INITIAL_ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error('INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD must be defined in .env.local');
  }
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await hashPassword(adminPassword);
    await User.create({
      name: process.env.INITIAL_ADMIN_NAME || 'VantaFrame Studio Director',
      email: adminEmail,
      passwordHash,
      role: 'owner',
      twoFactorEnabled: false,
      status: 'active',
    });
    console.log(`✓ Created initial owner account: ${adminEmail}`);
  } else {
    // Sync password hash in database
    existingAdmin.passwordHash = await hashPassword(adminPassword);
    existingAdmin.status = 'active';
    await existingAdmin.save();
    console.log(`✓ Synchronized owner account credentials for: ${adminEmail}`);
  }

  // 2. Seed Portfolio Categories
  const categoriesData = [
    { name: 'AI Advertisements', slug: 'ai-ads', key: 'ai_ad', sortOrder: 1 },
    { name: 'Product Commercials', slug: 'product-ads', key: 'product_ad', sortOrder: 2 },
    { name: 'Coach & Consultant Content', slug: 'coach-edits', key: 'coach_edit', sortOrder: 3 },
    { name: 'Real Estate & Home Tours', slug: 'real-estate', key: 'real_estate_tour', sortOrder: 4 },
    { name: 'Social Media Creatives', slug: 'social-creatives', key: 'social_creative', sortOrder: 5 },
    { name: 'Video Editing & Repurposing', slug: 'general-video', key: 'general_video', sortOrder: 6 },
  ];

  const catMap: Record<string, any> = {};
  for (const c of categoriesData) {
    let cat = await PortfolioCategory.findOne({ key: c.key });
    if (!cat) {
      cat = await PortfolioCategory.create(c);
    }
    catMap[c.key] = cat._id;
  }
  console.log('✓ Verified portfolio categories');

  // 3. Seed Industries
  const industriesData = [
    { name: 'E-Commerce & DTC', slug: 'ecommerce', sortOrder: 1 },
    { name: 'Luxury Real Estate', slug: 'luxury-real-estate', sortOrder: 2 },
    { name: 'Executive Coaching & Consulting', slug: 'consulting', sortOrder: 3 },
    { name: 'Fitness & Wellness', slug: 'fitness', sortOrder: 4 },
    { name: 'SaaS & Technology', slug: 'saas', sortOrder: 5 },
  ];

  const indMap: Record<string, any> = {};
  for (const ind of industriesData) {
    let industry = await Industry.findOne({ slug: ind.slug });
    if (!industry) {
      industry = await Industry.create(ind);
    }
    indMap[ind.slug] = industry._id;
  }
  console.log('✓ Verified industries taxonomy');

  // 4. Seed Services
  const servicesData: Array<{
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    audience: string[];
    deliverables: Array<{ title: string; description: string; sortOrder: number }>;
    processSteps: Array<{ title: string; description: string; sortOrder: number }>;
    sortOrder: number;
    status: 'draft' | 'published' | 'archived';
    iconKey: string;
  }> = [
    {
      name: 'AI-Powered Ad Creative',
      slug: 'ai-advertising',
      shortDescription:
        'Hyper-converting, photorealistic AI video commercials and multi-variant creative assets engineered to slash customer acquisition costs.',
      description:
        'We blend generative AI storytelling with high-end post-production VFX. Generate hundreds of creative ad variations, rapid test angles, and produce commercials previously requiring million-dollar film sets.',
      audience: ['DTC Brands', 'App Founders', 'Performance Marketing Agencies', 'E-Commerce Brands'],
      deliverables: [
        { title: 'Generative Storyboards & Concepts', description: 'Scripting and visual storyboarding driven by audience data.', sortOrder: 1 },
        { title: 'AI Scene Synthesis & Model Generation', description: 'Hyper-realistic video generation without traditional studio overhead.', sortOrder: 2 },
        { title: 'High-End Color & Sound Design', description: 'Cinema-grade grade matching, sound effects, and voice dubs.', sortOrder: 3 },
        { title: 'Multi-Variant Ad Iterations (9:16, 16:9, 1:1)', description: 'Batch delivered for Meta, TikTok, and YouTube Ads.', sortOrder: 4 },
      ],
      processSteps: [
        { title: 'Creative Hook Strategy', description: 'Analyze winning competitor hooks and define positioning.', sortOrder: 1 },
        { title: 'AI Visual Generation', description: 'Generate high-fidelity assets using proprietary prompt pipelines.', sortOrder: 2 },
        { title: 'Post-Production Polish', description: 'Motion graphics, typography, audio mastering, and color treatment.', sortOrder: 3 },
        { title: 'Performance Testing & Iteration', description: 'Review conversion metrics and deploy targeted creative variants.', sortOrder: 4 },
      ],
      sortOrder: 1,
      status: 'published',
      iconKey: 'Sparkles',
    },
    {
      name: 'Product Ads & Commercial Videos',
      slug: 'product-ads',
      shortDescription:
        'Sleek, product-focused commercial videos that highlight industrial design, tactile features, and irresistible brand value.',
      description:
        'Showcase physical and digital goods with high-contrast macro camera motion, crisp typography, and 3D product integration that captivates consumers.',
      audience: ['Consumer Electronics', 'Apparel & Fashion', 'Beauty & Cosmetics', 'CPG Brands'],
      deliverables: [
        { title: 'Hero Launch Commercials', description: 'Flagship commercial videos for web, launch events, and top-of-funnel ads.', sortOrder: 1 },
        { title: 'Feature Explainer & Macro Cuts', description: 'Crisp breakdown of materials, ergonomics, and technology.', sortOrder: 2 },
        { title: 'Short-Form Paid Social Variations', description: 'Hook-first edits designed specifically for TikTok and Reels.', sortOrder: 3 },
      ],
      processSteps: [
        { title: 'Product Storytelling', description: 'Deconstruct key consumer benefits and product psychology.', sortOrder: 1 },
        { title: 'Cinematic Visual Capture', description: 'Macro lighting, dynamic 3D elements, and smooth camera choreography.', sortOrder: 2 },
        { title: 'Sound Design & Mastering', description: 'Impactful auditory branding and rhythmic beat cuts.', sortOrder: 3 },
      ],
      sortOrder: 2,
      status: 'published',
      iconKey: 'Video',
    },
    {
      name: 'Video Editing for Coaches & Consultants',
      slug: 'coach-consultant-editing',
      shortDescription:
        'Transform podcasts and talking-head recordings into authority-commanding short-form reels and premium keynote edits.',
      description:
        'Establish undeniable domain authority. We extract the most impactful moments from your raw recordings, adding clean kinetic typography, tasteful B-roll, and branded color palettes.',
      audience: ['Executive Coaches', 'B2B Consultants', 'Speakers', 'Thought Leaders'],
      deliverables: [
        { title: 'Viral Micro-Content Clips', description: 'Repurposed vertical videos with dynamic subtitles and audio polish.', sortOrder: 1 },
        { title: 'Full Long-Form YouTube/Podcast Edits', description: 'Seamless cuts, multicam sync, and professional master sound.', sortOrder: 2 },
        { title: 'Branded Graphics & Thumbnails', description: 'Consistent visual branding across Instagram, LinkedIn, and YouTube.', sortOrder: 3 },
      ],
      processSteps: [
        { title: 'Content Ingestion & Hook Hunting', description: 'Identify high-retention moments and viral insights.', sortOrder: 1 },
        { title: 'Kinetic Subtitles & Sound FX', description: 'Professional subtitle styling and sound cues that retain attention.', sortOrder: 2 },
        { title: 'Cross-Platform Batch Delivery', description: 'Optimized formats ready for immediate scheduled publishing.', sortOrder: 3 },
      ],
      sortOrder: 3,
      status: 'published',
      iconKey: 'UserCheck',
    },
    {
      name: 'Real Estate & Home Tour Videos',
      slug: 'real-estate-video',
      shortDescription:
        'Cinematic architectural walkthroughs and drone property tours that elevate listings and captivate high-net-worth buyers.',
      description:
        'Luxury architectural storytelling. We craft sweeping drone sequences, interior transitions, ambient lighting grades, and agent spotlight edits.',
      audience: ['Luxury Real Estate Brokerages', 'Property Developers', 'Architects', 'Interior Designers'],
      deliverables: [
        { title: 'Cinematic Property Feature Films', description: '2 to 3 minute showcase films with bespoke musical scores.', sortOrder: 1 },
        { title: 'Vertical Social Tour Reels', description: 'Snappy room-by-room walkthroughs optimized for mobile discovery.', sortOrder: 2 },
        { title: 'Twilight & Drone Enhancements', description: 'Sky replacement, color correction, and aerial typography callouts.', sortOrder: 3 },
      ],
      processSteps: [
        { title: 'Architectural Flow Mapping', description: 'Sequence rooms to highlight natural light and grand vistas.', sortOrder: 1 },
        { title: 'Color Grading & Atmosphere', description: 'Warm luxury grades and atmospheric sound design.', sortOrder: 2 },
        { title: 'Agent Branding Integration', description: 'Elegant contact slides and custom typography.', sortOrder: 3 },
      ],
      sortOrder: 4,
      status: 'published',
      iconKey: 'Home',
    },
    {
      name: 'Social Media Posts & Ad Creatives',
      slug: 'social-media-creatives',
      shortDescription:
        'High-converting static banners, carousel breakdowns, and multi-platform graphic assets designed for aggressive ROAS.',
      description:
        'Stop the scroll. We design cohesive visual identities, carousel infographics, seasonal ad campaigns, and platform-specific banners that drive high click-through rates.',
      audience: ['E-Commerce Brands', 'Growth Agencies', 'B2B Tech', 'Course Creators'],
      deliverables: [
        { title: 'High-Converting Ad Creatives', description: 'Static single-image ads built for Meta Ads and Display networks.', sortOrder: 1 },
        { title: 'Educational Carousels', description: 'Slide-based storytelling that drives viral saves and shares.', sortOrder: 2 },
        { title: 'Story & Banner Assets', description: 'Daily branding content formatted across all digital touchpoints.', sortOrder: 3 },
      ],
      processSteps: [
        { title: 'Offer & Angle Strategy', description: 'Craft compelling typography and visual hierarchy.', sortOrder: 1 },
        { title: 'Design & Visual Polish', description: 'Modern layout, custom illustration, and crisp photocompositing.', sortOrder: 2 },
      ],
      sortOrder: 5,
      status: 'published',
      iconKey: 'Layers',
    },
    {
      name: 'Video Editing & Content Repurposing',
      slug: 'general-video-editing',
      shortDescription:
        'Comprehensive post-production: YouTube editing, corporate brand films, event highlights, and multi-format exports.',
      description:
        'Your dedicated creative post-production department. From fast-turnaround social edits to high-end company documentaries and keynote reels.',
      audience: ['Enterprises', 'Startups', 'Media Companies', 'Event Producers'],
      deliverables: [
        { title: 'Full-Service Video Editing', description: 'Pacing, pacing rhythms, narrative flow, and sound enhancement.', sortOrder: 1 },
        { title: 'Custom Motion Graphics', description: '2D/3D title sequences, lower thirds, and animated logos.', sortOrder: 2 },
      ],
      processSteps: [
        { title: 'Rough Cut Assembly', description: 'Timeline construction focusing on pacing and story arc.', sortOrder: 1 },
        { title: 'Master Finishing', description: 'Sound mix, audio sweetening, and multi-platform compression.', sortOrder: 2 },
      ],
      sortOrder: 6,
      status: 'published',
      iconKey: 'Film',
    },
  ];

  const serviceMap: Record<string, any> = {};
  for (const s of servicesData) {
    let service = await Service.findOne({ slug: s.slug });
    if (!service) {
      service = await Service.create(s);
    }
    serviceMap[s.slug] = service._id;
  }
  console.log('✓ Verified services catalog');

  // 5. Seed Media Assets
  const sampleMedia: Array<{
    providerAssetId: string;
    publicId: string;
    secureUrl: string;
    resourceType: 'image' | 'video' | 'raw';
    format: string;
    bytes: number;
    width: number;
    height: number;
    altText: string;
  }> = [
    {
      providerAssetId: 'asset_ai_chronos_01',
      publicId: 'vantaframe/ai_chronos',
      secureUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 420000,
      width: 1600,
      height: 900,
      altText: 'AI Futuristic Brand Commercial Scene',
    },
    {
      providerAssetId: 'asset_realestate_belair_01',
      publicId: 'vantaframe/re_belair',
      secureUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 580000,
      width: 1600,
      height: 1067,
      altText: 'Bel Air Modern Architectural Villa Tour',
    },
    {
      providerAssetId: 'asset_product_lumina_01',
      publicId: 'vantaframe/prod_lumina',
      secureUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 390000,
      width: 1600,
      height: 1067,
      altText: 'Lumina High-Fidelity Audio Commercial',
    },
    {
      providerAssetId: 'asset_coach_marcus_01',
      publicId: 'vantaframe/coach_marcus',
      secureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 310000,
      width: 1200,
      height: 1200,
      altText: 'Authority Series Podcast Repurposed Clip',
    },
    {
      providerAssetId: 'asset_social_zenith_01',
      publicId: 'vantaframe/social_zenith',
      secureUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 490000,
      width: 1200,
      height: 1200,
      altText: 'Zenith Performance Static Ad Creative',
    },
    {
      providerAssetId: 'asset_home_aspen_01',
      publicId: 'vantaframe/home_aspen',
      secureUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
      resourceType: 'image',
      format: 'jpg',
      bytes: 520000,
      width: 1600,
      height: 1067,
      altText: 'Aspen Mountain Residence Home Tour Walkthrough',
    },
  ];

  const mediaMap: Record<string, any> = {};
  for (const m of sampleMedia) {
    let asset = await MediaAsset.findOne({ providerAssetId: m.providerAssetId });
    if (!asset) {
      asset = await MediaAsset.create({
        ...m,
        folder: 'vantaframe',
        uploadStatus: 'ready',
        status: 'active',
        uploadedAt: new Date(),
      });
    }
    mediaMap[m.providerAssetId] = asset._id;
  }
  console.log('✓ Verified media library assets');

  // 6. Seed Portfolio Projects
  const projectsData: any[] = [
    {
      title: 'Chronos AI — Kinetic Timepiece Spec Commercial',
      slug: 'chronos-ai-timepiece-commercial',
      excerpt: 'Cinematic AI-generated commercial blending photorealistic macro fluid simulations and titanium hardware renders.',
      description:
        'Chronos required a jaw-dropping commercial launch video highlighting their sapphire crystal timepieces. Utilizing neural rendering and generative visual effects, we synthesized zero-gravity fluid dynamics and precision horology angles that drove unprecedented social buzz.',
      contentType: 'ai_ad' as const,
      categoryIds: [catMap['ai_ad']],
      industryIds: [indMap['ecommerce']],
      serviceIds: [serviceMap['ai-advertising']],
      posterMediaId: mediaMap['asset_ai_chronos_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_ai_chronos_01'],
          role: 'hero',
          aspectRatio: '16:9',
          sortOrder: 1,
        },
      ],
      platformTags: ['Meta Ads', 'YouTube', 'TikTok'],
      deliverables: ['1x 60s Brand Film', '3x 15s Hook Variations', '9:16 Vertical Cutdowns'],
      clientDisplayName: 'Chronos Horology Group',
      isClientApproved: true,
      results: [
        { label: 'ROAS', value: '4.8x', evidenceNote: 'Meta Ads Manager 30-day verified campaign data' },
        { label: 'Creative Fatigue Reduced', value: '-65%', evidenceNote: 'Dynamic variant rotation strategy' },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-10-15'),
    },
    {
      title: 'The Bel Air Estate — Architectural Luxury Tour',
      slug: 'bel-air-estate-luxury-walkthrough',
      excerpt: 'Sweeping drone aerials and twilight interior cinematography for a $28M architectural masterpiece.',
      description:
        'A comprehensive property walkthrough video designed to engage international ultra-high-net-worth buyers. Featuring cinematic FP drone tours gliding from the infinity edge pool through the 14-foot floor-to-ceiling glass pavilions.',
      contentType: 'real_estate_tour' as const,
      categoryIds: [catMap['real_estate_tour']],
      industryIds: [indMap['luxury-real-estate']],
      serviceIds: [serviceMap['real-estate-video']],
      posterMediaId: mediaMap['asset_realestate_belair_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_realestate_belair_01'],
          role: 'hero',
          aspectRatio: '16:9',
          sortOrder: 1,
        },
      ],
      platformTags: ['Instagram Reels', 'YouTube 4K', 'Vimeo'],
      deliverables: ['1x 3-Minute Cinematic Feature', '4x Vertical Social Walkthroughs'],
      clientDisplayName: 'Westside Luxury Estates',
      isClientApproved: true,
      results: [
        { label: 'Views in First 48h', value: '420,000+', evidenceNote: 'Organic Instagram and YouTube distribution' },
        { label: 'Direct Qualified Inquiries', value: '18', evidenceNote: 'Brokerage listing CRM' },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-10-20'),
    },
    {
      title: 'Lumina Acoustics — Wireless Noise-Cancelling Commercial',
      slug: 'lumina-acoustics-product-commercial',
      excerpt: 'High-contrast studio lighting, exploded 3D component animations, and tactile sound design.',
      description:
        'Built for a flagship DTC launch. Every bass drop, metallic hinge click, and memory-foam contour was amplified through macro lighting and synchronized haptic auditory design.',
      contentType: 'product_ad' as const,
      categoryIds: [catMap['product_ad']],
      industryIds: [indMap['ecommerce']],
      serviceIds: [serviceMap['product-ads']],
      posterMediaId: mediaMap['asset_product_lumina_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_product_lumina_01'],
          role: 'hero',
          aspectRatio: '16:9',
          sortOrder: 1,
        },
      ],
      platformTags: ['TikTok Ads', 'Meta Reels', 'Product Landing Page'],
      deliverables: ['30s Main Commercial', '6x A/B Hook Cutdowns', 'High-Res Hero Stills'],
      clientDisplayName: 'Lumina Audio Labs',
      isClientApproved: true,
      results: [
        { label: 'Conversion Rate Lift', value: '+34%', evidenceNote: 'Shopify Plus A/B test on hero landing page' },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-10-25'),
    },
    {
      title: 'The Executive Velocity — Coach Marcus Authority Series',
      slug: 'marcus-vance-authority-content-series',
      excerpt: 'B2B consultant content repurposing: Transforming 6 raw podcast interviews into 45 viral authority reels.',
      description:
        'Marcus Vance needed his thought leadership to dominate LinkedIn and Instagram. We extracted the most piercing strategic insights, added bespoke minimalist typography, color corrected for executive polish, and delivered high-velocity weekly batches.',
      contentType: 'coach_edit' as const,
      categoryIds: [catMap['coach_edit'], catMap['general_video']],
      industryIds: [indMap['consulting']],
      serviceIds: [serviceMap['coach-consultant-editing']],
      posterMediaId: mediaMap['asset_coach_marcus_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_coach_marcus_01'],
          role: 'hero',
          aspectRatio: '9:16',
          sortOrder: 1,
        },
      ],
      platformTags: ['Instagram Reels', 'LinkedIn Video', 'YouTube Shorts'],
      deliverables: ['45x Authority Vertical Clips', 'Custom Motion Subtitles', 'Weekly Publishing Calendar'],
      clientDisplayName: 'Vance Advisory',
      isClientApproved: true,
      results: [
        { label: 'LinkedIn Follower Growth', value: '+220%', evidenceNote: '90-day organic campaign analysis' },
        { label: 'High-Ticket Inbound Leads', value: '31', evidenceNote: 'Direct consult calls booked' },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-10-28'),
    },
    {
      title: 'Zenith Activewear — Paid Social Ad Creatives',
      slug: 'zenith-activewear-social-ad-suite',
      excerpt: 'High-contrast graphic ad carousels and stop-motion style static creatives that increased conversion by 41%.',
      description:
        'A comprehensive 24-piece static and motion creative kit designed for Meta Advantage+ campaigns. Heavy emphasis on clear value propositions, editorial layout, and eye-catching chromatic contrast.',
      contentType: 'social_creative' as const,
      categoryIds: [catMap['social_creative']],
      industryIds: [indMap['fitness'], indMap['ecommerce']],
      serviceIds: [serviceMap['social-media-creatives']],
      posterMediaId: mediaMap['asset_social_zenith_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_social_zenith_01'],
          role: 'hero',
          aspectRatio: '1:1',
          sortOrder: 1,
        },
      ],
      platformTags: ['Meta Ads', 'Pinterest Ads'],
      deliverables: ['24x Static Ads (1:1 & 4:5)', '6x Swipe Carousels'],
      clientDisplayName: 'Zenith Performance Apparel',
      isClientApproved: true,
      results: [
        { label: 'CTR Increase', value: '+41%', evidenceNote: 'Compared to baseline static imagery' },
      ],
      isFeatured: false,
      status: 'published',
      publishedAt: new Date('2026-10-29'),
    },
    {
      title: 'Aspen Timber Modern — Architectural Home Tour',
      slug: 'aspen-timber-modern-home-tour',
      excerpt: 'Cinematic winter walkthrough showcasing natural timber beams, mountain panoramic glass, and cozy radiant fireplaces.',
      description:
        'Filmed in peak winter, this home tour video captures the warm alpine glow of this $16M retreat. Ambient sound design captures crackling fires and snow crunch, creating an unforgettable sensory immersion for prospective buyers.',
      contentType: 'real_estate_tour' as const,
      categoryIds: [catMap['real_estate_tour']],
      industryIds: [indMap['luxury-real-estate']],
      serviceIds: [serviceMap['real-estate-video']],
      posterMediaId: mediaMap['asset_home_aspen_01'],
      mediaItems: [
        {
          mediaAssetId: mediaMap['asset_home_aspen_01'],
          role: 'hero',
          aspectRatio: '16:9',
          sortOrder: 1,
        },
      ],
      platformTags: ['YouTube 4K', 'Instagram'],
      deliverables: ['Full Length 4K Tour Film', '3x Short Highlights'],
      clientDisplayName: 'Aspen Luxury Group',
      isClientApproved: true,
      results: [
        { label: 'Contract Secured', value: 'Under 14 Days', evidenceNote: 'Broker confirmed fast escrow closure' },
      ],
      isFeatured: true,
      status: 'published',
      publishedAt: new Date('2026-10-30'),
    },
  ];

  for (const p of projectsData) {
    let project = await PortfolioProject.findOne({ slug: p.slug });
    if (!project) {
      await PortfolioProject.create(p);
    }
  }
  console.log('✓ Verified portfolio projects');

  // 7. Seed Testimonials
  const testimonialsData: Array<{ name: string; role: string; company: string; quote: string; consentConfirmed: boolean; status: 'draft' | 'published' | 'archived'; sortOrder: number }> = [
    {
      name: 'Elena Rostova',
      role: 'Chief Marketing Officer',
      company: 'Chronos Horology',
      quote:
        'VantaFrame’s AI commercial capabilities delivered visual quality that our board assumed cost half a million dollars to shoot in Europe. Our ad spend efficiency doubled in weeks.',
      consentConfirmed: true,
      status: 'published',
      sortOrder: 1,
    },
    {
      name: 'Julian Sterling',
      role: 'Principal Broker',
      company: 'Sterling & Co. Luxury Real Estate',
      quote:
        'In the luxury property tier, video production makes or breaks a listing. VantaFrame produces pieces of cinematic art that regularly attract international cash buyers.',
      consentConfirmed: true,
      status: 'published',
      sortOrder: 2,
    },
    {
      name: 'Marcus Vance',
      role: 'Founder & Managing Partner',
      company: 'Vance Executive Advisory',
      quote:
        'My calendar is completely booked with qualified 5-figure advisory clients. Their ability to take raw talking-head footage and turn it into authority content is unmatched.',
      consentConfirmed: true,
      status: 'published',
      sortOrder: 3,
    },
  ];

  for (const t of testimonialsData) {
    let test = await Testimonial.findOne({ name: t.name });
    if (!test) {
      await Testimonial.create(t);
    }
  }
  console.log('✓ Verified testimonials');

  // 8. Seed Site Settings
  let settings = await SiteSettings.findById('global');
  if (!settings) {
    await SiteSettings.create({
      _id: 'global',
      brandName: 'VantaFrame Creative Studio',
      tagline: 'AI-Powered Advertising. Visual Content. Creative Growth.',
      contactEmail: 'hello@vantaframe.studio',
      phone: '+1 (555) 019-2834',
      locationLabel: 'Los Angeles • New York • Global',
      socialLinks: [
        { platform: 'Instagram', url: 'https://instagram.com', isVisible: true },
        { platform: 'YouTube', url: 'https://youtube.com', isVisible: true },
        { platform: 'TikTok', url: 'https://tiktok.com', isVisible: true },
        { platform: 'LinkedIn', url: 'https://linkedin.com', isVisible: true },
      ],
      homepage: {
        heroTitle: 'High-Impact Visuals & AI Ads That Drive Explosive Brand Growth',
        heroSubtitle:
          'We craft cinematic commercials, hyper-converting AI advertisements, authority-building creator video edits, and luxury real estate property tours.',
        featuredProjectIds: [],
        featuredServiceIds: [],
      },
      defaultSeo: {
        title: 'VantaFrame Creative Studio — AI Advertising & Video Production Agency',
        description:
          'VantaFrame is an elite creative studio producing cutting-edge AI advertisements, cinematic commercial videos, real estate tours, and viral social content.',
      },
    });
    console.log('✓ Created initial site settings');
  }

  // 9. Seed Global FAQs
  const faqsData: Array<{ question: string; answer: string; scope: 'global' | 'service'; sortOrder: number; status: 'draft' | 'published' | 'archived' }> = [
    {
      question: 'How does your AI-powered advertising production workflow function?',
      answer:
        'We combine proprietary generative AI visual workflows with cinema-grade VFX, human creative directing, and high-end audio mastering. You get the speed and limitless concepts of AI without the generic synthetic artifacts.',
      scope: 'global',
      sortOrder: 1,
      status: 'published',
    },
    {
      question: 'What is your typical project timeline from kickoff to final delivery?',
      answer:
        'Most creative projects—such as short-form creator batches or commercial ad suites—are delivered within 7 to 14 business days. High-end property tour films and comprehensive ad campaigns typically take 10 to 21 business days.',
      scope: 'global',
      sortOrder: 2,
      status: 'published',
    },
    {
      question: 'Can you work with our existing raw video footage and brand guidelines?',
      answer:
        'Yes. Many of our enterprise and consultant clients send raw podcast files, 4K camera reels, or 3D CAD assets. We integrate seamlessly with your brand book, typography, and color grading preferences.',
      scope: 'global',
      sortOrder: 3,
      status: 'published',
    },
    {
      question: 'Do you offer monthly creative retainers for continuous content scaling?',
      answer:
        'Yes. We offer dedicated monthly studio partnerships for brands and creators needing a continuous pipeline of high-converting social ads, podcast cutdowns, and campaign refreshes.',
      scope: 'global',
      sortOrder: 4,
      status: 'published',
    },
  ];

  for (const f of faqsData) {
    let faq = await FAQ.findOne({ question: f.question });
    if (!faq) {
      await FAQ.create(f);
    }
  }
  console.log('✓ Verified FAQs');

  // 10. Seed Demo Leads & Inquiries
  const { Lead, Conversation } = await import('../src/lib/db');
  const demoLeads = [
    {
      leadNumber: 'VF-2026-0001',
      name: 'Alexander Wright',
      email: 'alexander@apexventures.io',
      phone: '+1 (415) 890-2134',
      company: 'Apex Horizon Ventures',
      serviceInterest: 'AI Advertisement Production',
      projectDescription: 'Looking for a cinematic 60-second AI commercial launch for our luxury fintech brand. Need photorealistic 3D particle simulations and dynamic multilingual variants for global Meta campaigns.',
      message: 'Looking for a cinematic 60-second AI commercial launch for our luxury fintech brand. Need photorealistic 3D particle simulations and dynamic multilingual variants for global Meta campaigns.',
      budget: '$15,000 - $25,000',
      deadline: 'Within 2 weeks',
      leadScore: 95,
      leadTemperature: 'hot' as const,
      priority: 'urgent' as const,
      status: 'qualified' as const,
      scoreReasons: [
        'Identified specific service category interest (+15)',
        'Provided concrete project brief / specifications (+15)',
        'Disclosed budget parameters (+15)',
        'Stated target deadline or timeline (+10)',
        'Identified company or business entity (+10)',
        'Provided verified contact email (+15)',
        'Explicitly requested agency project quotation (+15)',
      ],
      consent: { accepted: true, acceptedAt: new Date() },
    },
    {
      leadNumber: 'VF-2026-0002',
      name: 'Samantha Vance',
      email: 'samantha@vance-estates.com',
      phone: '+1 (310) 555-0199',
      company: 'Vance International Real Estate',
      serviceInterest: 'Real Estate Video Editing & Tours',
      projectDescription: 'We represent an ultra-luxury $18.5M architectural estate in Malibu. Need a sweeping FP-drone architectural tour film and 4x vertical short-form reels for high-net-worth buyer outreach.',
      message: 'We represent an ultra-luxury $18.5M architectural estate in Malibu. Need a sweeping FP-drone architectural tour film and 4x vertical short-form reels for high-net-worth buyer outreach.',
      budget: '$8,000 - $12,000',
      deadline: 'Next month',
      leadScore: 85,
      leadTemperature: 'hot' as const,
      priority: 'high' as const,
      status: 'reviewing' as const,
      scoreReasons: [
        'Identified specific service category interest (+15)',
        'Provided concrete project brief / specifications (+15)',
        'Disclosed budget parameters (+15)',
        'Identified company or business entity (+10)',
        'Provided verified contact email (+15)',
      ],
      consent: { accepted: true, acceptedAt: new Date() },
    },
    {
      leadNumber: 'VF-2026-0003',
      name: 'David K. Hoffman',
      email: 'david@hoffmanexecutive.com',
      phone: '+1 (212) 431-9080',
      company: 'Hoffman Leadership Advisory',
      serviceInterest: 'Video Editing for Coaches & Consultants',
      projectDescription: 'I record weekly podcast episodes and high-ticket keynote speeches. Looking for a recurring monthly retainer to turn raw footage into 30 viral authority shorts for LinkedIn and Instagram.',
      message: 'I record weekly podcast episodes and high-ticket keynote speeches. Looking for a recurring monthly retainer to turn raw footage into 30 viral authority shorts for LinkedIn and Instagram.',
      budget: '$3,500 / month retainer',
      deadline: 'Immediate kickoff',
      leadScore: 90,
      leadTemperature: 'hot' as const,
      priority: 'urgent' as const,
      status: 'proposal_sent' as const,
      scoreReasons: [
        'Identified specific service category interest (+15)',
        'Provided concrete project brief / specifications (+15)',
        'Disclosed budget parameters (+15)',
        'Immediate kickoff (+10)',
        'Provided verified contact email (+15)',
      ],
      consent: { accepted: true, acceptedAt: new Date() },
    },
  ];

  for (const l of demoLeads) {
    const existing = await Lead.findOne({ email: l.email });
    if (!existing) {
      await Lead.create(l);
    }
  }
  console.log('✓ Verified demo client leads');

  // 11. Seed Demo AI Chatbot Conversation
  const demoConvo = await Conversation.findOne({ sessionId: 'vf_demo_session_01' });
  if (!demoConvo) {
    await Conversation.create({
      sessionId: 'vf_demo_session_01',
      visitorName: 'Alexander Wright',
      visitorEmail: 'alexander@apexventures.io',
      leadGenerated: true,
      status: 'completed',
      messages: [
        {
          role: 'assistant',
          content: "Hey there! 👋 Welcome to VantaFrame Creative Studio. I'm your AI creative advisor. Whether you're looking for AI advertisements, commercial product videos, creator authority edits, or luxury real estate walkthroughs, I'm here to help. What kind of visual project are you planning?",
          timestamp: new Date(Date.now() - 3600000),
        },
        {
          role: 'user',
          content: 'Can you produce cinematic AI advertisements with 3D fluid simulations for a luxury fintech brand?',
          timestamp: new Date(Date.now() - 3500000),
        },
        {
          role: 'assistant',
          content: 'Absolutely! Our AI Advertisement Production unit merges generative AI visual workflows with cinema-grade VFX, human creative direction, and studio audio mastering. For example, our Chronos AI timepiece campaign drove a 4.8x ROAS. What is your ideal timeframe and deliverables package?',
          timestamp: new Date(Date.now() - 3400000),
        },
        {
          role: 'user',
          content: "We need a 60-second hero commercial within 2 weeks. Budget is around $20k. You can reach me at alexander@apexventures.io (Alexander Wright from Apex Horizon Ventures).",
          timestamp: new Date(Date.now() - 3300000),
        },
        {
          role: 'assistant',
          content: 'Thank you Alexander! I have registered your project brief and contact details into our studio system. Our executive creative director will review your specifications and email you an initial campaign roadmap and quotation.',
          timestamp: new Date(Date.now() - 3200000),
        },
      ],
      lastMessageAt: new Date(),
    });
    console.log('✓ Verified demo AI chatbot conversations');
  }

  console.log('--- SEED COMPLETED SUCCESSFULLY ---');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed script error:', err);
  process.exit(1);
});
