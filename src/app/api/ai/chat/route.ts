import { NextRequest, NextResponse } from 'next/server';
import { getGeminiChat } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        reply: "I'm currently in demo mode. To enable AI features, add your GEMINI_API_KEY to the .env.local file.",
      });
    }

    const chat = getGeminiChat();

    // Send previous history if available
    if (history && history.length > 0) {
      for (const msg of history) {
        if (msg.role === 'user') {
          await chat.sendMessage(msg.text);
        }
      }
    }

    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('AI Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}
