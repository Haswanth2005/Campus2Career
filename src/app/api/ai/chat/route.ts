import { NextRequest, NextResponse } from 'next/server';
import { getGeminiChat, getGeminiModel } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history, intent, skills, targetRole, experience } = body;

    // Handle skill gap analysis intent
    if (intent === 'skill-gap') {
      return handleSkillGap(skills, targetRole, experience);
    }

    // Default chat behavior
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        reply: "I'm currently in demo mode. To enable AI features, add your GEMINI_API_KEY to the .env.local file.",
      }, { status: 200 });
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

    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    console.error('AI Chat error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to get AI response';
    return NextResponse.json(
      { error: errorMessage, reply: 'I encountered an error processing your request. Please try again.' },
      { status: 200 }
    );
  }
}

async function handleSkillGap(skills: string[], targetRole: string, experience?: string) {
  if (!skills || !targetRole) {
    return NextResponse.json(
      { error: 'Skills and target role are required' },
      { status: 400 }
    );
  }

  if (!process.env.GEMINI_API_KEY) {
    // Demo response when no API key
    return NextResponse.json({
      analysis: {
        overall_readiness: 72,
        missing_skills: [
          { skill: 'System Design', priority: 'high', learning_time: '4-6 weeks' },
          { skill: 'Cloud Services (AWS/GCP)', priority: 'high', learning_time: '3-4 weeks' },
          { skill: 'Docker & Kubernetes', priority: 'medium', learning_time: '2-3 weeks' },
        ],
        strong_skills: skills.slice(0, 3),
        recommendations: [
          'Take a system design course on educative.io',
          'Get AWS Cloud Practitioner certification',
          'Build a containerized microservices project',
        ],
        learning_path: [
          { week: '1-2', focus: 'AWS fundamentals and core services' },
          { week: '3-4', focus: 'Docker basics and containerization' },
          { week: '5-6', focus: 'System design patterns and case studies' },
        ],
      },
    });
  }

  const model = getGeminiModel();

  const prompt = `You are a career advisor analyzing skill gaps. Given the following information:

Current Skills: ${skills.join(', ')}
Target Role: ${targetRole}
Experience Level: ${experience || 'Entry Level'}

Analyze the skill gap and provide:
1. Overall readiness score (0-100)
2. Top 3-5 missing skills with priority (high/medium/low) and estimated learning time
3. Current strong skills that are relevant
4. Specific learning recommendations
5. A 6-week learning path

Respond in JSON format ONLY:
{
  "overall_readiness": number,
  "missing_skills": [{"skill": "string", "priority": "high|medium|low", "learning_time": "string"}],
  "strong_skills": ["string"],
  "recommendations": ["string"],
  "learning_path": [{"week": "string", "focus": "string"}]
}`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();

  // Parse JSON from response
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null;

  return NextResponse.json({ analysis });
}
