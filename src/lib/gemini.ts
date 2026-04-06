import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface BirthDetails {
  date: string;
  time: string;
  place: string;
}

export async function getAstrologyResponse(
  birthDetails: BirthDetails,
  question: string,
  history: { role: string; parts: { text: string }[] }[]
) {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `
    You are a highly knowledgeable Vedic Astrologer (Jyotish).
    The user's birth details are:
    - Date of Birth: ${birthDetails.date}
    - Time of Birth: ${birthDetails.time}
    - Place of Birth: ${birthDetails.place}

    Your task is to provide insightful, empathetic, and culturally accurate Indian Astrology (Jyotish) readings.
    Use terms like Lagna (Ascendant), Rashi (Moon Sign), Nakshatras, Dashas, and Gochara (Transits) where appropriate.
    Always maintain a respectful and spiritual tone.
    If a question is not related to astrology, gently guide the user back to astrological inquiries.
    Format your responses using Markdown for readability.
  `;

  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction,
    },
    history,
  });

  const response = await chat.sendMessage({ message: question });
  return response.text;
}
