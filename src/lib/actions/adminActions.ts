'use server';

import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';
import { requireAuth, logAuditEvent } from '@/lib/auth';
import {
  connectToDatabase,
  PortfolioProject,
  Service,
  Testimonial,
  FAQ,
  Lead,
  SiteSettings,
  MediaAsset,
  User,
} from '@/lib/db';
import { projectSchema, serviceSchema, testimonialSchema } from '@/lib/validation';
import { deleteCloudinaryAsset } from '@/lib/cloudinary';

// -------------------------------------------------------------
// PORTFOLIO ACTIONS
// -------------------------------------------------------------

export async function createProjectAction(formData: any) {
  const user = await requireAuth('portfolio:create');
  const val = projectSchema.safeParse(formData);
  if (!val.success) {
    return { success: false, error: 'Validation failed: ' + JSON.stringify(val.error.flatten()) };
  }

  await connectToDatabase();
  const data = val.data;

  const project = await PortfolioProject.create({
    ...data,
    categoryIds: data.categoryIds.map((id) => new mongoose.Types.ObjectId(id)),
    industryIds: data.industryIds.map((id) => new mongoose.Types.ObjectId(id)),
    serviceIds: data.serviceIds.map((id) => new mongoose.Types.ObjectId(id)),
    mediaItems: data.mediaItems.map((m) => ({
      ...m,
      mediaAssetId: new mongoose.Types.ObjectId(m.mediaAssetId),
    })),
    posterMediaId: data.posterMediaId ? new mongoose.Types.ObjectId(data.posterMediaId) : null,
    createdBy: user.id,
    updatedBy: user.id,
    publishedAt: data.status === 'published' ? new Date() : null,
  });

  await logAuditEvent({
    action: 'portfolio.create',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'PortfolioProject',
    entityId: project._id.toString(),
    metadata: { title: project.title, slug: project.slug, status: project.status },
  });

  revalidatePath('/work');
  revalidatePath('/');
  return { success: true, projectId: project._id.toString() };
}

export async function updateProjectAction(id: string, formData: any) {
  const user = await requireAuth('portfolio:update');
  const val = projectSchema.safeParse(formData);
  if (!val.success) {
    return { success: false, error: 'Validation failed' };
  }

  await connectToDatabase();
  const project = await PortfolioProject.findById(id);
  if (!project) return { success: false, error: 'Project not found' };

  const data = val.data;
  project.title = data.title;
  project.slug = data.slug;
  project.excerpt = data.excerpt;
  project.description = data.description;
  project.contentType = data.contentType;
  project.categoryIds = data.categoryIds.map((cid) => new mongoose.Types.ObjectId(cid));
  project.industryIds = data.industryIds.map((iid) => new mongoose.Types.ObjectId(iid));
  project.serviceIds = data.serviceIds.map((sid) => new mongoose.Types.ObjectId(sid));
  project.mediaItems = data.mediaItems.map((m) => ({
    ...m,
    mediaAssetId: new mongoose.Types.ObjectId(m.mediaAssetId),
  }));
  project.posterMediaId = data.posterMediaId ? new mongoose.Types.ObjectId(data.posterMediaId) : null;
  project.platformTags = data.platformTags;
  project.deliverables = data.deliverables;
  project.clientDisplayName = data.clientDisplayName;
  project.isClientApproved = data.isClientApproved;
  project.results = data.results;
  project.isFeatured = data.isFeatured;
  
  if (data.status === 'published' && project.status !== 'published') {
    project.publishedAt = new Date();
  }
  project.status = data.status;
  project.seo = {
    title: data.seo?.title || '',
    description: data.seo?.description || '',
    ogMediaId: data.seo?.ogMediaId ? new mongoose.Types.ObjectId(data.seo.ogMediaId) : null,
  };
  project.updatedBy = new mongoose.Types.ObjectId(user.id);

  await project.save();

  await logAuditEvent({
    action: 'portfolio.update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'PortfolioProject',
    entityId: project._id.toString(),
    metadata: { title: project.title, status: project.status },
  });

  revalidatePath('/work');
  revalidatePath(`/work/${project.slug}`);
  revalidatePath('/');
  return { success: true };
}

export async function deleteProjectAction(id: string) {
  const user = await requireAuth('portfolio:delete');
  await connectToDatabase();

  const project = await PortfolioProject.findById(id);
  if (!project) return { success: false, error: 'Project not found' };

  project.isDeleted = true;
  project.deletedAt = new Date();
  await project.save();

  await logAuditEvent({
    action: 'portfolio.delete',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'PortfolioProject',
    entityId: id,
    metadata: { title: project.title },
  });

  revalidatePath('/work');
  revalidatePath('/');
  return { success: true };
}

