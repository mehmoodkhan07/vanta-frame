import mongoose from 'mongoose';
import {
  connectToDatabase,
  Service,
  PortfolioProject,
  PortfolioCategory,
  Industry,
  Testimonial,
  FAQ,
  SiteSettings,
  MediaAsset,
} from '@/lib/db';

export interface PublicMediaAssetDTO {
  id: string;
  secureUrl: string;
  resourceType: 'image' | 'video' | 'raw';
  format: string;
  width?: number | null;
  height?: number | null;
  durationSeconds?: number | null;
  posterUrl?: string | null;
  altText: string;
}

export interface PublicPortfolioProjectDTO {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  description: string;
  contentType: string;
  categoryNames: string[];
  industryNames: string[];
  serviceNames: string[];
  mediaItems: Array<{
    asset: PublicMediaAssetDTO | null;
    role: string;
    label?: string | null;
    aspectRatio: string;
    sortOrder: number;
  }>;
  posterMedia: PublicMediaAssetDTO | null;
  platformTags: string[];
  deliverables: string[];
  clientDisplayName?: string | null;
  results: Array<{ label: string; value: string; evidenceNote?: string }>;
  isFeatured: boolean;
  publishedAt: string | null;
  seo?: {
    title?: string;
    description?: string;
  };
}

export interface PublicServiceDTO {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  audience: string[];
  deliverables: Array<{ title: string; description: string; sortOrder: number }>;
  processSteps: Array<{ title: string; description: string; sortOrder: number }>;
  coverMedia: PublicMediaAssetDTO | null;
  iconKey?: string | null;
  sortOrder: number;
  seo?: {
    title?: string;
    description?: string;
  };
}

export interface PublicTestimonialDTO {
  id: string;
  name: string;
  role?: string | null;
  company?: string | null;
  quote: string;
  avatarMedia: PublicMediaAssetDTO | null;
}

export interface PublicFAQDTO {
  id: string;
  question: string;
  answer: string;
  scope: string;
  sortOrder: number;
}

export interface PublicSiteSettingsDTO {
  brandName: string;
  tagline: string;
  contactEmail: string;
  phone?: string | null;
  locationLabel?: string | null;
  socialLinks: Array<{ platform: string; url: string; isVisible: boolean }>;
  homepage: {
    heroTitle: string;
    heroSubtitle: string;
  };
  defaultSeo: {
    title: string;
    description: string;
  };
}

function mapMediaAsset(doc: any): PublicMediaAssetDTO | null {
  if (!doc) return null;
  return {
    id: doc._id?.toString() || '',
    secureUrl: doc.secureUrl || '',
    resourceType: doc.resourceType || 'image',
    format: doc.format || '',
    width: doc.width ?? null,
    height: doc.height ?? null,
    durationSeconds: doc.durationSeconds ?? null,
    posterUrl: doc.posterUrl ?? null,
    altText: doc.altText || '',
  };
}

export async function getPublicProjects(options?: {
  contentType?: string;
  categorySlug?: string;
  featuredOnly?: boolean;
  limit?: number;
}): Promise<PublicPortfolioProjectDTO[]> {
  await connectToDatabase();
  const now = new Date();

  const query: any = {
    status: 'published',
    publishedAt: { $lte: now },
    isDeleted: { $ne: true },
  };

  if (options?.featuredOnly) {
    query.isFeatured = true;
  }

  if (options?.contentType && options.contentType !== 'all') {
    query.contentType = options.contentType;
  }

  if (options?.categorySlug && options.categorySlug !== 'all') {
    const cat = await PortfolioCategory.findOne({ slug: options.categorySlug });
    if (cat) {
      query.categoryIds = cat._id;
    }
  }

  const projects = await PortfolioProject.find(query)
    .sort({ isFeatured: -1, publishedAt: -1 })
    .limit(options?.limit || 50)
    .populate('categoryIds', 'name slug')
    .populate('industryIds', 'name slug')
    .populate('serviceIds', 'name slug')
    .populate('posterMediaId')
    .populate('mediaItems.mediaAssetId')
    .lean();

  return projects.map((p: any) => ({
    id: p._id.toString(),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    description: p.description || '',
    contentType: p.contentType,
    categoryNames: (p.categoryIds || []).map((c: any) => c.name),
    industryNames: (p.industryIds || []).map((i: any) => i.name),
    serviceNames: (p.serviceIds || []).map((s: any) => s.name),
    mediaItems: (p.mediaItems || []).map((m: any) => ({
      asset: mapMediaAsset(m.mediaAssetId),
      role: m.role,
      label: m.label,
      aspectRatio: m.aspectRatio,
      sortOrder: m.sortOrder,
    })),
    posterMedia: mapMediaAsset(p.posterMediaId),
    platformTags: p.platformTags || [],
    deliverables: p.deliverables || [],
    clientDisplayName: p.isClientApproved ? p.clientDisplayName : null,
    results: p.isClientApproved ? p.results || [] : [],
    isFeatured: p.isFeatured,
    publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
    seo: p.seo,
  }));
}

