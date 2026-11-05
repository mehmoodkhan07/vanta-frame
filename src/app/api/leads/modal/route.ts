import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase, Lead } from '@/lib/db';
import { z } from 'zod';

const modalLeadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  serviceInterest: z.string().min(1, 'Please select a service interest'),
  budgetRange: z.string().optional(),
  projectDescription: z.string().min(5, 'Please provide a brief description of your project'),
  honeypot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Spam honeypot
    if (body.honeypot && body.honeypot.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Inquiry received' });
    }

    const parseResult = modalLeadSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;
    await connectToDatabase();

    const newLead = await Lead.create({
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone || null,
      serviceInterest: data.serviceInterest,
      budgetRange: data.budgetRange || '$2,500 - $5,000',
      projectDescription: data.projectDescription,
      message: data.projectDescription,
      source: 'Welcome Modal',
      sourcePath: req.headers.get('referer') || '/',
      leadTemperature: 'warm',
      leadScore: 65,
      priority: 'high',
      status: 'new',
      consent: {
        accepted: true,
        acceptedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your project request has been submitted to our senior production team.',
      leadId: newLead._id,
    });
  } catch (error) {
    console.error('Modal lead capture error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Could not process submission. Please try again.',
      },
      { status: 500 }
    );
  }
}

