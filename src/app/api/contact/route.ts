import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase, Lead } from '@/lib/db';
import { contactFormSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot spam check: bots that fill the hidden honeypot are rejected silently
    if (body.honeypot && body.honeypot.trim() !== '') {
      return NextResponse.json({ success: true, message: 'Your message has been received.' });
    }

    const validationResult = contactFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    await connectToDatabase();

    await Lead.create({
      name: data.name,
      email: data.email.toLowerCase(),
      company: data.company || null,
      serviceInterest: data.serviceInterest,
      projectType: data.projectType || null,
      budgetRange: data.budgetRange || null,
      timeline: data.timeline || null,
      message: data.message,
      source: 'website',
      sourcePath: req.headers.get('referer') || '/',
      consent: {
        accepted: true,
        acceptedAt: new Date(),
      },
      status: 'new',
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you for reaching out! A VantaFrame creative producer will review your brief and contact you shortly.',
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while submitting your inquiry. Please try again.',
      },
      { status: 500 }
    );
  }
}