export async function getPublicProjectBySlug(slug: string): Promise<PublicPortfolioProjectDTO | null> {
  await connectToDatabase();
  const now = new Date();

  const p: any = await PortfolioProject.findOne({
    slug,
    status: 'published',
    publishedAt: { $lte: now },
    isDeleted: { $ne: true },
  })
    .populate('categoryIds', 'name slug')
    .populate('industryIds', 'name slug')
    .populate('serviceIds', 'name slug')
    .populate('posterMediaId')
    .populate('mediaItems.mediaAssetId')
    .lean();

  if (!p) return null;

  return {
    id: p._id.toString(),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    description: p.description || '',
    contentType: p.contentType,
    categoryNames: (p.categoryIds || []).map((c: any) => c.name),
    industryNames: (p.industryIds || []).map((i: any) => i.name),
    serviceNames: (p.serviceIds || []).map((s: any) => s.name),
    mediaItems: (p.mediaItems || []).map((m: any) => ({
      asset: mapMediaAsset(m.mediaAssetId),
      role: m.role,
      label: m.label,
      aspectRatio: m.aspectRatio,
      sortOrder: m.sortOrder,
    })),
    posterMedia: mapMediaAsset(p.posterMediaId),
    platformTags: p.platformTags || [],
    deliverables: p.deliverables || [],
    clientDisplayName: p.isClientApproved ? p.clientDisplayName : null,
    results: p.isClientApproved ? p.results || [] : [],
    isFeatured: p.isFeatured,
    publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
    seo: p.seo,
  };
}

export async function getPublicServices(): Promise<PublicServiceDTO[]> {
  await connectToDatabase();

  const services = await Service.find({
    status: 'published',
    isDeleted: { $ne: true },
  })
    .sort({ sortOrder: 1, createdAt: 1 })
    .populate('coverMediaId')
    .lean();

  return services.map((s: any) => ({
    id: s._id.toString(),
    name: s.name,
    slug: s.slug,
    shortDescription: s.shortDescription,
    description: s.description || '',
    audience: s.audience || [],
    deliverables: s.deliverables || [],
    processSteps: s.processSteps || [],
    coverMedia: mapMediaAsset(s.coverMediaId),
    iconKey: s.iconKey,
    sortOrder: s.sortOrder,
    seo: s.seo,
  }));
}

export async function getPublicServiceBySlug(slug: string): Promise<PublicServiceDTO | null> {
  await connectToDatabase();

  const s: any = await Service.findOne({
    slug,
    status: 'published',
    isDeleted: { $ne: true },
  })
    .populate('coverMediaId')
    .lean();

  if (!s) return null;

  return {
    id: s._id.toString(),
    name: s.name,
    slug: s.slug,
    shortDescription: s.shortDescription,
    description: s.description || '',
    audience: s.audience || [],
    deliverables: s.deliverables || [],
    processSteps: s.processSteps || [],
    coverMedia: mapMediaAsset(s.coverMediaId),
    iconKey: s.iconKey,
    sortOrder: s.sortOrder,
    seo: s.seo,
  };
}

export async function getPublicTestimonials(): Promise<PublicTestimonialDTO[]> {
  await connectToDatabase();

  const testimonials = await Testimonial.find({
    status: 'published',
    consentConfirmed: true,
  })
    .sort({ sortOrder: 1, createdAt: -1 })
    .populate('avatarMediaId')
    .lean();

  return testimonials.map((t: any) => ({
    id: t._id.toString(),
    name: t.name,
    role: t.role,
    company: t.company,
    quote: t.quote,
    avatarMedia: mapMediaAsset(t.avatarMediaId),
  }));
}

export async function getPublicFAQs(scope: 'global' | 'service' = 'global', serviceId?: string): Promise<PublicFAQDTO[]> {
  await connectToDatabase();

  const query: any = {
    status: 'published',
    scope,
  };
  if (serviceId) {
    query.serviceId = new mongoose.Types.ObjectId(serviceId);
  }

  const faqs = await FAQ.find(query).sort({ sortOrder: 1, createdAt: 1 }).lean();

  return faqs.map((f: any) => ({
    id: f._id.toString(),
    question: f.question,
    answer: f.answer,
    scope: f.scope,
    sortOrder: f.sortOrder,
  }));
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettingsDTO> {
  await connectToDatabase();

  let settings: any = await SiteSettings.findById('global').lean();

  if (!settings) {
    settings = {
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
      },
      defaultSeo: {
        title: 'VantaFrame Creative Studio — AI Advertising & Video Production Agency',
        description:
          'VantaFrame is an elite creative studio producing cutting-edge AI advertisements, cinematic commercial videos, real estate tours, and viral social content.',
      },
    };
  }

  return {
    brandName: settings.brandName || 'VantaFrame Creative Studio',
    tagline: settings.tagline || 'AI-Powered Advertising. Visual Content. Creative Growth.',
    contactEmail: settings.contactEmail || 'hello@vantaframe.studio',
    phone: settings.phone,
    locationLabel: settings.locationLabel,
    socialLinks: (settings.socialLinks || []).filter((s: any) => s.isVisible),
    homepage: settings.homepage || {
      heroTitle: 'High-Impact Visuals & AI Ads That Drive Explosive Brand Growth',
      heroSubtitle:
        'We craft cinematic commercials, hyper-converting AI advertisements, authority-building creator video edits, and luxury real estate property tours.',
    },
    defaultSeo: settings.defaultSeo || {
      title: 'VantaFrame Creative Studio',
      description: 'Creative Agency',
    },
  };
}
