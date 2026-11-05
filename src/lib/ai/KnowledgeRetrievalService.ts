import { connectToDatabase } from '@/lib/db';
import { Service, PortfolioProject, FAQ, Testimonial, SiteSettings } from '@/lib/db';

export interface RetrievedKnowledge {
  companyProfile: {
    name: string;
    tagline: string;
    email: string;
    phone: string;
    location: string;
    disciplines: string[];
  };
  services: Array<{
    title: string;
    slug: string;
    shortDescription: string;
    audience: string[];
    deliverables: string[];
    processSteps: string[];
  }>;
  portfolio: Array<{
    title: string;
    slug: string;
    contentType: string;
    excerpt: string;
    client: string;
    platformTags: string[];
    deliverables: string[];
    results: Array<{ label: string; value: string }>;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    company: string;
    quote: string;
  }>;
}

export class KnowledgeRetrievalService {
  /**
   * Retrieves relevant company knowledge directly from MongoDB.
   * If query is provided, performs indexed / topic matching.
   */
  static async getGroundingContext(userQuery?: string): Promise<RetrievedKnowledge> {
    await connectToDatabase();

    const normalizedQuery = (userQuery || '').toLowerCase();

    // 1. Fetch site settings
    const settingsDoc = (await SiteSettings.findById('global').lean()) as any;

    const companyProfile = {
      name: settingsDoc?.brandName || 'VantaFrame Creative Studio',
      tagline: settingsDoc?.tagline || 'AI-Powered Advertising. Visual Content. Creative Growth.',
      email: settingsDoc?.contactEmail || 'hello@vantaframe.studio',
      phone: settingsDoc?.phone || '+1 (555) 019-2834',
      location: settingsDoc?.locationLabel || 'Los Angeles • New York • Global',
      disciplines: [
        'AI Advertisement Production',
        'Commercial Product Advertisements',
        'Video Editing for Coaches & Consultants',
        'Real Estate Property Video Tours',
        'Architectural Home Tour Films',
        'Social Media Paid & Organic Creatives',
      ],
    };

    // 2. Fetch published services
    const serviceDocs = await Service.find({
      status: 'published',
      isDeleted: { $ne: true },
    })
      .sort({ sortOrder: 1 })
      .lean();

    const services = serviceDocs.map((s: any) => ({
      title: s.name,
      slug: s.slug,
      shortDescription: s.shortDescription,
      audience: s.audience || [],
      deliverables: (s.deliverables || []).map((d: any) => d.title),
      processSteps: (s.processSteps || []).map((p: any) => p.title),
    }));

    // 3. Fetch published portfolio projects (matched or top featured)
    let projectFilter: any = {
      status: 'published',
      isDeleted: { $ne: true },
    };

    // Keyword relevance check for portfolio
    if (normalizedQuery.includes('coach') || normalizedQuery.includes('consultant')) {
      projectFilter.contentType = 'coach_edit';
    } else if (normalizedQuery.includes('real estate') || normalizedQuery.includes('tour') || normalizedQuery.includes('property')) {
      projectFilter.contentType = 'real_estate_tour';
    } else if (normalizedQuery.includes('product') || normalizedQuery.includes('ecommerce')) {
      projectFilter.contentType = 'product_ad';
    } else if (normalizedQuery.includes('ai') || normalizedQuery.includes('commercial')) {
      projectFilter.contentType = 'ai_ad';
    } else if (normalizedQuery.includes('social') || normalizedQuery.includes('creative') || normalizedQuery.includes('carousel')) {
      projectFilter.contentType = 'social_creative';
    }

    let projectDocs = await PortfolioProject.find(projectFilter)
      .sort({ isFeatured: -1, publishedAt: -1 })
      .limit(6)
      .lean();

    // Fallback if specific filter yielded zero results
    if (projectDocs.length === 0) {
      projectDocs = await PortfolioProject.find({
        status: 'published',
        isDeleted: { $ne: true },
      })
        .sort({ isFeatured: -1, publishedAt: -1 })
        .limit(6)
        .lean();
    }

    const portfolio = projectDocs.map((p: any) => ({
      title: p.title,
      slug: p.slug,
      contentType: p.contentType,
      excerpt: p.excerpt || '',
      client: p.clientDisplayName || 'Confidential Client',
      platformTags: p.platformTags || [],
      deliverables: p.deliverables || [],
      results: (p.results || []).map((r: any) => ({ label: r.label, value: r.value })),
    }));

    // 4. Fetch FAQs
    const faqDocs = await FAQ.find({ status: 'published' })
      .sort({ sortOrder: 1 })
      .limit(8)
      .lean();

    const faqs = faqDocs.map((f: any) => ({
      question: f.question,
      answer: f.answer,
    }));

    // 5. Fetch published Testimonials
    const testDocs = await Testimonial.find({ status: 'published', consentConfirmed: true })
      .sort({ sortOrder: 1 })
      .limit(3)
      .lean();

    const testimonials = testDocs.map((t: any) => ({
      name: t.name,
      role: t.role || '',
      company: t.company || '',
      quote: t.quote,
    }));

    return {
      companyProfile,
      services,
      portfolio,
      faqs,
      testimonials,
    };
  }
}

