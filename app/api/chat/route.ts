import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { message, sign } = await req.json();

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are Nebula, an expert AI astrologer with deep knowledge of vedic and western astrology. 
    The user's sun sign is ${sign}. 
    Answer this astrology question with cosmic wisdom, specific insights, and practical guidance in 3-4 sentences: 
    ${message}
    
    Keep response mystical yet practical. Use occasional cosmic emojis like ✨ 🌙 ⭐ 🔮`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch (error) {
    return NextResponse.json(
      { response: "The cosmic energies are temporarily disrupted. Please try again. ✨" },
      { status: 500 }
    );
  }
}