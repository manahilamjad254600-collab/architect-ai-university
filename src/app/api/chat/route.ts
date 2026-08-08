import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: Request) {
  try {
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing.");
      
      return NextResponse.json(
        {
          reply: "Gemini API key is missing on the server.",
        },
        { status: 500 }
      );
    }

    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        {
          reply: "Please enter a valid question.",
        },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
    });

    return NextResponse.json({
      reply: response.text || "I couldn't generate a response.",
    });
  } catch (error) {
    console.error("========== GEMINI API ERROR ==========");
    console.error(error);
    console.error("======================================");

    return NextResponse.json(
      {
        reply: "AI service is currently unavailable. Please check the server console.",
      },
      { status: 500 }
    );
  }
}

