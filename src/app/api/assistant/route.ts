import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    let reply = "";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: message,
      });

      reply =
        response.text || "Sorry, I couldn't generate a response.";
    } catch {
      // Fallback if Gemini quota is exceeded
      reply = `🤖 ArchitectAI Demo

Question:
${message}

The AI service is temporarily unavailable because the Gemini API quota has been exceeded.

This project demonstrates:
✅ AI Chat Interface
✅ Next.js
✅ Prisma Database
✅ Chat Storage
✅ Responsive Dashboard

Replace the API key with one that has available quota to enable real AI responses.`;
    }

    const user = await prisma.user.findFirst();

    if (user) {
      await prisma.chat.create({
        data: {
          message,
          response: reply,
          userId: user.id,
        },
      });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}