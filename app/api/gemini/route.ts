import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

// WARNING: Hardcoding API keys directly into source code is a security risk.
// It is highly recommended to use environment variables for sensitive information.
// For example, you can add GEMINI_API_KEY="AIzaSyBo0DMmqzRIlTJWxOxVw2zXSNDFXXew4gs" to your .env.local file.
const genAI = new GoogleGenerativeAI('AIzaSyBo0DMmqzRIlTJWxOxVw2zXSNDFXXew4gs');

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();


    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();


    return NextResponse.json({ text });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return NextResponse.json({ error: 'Failed to get response from Gemini API' }, { status: 500 });
  }
}