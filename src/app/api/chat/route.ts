import { NextRequest, NextResponse } from 'next/server';
import { GeminiService } from '@/lib/ai/GeminiService';
import { z } from 'zod';

const ChatRequestSchema = z.object({
  sessionId: z.string().min(1),
  message: z.string().min(1).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ChatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid message request payload' },
        { status: 400 }
      );
    }

    const result = await GeminiService.handleChatMessage({
      sessionId: parsed.data.sessionId,
      message: parsed.data.message,
    });

    return NextResponse.json({
      success: true,
      reply: result.reply,
      leadCaptured: result.leadCaptured || false,
    });
  } catch (error: any) {
    console.error('API /api/chat error:', error);
    return NextResponse.json(
      {
        success: false,
        reply: 'I am experiencing a temporary connection issue. Please feel free to email our production directors directly at hello@vantaframe.studio.',
      },
      { status: 500 }
    );
  }
}

