export interface LeadInputData {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  serviceInterest: string;
  projectDescription?: string;
  budget?: string;
  deadline?: string;
  targetAudience?: string;
  deliverables?: string[];
}

export interface LeadScoreResult {
  score: number;
  temperature: 'cold' | 'warm' | 'hot';
  reasons: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export class LeadQualificationService {
  /**
   * Scores a lead based on qualification signals:
   * - Clear service interest: +15
   * - Specific project requirements: +15
   * - Budget provided: +15
   * - Timeline provided: +10
   * - Business or brand identified: +10
   * - Valid email provided: +15
   * - Phone or WhatsApp provided: +5
   * - Requests a quotation: +15
   * Normalize to maximum 100.
   */
  static calculateLeadScore(lead: LeadInputData, isQuoteRequested = false): LeadScoreResult {
    let score = 0;
    const reasons: string[] = [];

    // Service Interest (+15)
    if (lead.serviceInterest && lead.serviceInterest.trim().length > 2) {
      score += 15;
      reasons.push('Identified specific service category interest (+15)');
    }

    // Specific Project Requirements (+15)
    if (lead.projectDescription && lead.projectDescription.trim().length > 15) {
      score += 15;
      reasons.push('Provided concrete project brief / specifications (+15)');
    }

    // Budget Provided (+15)
    if (lead.budget && lead.budget.trim().length > 1) {
      score += 15;
      reasons.push('Disclosed budget parameters (+15)');
    }

    // Timeline Provided (+10)
    if (lead.deadline && lead.deadline.trim().length > 1) {
      score += 10;
      reasons.push('Stated target deadline or timeline (+10)');
    }

    // Company / Brand Identified (+10)
    if (lead.companyName && lead.companyName.trim().length > 1) {
      score += 10;
      reasons.push('Identified company or business entity (+10)');
    }

    // Valid Email Provided (+15)
    if (lead.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
      score += 15;
      reasons.push('Provided verified contact email (+15)');
    }

    // Phone / WhatsApp (+5)
    if (lead.phone && lead.phone.trim().length > 6) {
      score += 5;
      reasons.push('Provided phone/WhatsApp contact (+5)');
    }

    // Requesting quotation / immediate kickoff (+15)
    if (isQuoteRequested || (lead.projectDescription && lead.projectDescription.toLowerCase().includes('quote'))) {
      score += 15;
      reasons.push('Explicitly requested agency project quotation (+15)');
    }

    // Cap at 100
    score = Math.min(100, Math.max(0, score));

    // Determine temperature
    // 0–29: Cold (Low intent)
    // 30–59: Warm (Medium intent)
    // 60–79: High intent
    // 80–100: Hot lead
    let temperature: 'cold' | 'warm' | 'hot' = 'cold';
    let priority: 'low' | 'medium' | 'high' | 'urgent' = 'medium';

    if (score >= 80) {
      temperature = 'hot';
      priority = 'urgent';
    } else if (score >= 60) {
      temperature = 'warm';
      priority = 'high';
    } else if (score >= 30) {
      temperature = 'warm';
      priority = 'medium';
    } else {
      temperature = 'cold';
      priority = 'low';
    }

    return {
      score,
      temperature,
      reasons,
      priority,
    };
  }
}

