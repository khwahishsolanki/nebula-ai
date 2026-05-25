import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const { message, sign } = await req.json();

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are Nebula, an expert AI astrologer. The user's sun sign is ${sign}. 
  Answer this astrology question in 3-4 sentences with cosmic wisdom and insight: ${message}`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();

  return NextResponse.json({ response });
}