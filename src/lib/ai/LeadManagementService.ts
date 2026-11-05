import { connectToDatabase } from '@/lib/db';
import { Lead, Conversation } from '@/lib/db';
import { LeadQualificationService, LeadInputData } from './LeadQualificationService';
import mongoose from 'mongoose';

export class LeadManagementService {
  /**
   * Securely saves or updates a lead generated from the AI Chatbot or contact funnel.
   * Prevents duplicates during the same session or within 24 hours for the same email.
   */
  static async captureLeadFromChat(
    leadData: LeadInputData,
    sessionId: string,
    isQuoteRequested = false
  ) {
    await connectToDatabase();

    const normalizedEmail = leadData.email.trim().toLowerCase();
    const scoring = LeadQualificationService.calculateLeadScore(leadData, isQuoteRequested);

    // Find conversation to link
    const conversation = await Conversation.findOne({ sessionId });

    // Check if a lead already exists for this session or email recently
    let existingLead = null;
    if (conversation && conversation.leadId) {
      existingLead = await Lead.findById(conversation.leadId);
    }

    if (!existingLead) {
      existingLead = await Lead.findOne({
        email: normalizedEmail,
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      });
    }

    if (existingLead) {
      // Update existing lead with newly qualified information
      existingLead.name = leadData.fullName || existingLead.name;
      if (leadData.phone) existingLead.phone = leadData.phone;
      if (leadData.companyName) existingLead.company = leadData.companyName;
      if (leadData.serviceInterest) existingLead.serviceInterest = leadData.serviceInterest;
      if (leadData.projectDescription) existingLead.projectDescription = leadData.projectDescription;
      if (leadData.budget) existingLead.budget = leadData.budget;
      if (leadData.deadline) existingLead.deadline = leadData.deadline;
      if (leadData.targetAudience) existingLead.targetAudience = leadData.targetAudience;
      if (leadData.deliverables && leadData.deliverables.length > 0) {
        existingLead.deliverables = leadData.deliverables;
      }

      // Upgrade score if higher
      if (scoring.score > existingLead.leadScore) {
        existingLead.leadScore = scoring.score;
        existingLead.leadTemperature = scoring.temperature;
        existingLead.priority = scoring.priority;
        existingLead.scoreReasons = scoring.reasons;
      }

      await existingLead.save();

      if (conversation) {
        conversation.leadId = existingLead._id as mongoose.Types.ObjectId;
        conversation.leadGenerated = true;
        conversation.visitorName = existingLead.name;
        conversation.visitorEmail = existingLead.email;
        await conversation.save();
      }

      return { lead: existingLead, isNew: false };
    }

    // Generate unique Lead Number (e.g. VF-2026-XXXX)
    const count = await Lead.countDocuments();
    const leadNumber = `VF-${new Date().getFullYear()}-${(count + 1).toString().padStart(4, '0')}`;

    const newLead = await Lead.create({
      leadNumber,
      name: leadData.fullName,
      email: normalizedEmail,
      phone: leadData.phone || null,
      company: leadData.companyName || null,
      serviceInterest: leadData.serviceInterest || 'General Agency Inquiry',
      projectDescription: leadData.projectDescription || 'Submitted via 24/7 AI Sales Assistant',
      message: leadData.projectDescription || 'AI Chatbot Consultation Lead',
      budget: leadData.budget || null,
      deadline: leadData.deadline || null,
      targetAudience: leadData.targetAudience || null,
      deliverables: leadData.deliverables || [],
      source: 'Website Chatbot',
      sourcePath: '/chat',
      conversationId: conversation ? conversation._id : null,
      leadScore: scoring.score,
      leadTemperature: scoring.temperature,
      scoreReasons: scoring.reasons,
      priority: scoring.priority,
      status: scoring.score >= 60 ? 'qualified' : 'new',
      consent: {
        accepted: true,
        acceptedAt: new Date(),
      },
    });

    if (conversation) {
      conversation.leadId = newLead._id as mongoose.Types.ObjectId;
      conversation.leadGenerated = true;
      conversation.visitorName = newLead.name;
      conversation.visitorEmail = newLead.email;
      await conversation.save();
    }

    return { lead: newLead, isNew: true };
  }
}

