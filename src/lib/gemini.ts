// Server-side only - never expose API key to client
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(apiKey || '');

export function getGeminiModel(modelName: string = 'gemini-2.0-flash') {
  return genAI.getGenerativeModel({ model: modelName });
}

export function getGeminiChat(systemInstruction?: string) {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction:
      systemInstruction ||
      `You are Campus2Career AI Assistant — a professional career counselor and internship advisor. 
       You help students find internships, improve resumes, identify skill gaps, and prepare for interviews.
       Be concise, actionable, and encouraging. Use bullet points when listing items.`,
  });
  return model.startChat({ history: [] });
}

export { genAI };
