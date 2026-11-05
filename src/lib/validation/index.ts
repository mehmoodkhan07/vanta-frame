import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().max(100).optional().or(z.literal('')),
  serviceInterest: z.string().min(1, 'Please select a service interest'),
  projectType: z.string().max(100).optional().or(z.literal('')),
  budgetRange: z.string().optional().or(z.literal('')),
  timeline: z.string().optional().or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
  consent: z.boolean().refine((val) => val === true, 'You must accept the terms to continue'),
  honeypot: z.string().optional(), // spam prevention
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().min(3, 'Username or email is required'),
  password: z.string().min(4, 'Password is required'),
});

export const mfaVerifySchema = z.object({
  code: z.string().length(6, 'TOTP code must be 6 digits'),
});

export const projectSchema = z.object({
  title: z.string().min(2).max(120),
  slug: z.string().min(2).max(120),
  excerpt: z.string().min(10).max(240),
  description: z.string().default(''),
  contentType: z.enum([
    'ai_ad',
    'product_ad',
    'coach_edit',
    'consultant_edit',
    'real_estate_tour',
    'social_creative',
    'general_video',
    'other',
  ]),
  categoryIds: z.array(z.string()).default([]),
  industryIds: z.array(z.string()).default([]),
  serviceIds: z.array(z.string()).default([]),
  mediaItems: z
    .array(
      z.object({
        mediaAssetId: z.string(),
        role: z.enum(['hero', 'gallery', 'before', 'after', 'thumbnail']).default('hero'),
        label: z.string().nullable().optional(),
        aspectRatio: z.enum(['9:16', '1:1', '4:5', '16:9', 'other']).default('16:9'),
        sortOrder: z.number().default(0),
      })
    )
    .default([]),
  posterMediaId: z.string().nullable().optional(),
  platformTags: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  clientDisplayName: z.string().nullable().optional(),
  isClientApproved: z.boolean().default(false),
  results: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
        evidenceNote: z.string().optional(),
      })
    )
    .default([]),
  isFeatured: z.boolean().default(false),
  status: z.enum(['draft', 'scheduled', 'published', 'archived']).default('draft'),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      ogMediaId: z.string().nullable().optional(),
    })
    .default({}),
});

export const serviceSchema = z.object({
  name: z.string().min(2).max(90),
  slug: z.string().min(2).max(90),
  shortDescription: z.string().min(10).max(220),
  description: z.string().default(''),
  audience: z.array(z.string()).default([]),
  deliverables: z
    .array(
      z.object({
        title: z.string(),
        description: z.string().default(''),
        sortOrder: z.number().default(0),
      })
    )
    .default([]),
  processSteps: z
    .array(
      z.object({
        title: z.string(),
        description: z.string().default(''),
        sortOrder: z.number().default(0),
      })
    )
    .default([]),
  iconKey: z.string().nullable().optional(),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
  sortOrder: z.number().default(0),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
    })
    .default({}),
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().nullable().optional(),
  company: z.string().nullable().optional(),
  quote: z.string().min(10),
  consentConfirmed: z.boolean().default(true),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  sortOrder: z.number().default(0),
});