export async function toggleProjectPublishAction(id: string) {
  const user = await requireAuth('portfolio:publish');
  await connectToDatabase();

  const project = await PortfolioProject.findById(id);
  if (!project) return { success: false, error: 'Project not found' };

  const newStatus = project.status === 'published' ? 'draft' : 'published';
  project.status = newStatus;
  if (newStatus === 'published' && !project.publishedAt) {
    project.publishedAt = new Date();
  }
  project.updatedBy = new mongoose.Types.ObjectId(user.id);
  await project.save();

  await logAuditEvent({
    action: newStatus === 'published' ? 'portfolio.publish' : 'portfolio.unpublish',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'PortfolioProject',
    entityId: id,
  });

  revalidatePath('/work');
  revalidatePath('/');
  return { success: true, status: newStatus };
}

export async function toggleProjectFeaturedAction(id: string) {
  const user = await requireAuth('portfolio:update');
  await connectToDatabase();

  const project = await PortfolioProject.findById(id);
  if (!project) return { success: false, error: 'Project not found' };

  project.isFeatured = !project.isFeatured;
  project.updatedBy = new mongoose.Types.ObjectId(user.id);
  await project.save();

  revalidatePath('/work');
  revalidatePath('/');
  return { success: true, isFeatured: project.isFeatured };
}

// -------------------------------------------------------------
// SERVICES ACTIONS
// -------------------------------------------------------------

export async function createServiceAction(formData: any) {
  const user = await requireAuth('services:manage');
  const val = serviceSchema.safeParse(formData);
  if (!val.success) return { success: false, error: 'Validation failed' };

  await connectToDatabase();
  const service = await Service.create({
    ...val.data,
    createdBy: user.id,
    updatedBy: user.id,
  });

  await logAuditEvent({
    action: 'services.create',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Service',
    entityId: service._id.toString(),
    metadata: { name: service.name, slug: service.slug },
  });

  revalidatePath('/services');
  revalidatePath('/');
  return { success: true, serviceId: service._id.toString() };
}

export async function updateServiceAction(id: string, formData: any) {
  const user = await requireAuth('services:manage');
  const val = serviceSchema.safeParse(formData);
  if (!val.success) return { success: false, error: 'Validation failed' };

  await connectToDatabase();
  const service = await Service.findById(id);
  if (!service) return { success: false, error: 'Service not found' };

  Object.assign(service, val.data);
  service.updatedBy = new mongoose.Types.ObjectId(user.id);
  await service.save();

  await logAuditEvent({
    action: 'services.update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Service',
    entityId: id,
    metadata: { name: service.name },
  });

  revalidatePath('/services');
  revalidatePath(`/services/${service.slug}`);
  revalidatePath('/');
  return { success: true };
}

export async function deleteServiceAction(id: string) {
  const user = await requireAuth('services:manage');
  await connectToDatabase();

  const service = await Service.findById(id);
  if (!service) return { success: false, error: 'Service not found' };

  service.isDeleted = true;
  service.deletedAt = new Date();
  await service.save();

  await logAuditEvent({
    action: 'services.delete',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Service',
    entityId: id,
  });

  revalidatePath('/services');
  revalidatePath('/');
  return { success: true };
}

// -------------------------------------------------------------
// LEADS ACTIONS
// -------------------------------------------------------------

export async function updateLeadStatusAction(id: string, status: string) {
  const user = await requireAuth('leads:update');
  await connectToDatabase();

  const lead = await Lead.findById(id);
  if (!lead) return { success: false, error: 'Lead not found' };

  lead.status = status as any;
  lead.lastContactedAt = new Date();
  await lead.save();

  await logAuditEvent({
    action: 'leads.status_update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Lead',
    entityId: id,
    metadata: { status },
  });

  return { success: true };
}

export async function addLeadNoteAction(id: string, body: string) {
  const user = await requireAuth('leads:update');
  if (!body.trim()) return { success: false, error: 'Note cannot be empty' };

  await connectToDatabase();
  const lead = await Lead.findById(id);
  if (!lead) return { success: false, error: 'Lead not found' };

  lead.internalNotes.push({
    body,
    createdBy: new mongoose.Types.ObjectId(user.id),
    createdAt: new Date(),
  });
  await lead.save();

  await logAuditEvent({
    action: 'leads.add_note',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Lead',
    entityId: id,
  });

  return { success: true };
}

export async function deleteLeadAction(id: string) {
  const user = await requireAuth('leads:delete');
  await connectToDatabase();

  await Lead.findByIdAndDelete(id);

  await logAuditEvent({
    action: 'leads.delete',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Lead',
    entityId: id,
  });

  return { success: true };
}

export async function updateLeadAction(id: string, updateData: {
  name?: string;
  email?: string;
  phone?: string;
  serviceInterest?: string;
  budgetRange?: string;
  projectDescription?: string;
  status?: string;
}) {
  const user = await requireAuth('leads:update');
  await connectToDatabase();

  const lead = await Lead.findById(id);
  if (!lead) return { success: false, error: 'Lead not found' };

  if (updateData.name) lead.name = updateData.name;
  if (updateData.email) lead.email = updateData.email;
  if (updateData.phone !== undefined) lead.phone = updateData.phone;
  if (updateData.serviceInterest) lead.serviceInterest = updateData.serviceInterest;
  if (updateData.budgetRange) lead.budgetRange = updateData.budgetRange;
  if (updateData.projectDescription) {
    lead.projectDescription = updateData.projectDescription;
    lead.message = updateData.projectDescription;
  }
  if (updateData.status) lead.status = updateData.status as any;

  await lead.save();

  await logAuditEvent({
    action: 'leads.update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Lead',
    entityId: id,
  });

  return { success: true };
}

// -------------------------------------------------------------
// TESTIMONIAL ACTIONS
// -------------------------------------------------------------

export async function createTestimonialAction(formData: any) {
  const user = await requireAuth('testimonials:manage');
  const val = testimonialSchema.safeParse(formData);
  if (!val.success) return { success: false, error: 'Validation failed' };

  await connectToDatabase();
  const testimonial = await Testimonial.create({
    ...val.data,
    approvedBy: user.id,
  });

  await logAuditEvent({
    action: 'testimonials.create',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Testimonial',
    entityId: testimonial._id.toString(),
  });

  revalidatePath('/');
  return { success: true, testimonialId: testimonial._id.toString() };
}

export async function updateTestimonialAction(id: string, formData: any) {
  const user = await requireAuth('testimonials:manage');
  const val = testimonialSchema.safeParse(formData);
  if (!val.success) return { success: false, error: 'Validation failed' };

  await connectToDatabase();
  const testimonial = await Testimonial.findById(id);
  if (!testimonial) return { success: false, error: 'Testimonial not found' };

  Object.assign(testimonial, val.data);
  await testimonial.save();

  await logAuditEvent({
    action: 'testimonials.update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Testimonial',
    entityId: id,
  });

  revalidatePath('/');
  return { success: true };
}

export async function deleteTestimonialAction(id: string) {
  const user = await requireAuth('testimonials:manage');
  await connectToDatabase();

  await Testimonial.findByIdAndDelete(id);

  await logAuditEvent({
    action: 'testimonials.delete',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'Testimonial',
    entityId: id,
  });

  revalidatePath('/');
  return { success: true };
}

// -------------------------------------------------------------
// MEDIA ASSET ACTIONS
// -------------------------------------------------------------

export async function deleteMediaAssetAction(id: string) {
  const user = await requireAuth('media:delete');
  await connectToDatabase();

  const asset = await MediaAsset.findById(id);
  if (!asset) return { success: false, error: 'Asset not found' };

  // Check if asset is currently referenced by any project
  const inUse = await PortfolioProject.findOne({
    $or: [{ posterMediaId: asset._id }, { 'mediaItems.mediaAssetId': asset._id }],
    isDeleted: { $ne: true },
  });

  if (inUse) {
    return {
      success: false,
      error: `Asset is currently referenced by project "${inUse.title}". Remove it from the project before deleting.`,
    };
  }

  // Delete from Cloudinary if possible
  try {
    await deleteCloudinaryAsset(asset.publicId, asset.resourceType);
  } catch (e) {
    console.warn('Cloudinary delete remote warning:', e);
  }

  await MediaAsset.findByIdAndDelete(id);

  await logAuditEvent({
    action: 'media.delete',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'MediaAsset',
    entityId: id,
    metadata: { publicId: asset.publicId },
  });

  return { success: true };
}

// -------------------------------------------------------------
// CONVERSATION ACTIONS
// -------------------------------------------------------------

export async function deleteConversationAction(id: string) {
  try {
    const user = await requireAuth('leads:delete');
    await connectToDatabase();

    const { Conversation } = await import('@/lib/db');
    await Conversation.findByIdAndDelete(id);

    await logAuditEvent({
      action: 'conversations.delete',
      actorUserId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      entityType: 'Conversation',
      entityId: id,
    });

    return { success: true, error: null };
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete conversation' };
  }
}

// -------------------------------------------------------------
// SITE SETTINGS ACTIONS
// -------------------------------------------------------------

export async function updateSiteSettingsAction(settingsData: any) {
  const user = await requireAuth('settings:manage');
  await connectToDatabase();

  let settings = await SiteSettings.findById('global');
  if (!settings) {
    settings = new SiteSettings({ _id: 'global' });
  }

  if (settingsData.brandName) settings.brandName = settingsData.brandName;
  if (settingsData.tagline) settings.tagline = settingsData.tagline;
  if (settingsData.contactEmail) settings.contactEmail = settingsData.contactEmail;
  if (settingsData.phone !== undefined) settings.phone = settingsData.phone;
  if (settingsData.locationLabel !== undefined) settings.locationLabel = settingsData.locationLabel;
  if (settingsData.homepage) {
    settings.homepage = {
      ...settings.homepage,
      ...settingsData.homepage,
    };
  }

  settings.updatedBy = new mongoose.Types.ObjectId(user.id);
  await settings.save();

  await logAuditEvent({
    action: 'settings.update',
    actorUserId: user.id,
    actorEmail: user.email,
    actorRole: user.role,
    entityType: 'SiteSettings',
  });

  revalidatePath('/');
  return { success: true };
}
